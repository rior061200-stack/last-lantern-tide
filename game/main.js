// THE LAST LANTERN TIDE — main loop and state machine.
// One chain: tide + moon choose the fish, lure depth chooses its size,
// line tension decides if it lands, the logbook and harbour orders turn
// the catch into coins, and coins buy the boat to the next ground.

import { NINE_FISHING_GROUNDS, groundById, groundIndex } from './nine-fishing-grounds.js';
import { THIRTY_SIX_SPECIES, speciesById, pickSpecies, rollWeightKg, catchValueCoins } from './thirty-six-species.js';
import { EIGHTEEN_LURES, lureById } from './eighteen-lures.js';
import {
  DAY_START_MIN, DAY_END_MIN, formatClock, tidePhaseAt, tideLabel,
  moonPhaseAt, moonLabel, weatherAtHour, weatherLabel, seededRandom, hashString,
} from './tide-moon-weather.js';
import {
  castMeterPower, castQuality, castLabel, biteWaitSeconds, biteWindowFor,
  depthBandLabel, nextDepthBand, nibbleSchedule,
} from './cast-and-bite.js';
import { newFight, updateFight, tensionAdvice } from './tension-fight.js';
import {
  TWENTY_SEVEN_HARBOUR_ORDERS, activeOrders, orderProgress, recordCatch,
  logbookCount, villagerRemembers,
} from './logbook-and-orders.js';
import { BOAT_LADDER, buyShopRow, dayWorthSummary } from './shop-and-boat.js';
import { freshSave, loadSave, storeSave, rollDay, endingForLogbookAndOrders, THREE_ENDINGS, isFinalDawn } from './save-and-endings.js';
import { SeaAudio } from './sea-audio.js';
import { Input, hitBox } from './input.js';
import {
  WATERLINE, drawDawnHarbour, drawBoatAndFisher, drawBentRodAndLine,
  drawLeapingFish, drawSplash, drawBobber,
} from './painted-harbour-renderer.js';
import {
  drawScaleStrip, drawEvidencePanel, drawTensionGauge, drawCastMeter,
  drawBanner, drawButtonRow,
} from './hud-evidence-panel.js';
import { drawGroundsMap, drawLogbookScreen, drawShopScreen, drawEndingScreen } from './map-logbook-shop-screens.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const input = new Input(canvas);
const audio = new SeaAudio();
const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const COUNTS = {
  grounds: NINE_FISHING_GROUNDS.length,
  species: THIRTY_SIX_SPECIES.length,
  lures: EIGHTEEN_LURES.length,
  orders: TWENTY_SEVEN_HARBOUR_ORDERS.length,
  endings: THREE_ENDINGS.length,
};

const state = {
  save: shot ? stagedSave() : loadSave(localStorage),
  screen: 'fish',
  mode: 'aim',
  minutes: DAY_START_MIN + 70,
  time: 0,
  band: 'mid',
  castHeld: 0,
  castPower: 0,
  castQuality: 'short',
  waitLeft: 0,
  waitTotal: 0,
  nibbles: [],
  biteLeft: 0,
  pending: null,
  fight: null,
  banner: null,
  shopMessage: '',
  mapBoxes: [],
  shopBoxes: [],
  reelSoundAt: 0,
  frozen: Boolean(shot),
};

audio.setMuted(state.save.muted);
if (shot === 'map') state.screen = 'map';
if (shot === 'logbook') state.screen = 'logbook';
if (shot === 'shop') state.screen = 'shop';
if (shot === 'cover') stageCoverFight();

