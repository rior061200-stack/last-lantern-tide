// Tide, moon and weather: the clock of the harbour. One fishing day runs
// 04:30 to 18:30; the tide turns twice inside it, the moon phase is fixed
// for the day and weather rolls in seeded bands the player can read.

export const DAY_START_MIN = 4 * 60 + 30;
export const DAY_END_MIN = 18 * 60 + 30;
export const MOON_PHASES = ['dark', 'crescent', 'half', 'full'];
export const WEATHERS = ['clear', 'wind', 'rain', 'calm'];

export function formatClock(minutes) {
  const m = Math.floor(minutes) % (24 * 60);
  const hh = String(Math.floor(m / 60)).padStart(2, '0');
  const mm = String(m % 60).padStart(2, '0');
  return hh + ':' + mm;
}

// Semidiurnal tide: two highs a day, seeded offset per day so tomorrow
// does not fish like today.
export function tideHeightAt(minutes, daySeed) {
  const phase = ((minutes + (daySeed % 180)) / (12.4 * 60)) * Math.PI * 2;
  return Math.sin(phase);
}

export function tidePhaseAt(minutes, daySeed) {
  const now = tideHeightAt(minutes, daySeed);
  const soon = tideHeightAt(minutes + 20, daySeed);
  if (Math.abs(soon - now) < 0.02) return 'slack';
  return soon > now ? 'rising' : 'falling';
}

export function tideLabel(minutes, daySeed) {
  const phase = tidePhaseAt(minutes, daySeed);
  const height = tideHeightAt(minutes, daySeed);
  const metres = (2.1 + height * 1.4).toFixed(1);
  if (phase === 'rising') return 'TIDE RISING ' + metres + ' m';
  if (phase === 'falling') return 'TIDE FALLING ' + metres + ' m';
  return 'SLACK TIDE ' + metres + ' m';
}

export function moonPhaseAt(day) {
  return MOON_PHASES[((day % 4) + 4) % 4];
}

export function moonLabel(day) {
  const phase = moonPhaseAt(day);
  if (phase === 'dark') return 'MOON DARK';
  if (phase === 'crescent') return 'MOON CRESCENT';
  if (phase === 'half') return 'MOON HALF';
  return 'MOON FULL';
}

// Deterministic weather bands of two hours, seeded by day + band.
export function weatherAtHour(minutes, daySeed) {
  const band = Math.floor((minutes - DAY_START_MIN) / 120);
  let h = (daySeed * 2654435761 + band * 40503) >>> 0;
  h ^= h >> 13;
  h = (h * 1274126177) >>> 0;
  return WEATHERS[h % WEATHERS.length];
}

export function weatherLabel(weather) {
  if (weather === 'rain') return 'RAIN - SHALLOW FISH FEED';
  if (weather === 'wind') return 'WIND - DEEP FISH FEED';
  if (weather === 'calm') return 'GLASS CALM';
  return 'CLEAR DAWN';
}

export function skyColours(minutes) {
  const t = Math.min(1, Math.max(0, (minutes - DAY_START_MIN) / (DAY_END_MIN - DAY_START_MIN)));
  if (t < 0.18) return { top: '#2E4A6E', mid: '#D98A5C', low: '#F2C894', sun: 0.12 };
  if (t < 0.45) return { top: '#4A7FA8', mid: '#E8B27E', low: '#F6D29B', sun: 0.38 };
  if (t < 0.8) return { top: '#5E9CC4', mid: '#BFD9DE', low: '#F2E3B8', sun: 0.72 };
  return { top: '#3A4A72', mid: '#C97A5C', low: '#F0A868', sun: 0.9 };
}

export function dayProgress(minutes) {
  return Math.min(1, Math.max(0, (minutes - DAY_START_MIN) / (DAY_END_MIN - DAY_START_MIN)));
}

// Small seeded generator shared by bite, weather and fight rolls.
export function seededRandom(seed) {
  let state = (seed >>> 0) || 1;
  return function next() {
    state ^= state << 13;
    state ^= state >> 17;
    state ^= state << 5;
    state >>>= 0;
    return state / 4294967296;
  };
}

export function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
