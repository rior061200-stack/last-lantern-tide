// Cast and bite: hold to charge the cast meter, release in the green to
// land on the sweet spot, then watch the vermilion float. Depth is chosen
// before the bite; the bite window is short and honest.

export const CAST_SWEET = { from: 0.55, to: 0.85 };
export const DEPTH_BANDS = ['shallow', 'mid', 'deep'];

export function castMeterPower(heldSeconds) {
  const cycle = heldSeconds % 2.4;
  const t = cycle / 1.2;
  return t <= 1 ? t : 2 - t;
}

export function castQuality(power) {
  if (power >= CAST_SWEET.from && power <= CAST_SWEET.to) return 'sweet';
  if (power > CAST_SWEET.to) return 'over';
  return 'short';
}

export function castDistanceM(power, ground) {
  return Math.round(6 + power * (18 + ground.depth));
}

export function castLabel(power, ground) {
  const quality = castQuality(power);
  const metres = castDistanceM(power, ground);
  if (quality === 'sweet') return 'SWEET SPOT ' + metres + ' m';
  if (quality === 'over') return 'TOO FAR ' + metres + ' m - SNAG RISK';
  return 'SHORT CAST ' + metres + ' m';
}

// Seconds until the float goes under. Sweet casts and good lures shorten
// the wait; the wrong tide for the ground stretches it.
export function biteWaitSeconds(ctx, rand) {
  let wait = 4.5 + rand() * 5;
  if (ctx.cast === 'sweet') wait *= 0.62;
  if (ctx.cast === 'short') wait *= 1.35;
  if (ctx.lure) wait /= ctx.lure.bite;
  if (ctx.tidePhase === 'slack') wait *= 1.25;
  if (ctx.weather === 'rain') wait *= 0.85;
  return Math.max(1.6, wait);
}

// The strike window: big fish give less time, a full moon gives more.
export function biteWindowFor(species, moonPhase) {
  let window = 1.15 - Math.min(0.45, species.strength * 0.16);
  if (moonPhase === 'full') window += 0.18;
  if (moonPhase === 'dark') window -= 0.1;
  return Math.max(0.55, window);
}

export function depthBandLabel(band) {
  if (band === 'shallow') return 'DEPTH SHALLOW - SMALL + FAST';
  if (band === 'mid') return 'DEPTH MID - BALANCED';
  return 'DEPTH DEEP - BIG + RARE + STRONG';
}

export function nextDepthBand(band, step) {
  const i = DEPTH_BANDS.indexOf(band);
  const next = Math.min(DEPTH_BANDS.length - 1, Math.max(0, i + step));
  return DEPTH_BANDS[next];
}

// Fake nibbles before the real bite keep the float honest: the player
// learns to wait for the full sink and the big mark.
export function nibbleSchedule(waitSeconds, rand) {
  const nibbles = [];
  let t = 0.8 + rand() * 1.2;
  while (t < waitSeconds - 0.7) {
    nibbles.push(Math.round(t * 10) / 10);
    t += 1.1 + rand() * 1.8;
  }
  return nibbles;
}