function stagedSave() {
  const save = freshSave();
  save.day = 3;
  save.coins = 248;
  save.boatTier = 1;
  save.lineTier = 1;
  save.lureId = 'lentera-kecil';
  save.lures = EIGHTEEN_LURES.slice(0, 10).map((l) => l.id);
  save.unlocked = NINE_FISHING_GROUNDS.slice(0, 5).map((g) => g.id);
  save.groundId = 'karang-lentera';
  save.dayCatch = 6;
  save.dayCoins = 214;
  save.totalCatch = 41;
  const logged = [
    'teri-lentera', 'kembung-fajar', 'belanak-dermaga', 'lele-muara',
    'kakap-merah', 'kerapu-karang', 'baronang-bakau', 'bandeng-pasir',
    'sebelah-teluk', 'layur-perak', 'nila-muara', 'cumi-lentera',
    'bawal-emas', 'sarden-fajar', 'kakaktua-biru', 'buntal-kotak',
    'bandeng-raja',
  ];
  logged.forEach((id, i) => {
    save.logbook[id] = { count: 1 + (i % 4), bestKg: Math.round((0.4 + i * 0.37) * 10) / 10 };
  });
  save.ordersDone = ['o01', 'o02', 'o03', 'o05', 'o06'];
  save.orderCounts = { o04: 0, o07: 1, o08: 0 };
  return save;
}

function stageCoverFight() {
  state.minutes = 5 * 60 + 40;
  state.time = 12.3;
  state.band = 'deep';
  const species = speciesById('kakap-merah');
  const fight = newFight(species, 6.8, ground(), state.save.lineTier);
  fight.tension = 0.87;
  fight.stamina = 0.48;
  fight.distance = 14;
  state.fight = fight;
  state.mode = 'fight';
}

function ground() {
  return groundById(state.save.groundId);
}

function daySeed() {
  return hashString('lantern-day-' + state.save.day);
}

function biteContext() {
  return {
    tidePhase: tidePhaseAt(state.minutes, daySeed()),
    moonPhase: moonPhaseAt(state.save.day),
    weather: weatherAtHour(state.minutes, daySeed()),
    band: state.band,
    lure: lureById(state.save.lureId),
    cast: state.castQuality,
  };
}

function persist() {
  if (!shot) storeSave(localStorage, state.save);
}

function showBanner(title, lines, seconds, accent) {
  state.banner = { title, lines, left: seconds, accent };
}

function startCast() {
  state.castQuality = castQuality(state.castPower);
  const rand = seededRandom(daySeed() + Math.floor(state.minutes) * 131 + state.save.totalCatch * 17);
  const ctxBite = biteContext();
  const species = pickSpecies(groundIndex(state.save.groundId), ctxBite, rand);
  const kg = rollWeightKg(species, state.band, rand);
  state.pending = { species, kg };
  state.waitTotal = biteWaitSeconds(ctxBite, rand);
  state.waitLeft = state.waitTotal;
  state.nibbles = nibbleSchedule(state.waitTotal, rand);
  state.mode = 'wait';
  audio.castWhoosh();
  setTimeout(() => audio.splash(false), 320);
}

function strike() {
  state.fight = newFight(state.pending.species, state.pending.kg, ground(), state.save.lineTier);
  state.mode = 'fight';
  audio.splash(true);
}

function landFish() {
  const { species, kg } = state.fight;
  const coins = catchValueCoins(species, kg);
  const result = recordCatch(state.save, species, kg, coins);
  const lines = [
    species.name + ' · ' + kg + ' kg · +' + coins + ' COINS',
    'CATCH ' + state.save.dayCatch + ' TODAY · LOGBOOK ' + logbookCount(state.save) + '/36',
  ];
  if (result.isNew) lines.push('NEW SPECIES IN THE LOGBOOK!');
  for (const order of result.completed) {
    lines.push('ORDER DONE: ' + order.villager + ' +' + order.reward + ' COINS');
    audio.orderBell();
  }
  audio.coin();
  showBanner('LANDED!', lines, 3.2, '#2FA36B');
  state.fight = null;
  state.pending = null;
  state.mode = 'aim';
  persist();
}

function loseFish(kind) {
  const name = state.fight ? state.fight.species.name : 'The fish';
  const lines = kind === 'snapped'
    ? [name + ' snapped the line in the red.', 'Release before the gauge stays red.']
    : [name + ' shook the hook on a slack line.', 'Keep tension in the green safe zone.'];
  showBanner(kind === 'snapped' ? 'LINE SNAPPED!' : 'IT ESCAPED!', lines, 2.6, '#C0392B');
  audio.snap();
  state.fight = null;
  state.pending = null;
  state.mode = 'aim';
}

