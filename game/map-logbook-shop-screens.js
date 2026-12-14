// The three proof screens: the map of nine grounds, the logbook of
// thirty-six species with the harbour orders, and the shop that shows
// what the day was worth. Same painted harbour, paper panels on top.

import { INK, PAPER, VERMILION, drawLantern, drawLeapingFish } from './painted-harbour-renderer.js';
import { roundRect } from './hud-evidence-panel.js';
import { groundDepthLabel, currentLabel } from './nine-fishing-grounds.js';
import { logbookRows, activeOrders, orderProgress } from './logbook-and-orders.js';
import { shopRows, dayWorthSummary, BOAT_LADDER, LINE_LADDER } from './shop-and-boat.js';
import { tideLabel, moonLabel } from './tide-moon-weather.js';

function paperPanel(ctx, x, y, w, h) {
  ctx.fillStyle = 'rgba(232,217,176,0.97)';
  roundRect(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.stroke();
}

function screenTitle(ctx, title, subtitle) {
  ctx.fillStyle = INK;
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillText(title, 44, 134);
  ctx.font = 'bold 21px Verdana, sans-serif';
  ctx.fillStyle = '#7E3A26';
  ctx.fillText(subtitle, 44, 166);
}

// Map: nine named grounds along the coast, open ones lit by the lantern.
export function drawGroundsMap(ctx, state) {
  paperPanel(ctx, 28, 92, 1224, 652);
  screenTitle(ctx, 'NINE FISHING GROUNDS', 'Click an open ground to sail there · TAB or ESC to fish');
  const spots = [
    [140, 500], [268, 368], [396, 500], [524, 368], [652, 500],
    [780, 368], [908, 500], [1036, 368], [1150, 500],
  ];
  ctx.strokeStyle = 'rgba(30,94,126,0.65)';
  ctx.lineWidth = 5;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  spots.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);

  state.grounds.forEach((ground, i) => {
    const [x, y] = spots[i];
    const open = state.save.unlocked.includes(ground.id);
    const here = state.save.groundId === ground.id;
    ctx.fillStyle = open ? ground.water : '#8A8A82';
    ctx.beginPath();
    ctx.arc(x, y, here ? 44 : 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = here ? VERMILION : INK;
    ctx.lineWidth = here ? 7 : 3.5;
    ctx.stroke();
    ctx.fillStyle = '#F8F4E2';
    ctx.font = 'bold 34px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(open ? String(i + 1) : '🔒', x, y + 12);
    ctx.fillStyle = INK;
    ctx.font = 'bold 21px Verdana, sans-serif';
    ctx.fillText(ground.name, x, y + 70, 158);
    ctx.font = 'bold 15px Verdana, sans-serif';
    ctx.fillStyle = '#5A4A34';
    ctx.fillText(ground.english, x, y + 92, 158);
    ctx.fillText(
      open ? groundDepthLabel(ground) : 'OPEN ' + ground.unlockCoins + ' COINS',
      x, y + 112, 158,
    );
    if (here) drawLantern(ctx, x, y - 78, state.time);
    ctx.textAlign = 'left';
  });

  ctx.fillStyle = INK;
  ctx.font = 'bold 22px Verdana, sans-serif';
  const ground = state.ground;
  ctx.fillText(
    'HERE: ' + ground.name + ' · ' + currentLabel(ground) + ' · '
      + tideLabel(state.minutes, state.daySeed) + ' · ' + moonLabel(state.save.day),
    44, 716,
  );
  return spots.map(([x, y], i) => ({ x: x - 52, y: y - 52, w: 104, h: 104, ground: state.grounds[i] }));
}

// Logbook: 36 species, caught ones in colour, the rest silhouettes,
// with the active harbour orders and who remembers what.
export function drawLogbookScreen(ctx, state) {
  paperPanel(ctx, 28, 92, 1224, 652);
  const rows = logbookRows(state.save, state.species);
  const caught = rows.filter((r) => r.caught).length;
  screenTitle(
    ctx,
    'LOGBOOK ' + caught + '/36 SPECIES',
    'Tide and moon choose the fish · depth chooses its size · TAB or ESC to fish',
  );
  rows.forEach((row, i) => {
    const col = i % 6;
    const line = Math.floor(i / 6);
    const x = 52 + col * 132;
    const y = 206 + line * 74;
    ctx.fillStyle = row.caught ? 'rgba(255,250,230,0.9)' : 'rgba(120,116,102,0.35)';
    roundRect(ctx, x, y - 34, 124, 66, 10);
    ctx.fill();
    const shown = row.caught ? row.species : { ...row.species, body: '#6E6A5E', belly: '#8A867A', fin: '#55524A' };
    drawLeapingFish(ctx, x + 62, y - 14, 76, shown, 0, false);
    ctx.fillStyle = INK;
    ctx.font = 'bold 13.5px Verdana, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(row.caught ? row.species.name : '???', x + 62, y + 22, 120);
    ctx.font = 'bold 13px Verdana, sans-serif';
    ctx.fillStyle = '#7E3A26';
    if (row.caught) ctx.fillText('x' + row.count + ' · best ' + row.bestKg + ' kg', x + 62, y + 38);
    ctx.textAlign = 'left';
  });

  const ox = 872;
  ctx.fillStyle = INK;
  ctx.font = 'bold 27px Georgia, serif';
  ctx.fillText('HARBOUR ORDERS ' + state.save.ordersDone.length + '/27', ox, 196);
  let y = 238;
  for (const order of activeOrders(state.save)) {
    const species = state.species.find((s) => s.id === order.species);
    ctx.font = 'bold 20px Verdana, sans-serif';
    ctx.fillStyle = INK;
    ctx.fillText(species.name + '  ' + orderProgress(state.save, order) + '/' + order.count, ox, y, 360);
    ctx.font = '17px Verdana, sans-serif';
    ctx.fillStyle = '#5A4A34';
    ctx.fillText(order.villager, ox, y + 26, 360);
    ctx.fillText('"' + order.ask + '"', ox, y + 50, 360);
    ctx.font = 'bold 18px Verdana, sans-serif';
    ctx.fillStyle = '#8A6E2A';
    ctx.fillText('REWARD ' + order.reward + ' COINS', ox, y + 76);
    y += 112;
  }
  const remembered = state.rememberedLine;
  if (remembered) {
    ctx.font = 'italic bold 18px Georgia, serif';
    ctx.fillStyle = '#7E3A26';
    ctx.fillText('"' + remembered + '"', ox, y + 8, 360);
  }
}

// Shop: lures, boat, line, next ground — and what the day was worth.
export function drawShopScreen(ctx, state) {
  paperPanel(ctx, 28, 92, 1224, 652);
  const summary = dayWorthSummary(state.save);
  screenTitle(
    ctx,
    'HARBOUR SHOP · ' + state.save.coins + ' COINS',
    'Click to buy or equip · ' + BOAT_LADDER[state.save.boatTier].name
      + ' · ' + LINE_LADDER[state.save.lineTier].name + ' · TAB or ESC to fish',
  );

  const allRows = shopRows(state.save);
  const lureRows = allRows.filter((r) => r.kind === 'lure');
  const equippedAt = lureRows.findIndex((r) => r.equipped);
  const lureStart = Math.max(0, Math.min(equippedAt - 4, lureRows.length - 9));
  const rows = [...allRows.filter((r) => r.kind !== 'lure'), ...lureRows.slice(lureStart, lureStart + 9)];
  const boxes = [];
  rows.slice(0, 12).forEach((row, i) => {
    const col = i % 3;
    const line = Math.floor(i / 3);
    const x = 48 + col * 282;
    const y = 186 + line * 104;
    ctx.fillStyle = row.equipped ? 'rgba(228,87,46,0.2)' : 'rgba(255,250,230,0.92)';
    roundRect(ctx, x, y, 268, 92, 12);
    ctx.fill();
    ctx.strokeStyle = row.equipped ? VERMILION : 'rgba(27,36,48,0.5)';
    ctx.lineWidth = row.equipped ? 4 : 2;
    ctx.stroke();
    ctx.fillStyle = row.colour;
    ctx.beginPath();
    ctx.arc(x + 30, y + 34, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'bold 19px Verdana, sans-serif';
    ctx.fillText(row.name, x + 56, y + 30, 202);
    ctx.font = '15px Verdana, sans-serif';
    ctx.fillStyle = '#5A4A34';
    ctx.fillText(row.detail, x + 56, y + 58, 202);
    ctx.font = 'bold 19px Verdana, sans-serif';
    ctx.fillStyle = row.owned ? '#2FA36B' : '#8A6E2A';
    ctx.fillText(row.equipped ? 'EQUIPPED' : row.owned ? 'OWNED - CLICK TO EQUIP' : row.price + ' COINS', x + 16, y + 82);
    boxes.push({ x, y, w: 268, h: 92, row });
  });

  const wx = 918;
  ctx.fillStyle = INK;
  roundRect(ctx, wx, 186, 306, 404, 14);
  ctx.fill();
  ctx.fillStyle = '#FFD98A';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('WHAT THE DAY', wx + 24, 232);
  ctx.fillText('WAS WORTH', wx + 24, 266);
  ctx.fillStyle = '#F8F4E2';
  ctx.font = 'bold 22px Verdana, sans-serif';
  const lines = [
    'DAY ' + summary.day + ' OF 7',
    'CAUGHT TODAY  ' + summary.caught,
    'COINS EARNED  ' + summary.coinsEarned,
    'LOGBOOK  ' + summary.logbook + '/36',
    'ORDERS DONE  ' + summary.ordersDone + '/27',
    'GROUNDS OPEN  ' + summary.groundsOpen + '/9',
    'COINS NOW  ' + summary.coinsNow,
  ];
  lines.forEach((line, i) => ctx.fillText(line, wx + 24, 316 + i * 40));
  ctx.fillStyle = '#FF9A86';
  ctx.font = 'bold 19px Verdana, sans-serif';
  if (state.shopMessage) ctx.fillText(state.shopMessage, wx + 24, 566, 262);
  return boxes;
}

export function drawEndingScreen(ctx, ending, summary) {
  ctx.fillStyle = 'rgba(18,30,46,0.82)';
  ctx.fillRect(0, 86, 1280, 714);
  paperPanel(ctx, 290, 180, 700, 400);
  ctx.fillStyle = VERMILION;
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(ending.title, 640, 262, 640);
  ctx.fillStyle = INK;
  ctx.font = 'bold 26px Georgia, serif';
  ending.lines.forEach((line, i) => ctx.fillText(line, 640, 330 + i * 42, 620));
  ctx.font = 'bold 23px Verdana, sans-serif';
  ctx.fillText(
    'LOGBOOK ' + summary.logbook + '/36 · ORDERS ' + summary.ordersDone
      + '/27 · CAUGHT ' + summary.caught,
    640, 496,
  );
  ctx.font = 'bold 21px Verdana, sans-serif';
  ctx.fillStyle = '#7E3A26';
  ctx.fillText('Press R to fish a new week', 640, 540);
  ctx.textAlign = 'left';
}

export { PAPER };
