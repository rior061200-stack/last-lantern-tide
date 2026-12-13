// The tension fight. Hold to reel: tension climbs and the fish tires.
// Release: tension falls and the fish recovers a little. Sit in the red
// and the line snaps; sit at zero and the hook falls out. Snags force the
// rod angle sideways. Every number here is drawn on the gauge.

export const TENSION_RED = 0.82;
export const TENSION_SAFE = { from: 0.35, to: 0.82 };

export function newFight(species, kg, ground, lineTier) {
  const sizeRatio = kg / Math.max(1, species.maxKg);
  return {
    species,
    kg,
    ground,
    stamina: 1,
    maxStamina: 0.7 + species.strength * 0.55 + sizeRatio * 0.5,
    tension: 0.45,
    distance: 26 + sizeRatio * 22,
    redSeconds: 0,
    slackSeconds: 0,
    snagged: false,
    snagSeconds: 0,
    rodAngle: 0,
    surges: 0,
    phase: Math.random() * Math.PI * 2,
    lineStrength: 0.75 + lineTier * 0.22,
  };
}

export function fishPull(fight, time) {
  const surge = Math.max(0, Math.sin(time * 0.9 + fight.phase)) ** 3;
  const tired = 1 - fight.stamina * 0.45;
  return (0.32 + fight.species.strength * 0.22) * (0.75 + surge * 0.9) * tired
    * (0.8 + fight.ground.current * 0.35);
}

export function lineTension(fight, reeling, dt, time) {
  const pull = fishPull(fight, time);
  let tension = fight.tension;
  if (reeling) tension += (0.34 + pull * 0.5) * dt;
  else tension -= 0.42 * dt;
  tension += (pull - 0.4) * 0.18 * dt;
  if (fight.snagged) tension += 0.22 * dt;
  return Math.min(1.15, Math.max(0, tension));
}

export function fishStaminaDrain(fight, dt) {
  if (fight.tension < TENSION_SAFE.from) return 0.012 * dt;
  if (fight.tension <= TENSION_RED) return -(0.055 + fight.tension * 0.05) * dt;
  return -0.028 * dt;
}

export function reelDistance(fight, reeling, dt) {
  if (!reeling || fight.snagged) return fight.distance + dt * 0.7;
  const gain = (2.6 + (1 - fight.stamina) * 2.4) * (fight.tension > 0.3 ? 1 : 0.3);
  return Math.max(0, fight.distance - gain * dt);
}

export function snagCheck(fight, rand, dt) {
  if (fight.snagged) return true;
  const risk = fight.ground.snag * 0.028 * dt * (fight.distance > 18 ? 1.3 : 0.7);
  return rand() < risk;
}

export function updateFight(fight, input, dt, time, rand) {
  fight.rodAngle = input.rodAngle;
  fight.tension = lineTension(fight, input.reeling, dt, time);
  fight.stamina = Math.min(1, Math.max(0, fight.stamina + fishStaminaDrain(fight, dt)));
  fight.distance = reelDistance(fight, input.reeling, dt);

  if (fight.tension > TENSION_RED * fight.lineStrength + 0.12) fight.redSeconds += dt;
  else fight.redSeconds = Math.max(0, fight.redSeconds - dt * 1.6);

  if (fight.tension < 0.06) fight.slackSeconds += dt;
  else fight.slackSeconds = Math.max(0, fight.slackSeconds - dt * 2);

  if (!fight.snagged && snagCheck(fight, rand, dt)) {
    fight.snagged = true;
    fight.snagSeconds = 0;
  }
  if (fight.snagged) {
    fight.snagSeconds += dt;
    if (Math.abs(input.rodAngle) > 0.75) {
      fight.snagged = false;
      fight.tension = Math.max(0.2, fight.tension - 0.3);
      return 'snag-freed';
    }
    if (fight.snagSeconds > 4) return 'snapped';
  }

  if (fight.redSeconds > 1.15) return 'snapped';
  if (fight.slackSeconds > 2.2) return 'escaped';
  if (fight.distance <= 0.5 || fight.stamina <= 0) return 'landed';
  return 'fighting';
}

export function tensionZone(tension) {
  if (tension > TENSION_RED) return 'red';
  if (tension >= TENSION_SAFE.from) return 'safe';
  if (tension < 0.06) return 'slack';
  return 'low';
}

export function tensionAdvice(fight) {
  if (fight.snagged) return 'SNAGGED! PUSH ROD SIDEWAYS - LEFT / RIGHT';
  const zone = tensionZone(fight.tension);
  if (zone === 'red') return 'RED ZONE - RELEASE BEFORE IT SNAPS';
  if (zone === 'slack') return 'SLACK LINE - REEL OR IT ESCAPES';
  if (zone === 'low') return 'HOLD TO REEL - TIRE THE FISH';
  return 'SAFE TENSION - KEEP IT HERE';
}