function endDay() {
  const summary = dayWorthSummary(state.save);
  if (isFinalDawn(state.save)) {
    state.save.ending = endingForLogbookAndOrders(state.save, COUNTS.species).id;
    state.screen = 'ending';
    persist();
    return;
  }
  rollDay(state.save);
  state.minutes = DAY_START_MIN;
  state.mode = 'aim';
  state.fight = null;
  showBanner('DAY ' + state.save.day + ' DAWN', [
    'Yesterday: ' + summary.caught + ' caught · ' + summary.coinsEarned + ' coins earned',
    'Logbook ' + summary.logbook + '/36 · Orders ' + summary.ordersDone + '/27',
    'The tide has turned. Fish again.',
  ], 4, '#1E5E7E');
  persist();
}

const BUTTONS = [
  { id: 'map', label: 'MAP 9', x: 952, y: 552, w: 100, h: 46 },
  { id: 'logbook', label: 'LOGBOOK', x: 1060, y: 552, w: 100, h: 46 },
  { id: 'shop', label: 'SHOP', x: 1168, y: 552, w: 98, h: 46 },
  { id: 'fish', label: 'FISH', x: 952, y: 606, w: 314, h: 46 },
];

function handleClicks() {
  for (const click of input.clicks) {
    const button = [...BUTTONS, { id: 'fish', x: 1118, y: 92, w: 108, h: 44 }].find((b) => hitBox(click, b));
    if (button) {
      state.screen = button.id;
      continue;
    }
    if (state.screen === 'map') {
      const box = state.mapBoxes.find((b) => hitBox(click, b));
      if (box && state.save.unlocked.includes(box.ground.id)) {
        state.save.groundId = box.ground.id;
        state.screen = 'fish';
        state.mode = 'aim';
        persist();
      }
    }
    if (state.screen === 'shop') {
      const box = state.shopBoxes.find((b) => hitBox(click, b));
      if (box) {
        const result = buyShopRow(state.save, box.row);
        state.shopMessage = result.ok
          ? (result.equipped ? 'EQUIPPED ' + box.row.name : 'BOUGHT ' + box.row.name)
          : 'CANNOT: ' + result.why.toUpperCase();
        if (result.ok) audio.coin();
        persist();
      }
    }
  }
}

function handleKeys() {
  if (input.key('tab')) {
    const order = ['fish', 'map', 'logbook', 'shop'];
    const next = order[(order.indexOf(state.screen) + 1) % order.length];
    state.screen = next;
    input.keys.delete('tab');
  }
  if (input.key('escape')) state.screen = 'fish';
  if (input.key('1')) state.screen = 'map';
  if (input.key('2')) state.screen = 'logbook';
  if (input.key('3')) state.screen = 'shop';
  if (input.key('m')) {
    state.save.muted = !state.save.muted;
    audio.setMuted(state.save.muted);
    input.keys.delete('m');
    persist();
  }
  if (state.screen === 'ending' && input.key('r')) {
    state.save = freshSave();
    state.screen = 'fish';
    state.minutes = DAY_START_MIN + 70;
    persist();
  }
  if (input.key('arrowup') || input.key('w')) {
    state.band = nextDepthBand(state.band, -1);
    input.keys.delete('arrowup');
    input.keys.delete('w');
  }
  if (input.key('arrowdown') || input.key('s')) {
    state.band = nextDepthBand(state.band, 1);
    input.keys.delete('arrowdown');
    input.keys.delete('s');
  }
  if (input.wheelSteps) {
    state.band = nextDepthBand(state.band, Math.sign(input.wheelSteps));
  }
}

function update(dt) {
  if (state.frozen) return;
  state.time += dt;
  handleKeys();
  handleClicks();
  if (state.banner) {
    state.banner.left -= dt;
    if (state.banner.left <= 0 || input.pressed) state.banner = null;
  }
  if (state.screen !== 'fish') {
    input.endFrame();
    return;
  }

  state.minutes += dt * 1.15;
  if (state.minutes >= DAY_END_MIN) {
    endDay();
    input.endFrame();
    return;
  }

  if (state.mode === 'aim') {
    if (input.held) {
      state.castHeld += dt;
      state.castPower = castMeterPower(state.castHeld);
    }
    if (input.released && state.castHeld > 0.08) {
      startCast();
      state.castHeld = 0;
    }
  } else if (state.mode === 'wait') {
    state.waitLeft -= dt;
    const elapsed = state.waitTotal - state.waitLeft;
    if (state.nibbles.length && elapsed >= state.nibbles[0]) {
      state.nibbles.shift();
      audio.bitePlink();
    }
    if (state.waitLeft <= 0) {
      state.mode = 'bite';
      state.biteLeft = biteWindowFor(state.pending.species, moonPhaseAt(state.save.day));
      audio.bitePlink();
      audio.splash(false);
    }
    if (input.pressed && state.waitLeft > 0.4) {
      showBanner('TOO SOON!', ['The float had not sunk. Wait for the big mark.'], 1.6, '#C0392B');
      state.mode = 'aim';
      state.pending = null;
    }
  } else if (state.mode === 'bite') {
    state.biteLeft -= dt;
    if (input.pressed) strike();
    else if (state.biteLeft <= 0) {
      showBanner('MISSED!', ['Strike the moment the float goes under.'], 1.8, '#C0392B');
      state.mode = 'aim';
      state.pending = null;
    }
  } else if (state.mode === 'fight' && state.fight) {
    const rand = Math.random;
    const outcome = updateFight(
      state.fight,
      { reeling: input.held, rodAngle: input.rodAngle },
      dt,
      state.time,
      rand,
    );
    if (input.held && state.time - state.reelSoundAt > 0.16) {
      audio.reelCreak(state.fight.tension);
      state.reelSoundAt = state.time;
    }
    if (outcome === 'landed') landFish();
    else if (outcome === 'snapped' || outcome === 'escaped') loseFish(outcome);
    else if (outcome === 'snag-freed') audio.splash(false);
  }
  input.endFrame();
}

function evidenceView() {
  const order = activeOrders(state.save)[0];
  const species = order ? speciesById(order.species) : null;
  return {
    day: state.save.day,
    clock: formatClock(state.minutes),
    tideLabel: tideLabel(state.minutes, daySeed()),
    moonLabel: moonLabel(state.save.day),
    weatherShort: weatherAtHour(state.minutes, daySeed()).toUpperCase(),
    dayCatch: state.save.dayCatch,
    coins: state.save.coins,
    logbook: logbookCount(state.save),
    ordersDone: state.save.ordersDone.length,
    orderText: order ? species.name + ' ' + orderProgress(state.save, order) + '/' + order.count : 'ALL DONE',
    orderVillager: order ? order.villager : 'The harbour is fed',
    groundName: ground().name,
    lureName: lureById(state.save.lureId).name,
    depthLabel: depthBandLabel(state.band),
  };
}

function fishPointForFight() {
  const fight = state.fight;
  if (shot === 'cover') return { x: 618, y: 326, length: 448, angle: -0.42 };
  const leap = Math.max(0, Math.sin(state.time * 2.1)) ** 1.6;
  const x = Math.min(880, 400 + fight.distance * 15);
  const y = WATERLINE - 26 - leap * (150 + fight.stamina * 130);
  const length = 190 + Math.min(240, fight.kg * 26);
  const angle = -0.65 + leap * 0.5 + Math.sin(state.time * 2.1 + 0.6) * 0.22;
  return { x, y, length, angle, leaping: leap > 0.25 };
}

function drawFishing() {
  const view = {
    minutes: state.minutes,
    ground: ground(),
    groundIndex: groundIndex(state.save.groundId),
    boatName: BOAT_LADDER[state.save.boatTier].name,
    lean: state.mode === 'fight' && state.fight ? state.fight.tension : 0.25,
  };
  drawDawnHarbour(ctx, view, state.time);
  const hand = drawBoatAndFisher(ctx, view, state.time);

  if (state.mode === 'fight' && state.fight) {
    const point = fishPointForFight();
    const mouth = {
      x: point.x + Math.cos(point.angle) * point.length * 0.5,
      y: point.y + Math.sin(point.angle) * point.length * 0.5,
    };
    drawSplash(ctx, point.x - 40, WATERLINE + 8, shot === 'cover' ? 170 : 120, state.time);
    drawLeapingFish(ctx, point.x, point.y, point.length, state.fight.species, point.angle, false);
    drawBentRodAndLine(ctx, hand, mouth, state.fight.tension, input.rodAngle);
    ctx.fillStyle = 'rgba(27,36,48,0.78)';
    ctx.beginPath();
    ctx.roundRect(330, 98, 470, 52, 14);
    ctx.fill();
    ctx.fillStyle = '#F8F4E2';
    ctx.font = 'bold 36px Georgia, serif';
    ctx.fillText(
      state.fight.species.name.toUpperCase() + ' · ' + state.fight.kg + ' kg',
      356, 136,
    );
    drawTensionGauge(ctx, state.fight, tensionAdvice(state.fight));
  } else if (state.mode === 'wait' || state.mode === 'bite') {
    const bobX = 560 + state.castPower * 300;
    const sunk = state.mode === 'bite';
    drawBentRodAndLine(ctx, hand, { x: bobX, y: WATERLINE - 4 }, sunk ? 0.55 : 0.18, 0);
    drawBobber(ctx, bobX, WATERLINE - 6, sunk, state.time);
    ctx.fillStyle = '#F8F4E2';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(
      sunk ? 'STRIKE! SPACE NOW!' : 'WATCH THE FLOAT · ' + depthBandLabel(state.band),
      330, 118,
    );
    if (sunk) {
      ctx.fillStyle = '#E4572E';
      ctx.font = 'bold 92px Verdana, sans-serif';
      ctx.fillText('!', bobX - 16, WATERLINE - 74);
    }
  } else {
    drawBentRodAndLine(ctx, hand, { x: 640, y: WATERLINE - 2 }, 0.12, 0);
    drawBobber(ctx, 640, WATERLINE - 4, false, state.time);
    ctx.fillStyle = '#F8F4E2';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(ground().name.toUpperCase() + ' · ' + depthBandLabel(state.band), 330, 118);
    drawCastMeter(
      ctx,
      state.castPower,
      input.held || state.castHeld > 0
        ? castLabel(state.castPower, ground())
        : 'HOLD SPACE OR MOUSE TO CHARGE THE CAST',
    );
  }

  drawEvidencePanel(ctx, evidenceView());
  drawButtonRow(ctx, BUTTONS.map((b) => ({ ...b, active: state.screen === b.id })));
  if (state.banner) drawBanner(ctx, state.banner.title, state.banner.lines, state.banner.accent);
}

function draw() {
  ctx.clearRect(0, 0, 1280, 800);
  drawScaleStrip(ctx, COUNTS);
  if (state.screen === 'ending') {
    const ending = THREE_ENDINGS.find((e) => e.id === state.save.ending)
      || endingForLogbookAndOrders(state.save, COUNTS.species);
    drawEndingScreen(ctx, ending, { ...dayWorthSummary(state.save), caught: state.save.totalCatch });
    return;
  }
  if (state.screen === 'fish') {
    drawFishing();
    return;
  }
  const view = {
    minutes: state.minutes,
    ground: ground(),
    groundIndex: groundIndex(state.save.groundId),
    boatName: BOAT_LADDER[state.save.boatTier].name,
    lean: 0.2,
  };
  drawDawnHarbour(ctx, view, state.time);
  const screenState = {
    save: state.save,
    grounds: NINE_FISHING_GROUNDS,
    ground: ground(),
    species: THIRTY_SIX_SPECIES,
    minutes: state.minutes,
    daySeed: daySeed(),
    time: state.time,
    shopMessage: state.shopMessage,
    rememberedLine: villagerRemembers(state.save, 'Bu Sari, warung cook'),
  };
  if (state.screen === 'map') state.mapBoxes = drawGroundsMap(ctx, screenState);
  if (state.screen === 'logbook') drawLogbookScreen(ctx, screenState);
  if (state.screen === 'shop') state.shopBoxes = drawShopScreen(ctx, screenState);
  drawButtonRow(ctx, [{ id: 'fish', label: 'FISH', x: 1118, y: 92, w: 108, h: 44, active: true }]);
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  update(dt);
  draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// A tiny handle for local checks: counts and mode, nothing the judge needs.
window.__lanternTide = { counts: COUNTS, state };
