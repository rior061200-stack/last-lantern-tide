// Nine fishing grounds of the dawn harbour. Each ground is a real place in
// the chain: its depth, current and snags change which fish bite and how
// hard the fight pulls, and the boat ladder opens them one by one.

export const NINE_FISHING_GROUNDS = [
  {
    id: 'dermaga-tua',
    name: 'Dermaga Tua',
    english: 'The Old Pier',
    depth: 4,
    current: 0.2,
    snag: 0.15,
    unlockCoins: 0,
    boatTier: 0,
    dawn: '#F2C894',
    water: '#2E7FA8',
    note: 'Lantern posts, sleeping boats, first fish of the day.',
  },
  {
    id: 'muara-sungai',
    name: 'Muara Sungai',
    english: 'River Mouth',
    depth: 6,
    current: 0.45,
    snag: 0.2,
    unlockCoins: 60,
    boatTier: 0,
    dawn: '#F0BE8A',
    water: '#2B7A9E',
    note: 'Brown river water meets the tide; catfish patrol the seam.',
  },
  {
    id: 'karang-lentera',
    name: 'Karang Lentera',
    english: 'Lantern Reef',
    depth: 9,
    current: 0.5,
    snag: 0.55,
    unlockCoins: 140,
    boatTier: 1,
    dawn: '#EDB27E',
    water: '#24708F',
    note: 'Coral heads grab careless lines. Angle the rod or lose it.',
  },
  {
    id: 'hutan-bakau',
    name: 'Hutan Bakau',
    english: 'Mangrove Forest',
    depth: 5,
    current: 0.3,
    snag: 0.65,
    unlockCoins: 220,
    boatTier: 1,
    dawn: '#E9AC7C',
    water: '#2A7D84',
    note: 'Roots like fingers. Small bright fish, endless snags.',
  },
  {
    id: 'teluk-pasir',
    name: 'Teluk Pasir',
    english: 'Sand Bay',
    depth: 8,
    current: 0.35,
    snag: 0.1,
    unlockCoins: 320,
    boatTier: 1,
    dawn: '#F4C98F',
    water: '#3590B4',
    note: 'Open sand, clean casts, flatfish buried in the shallows.',
  },
  {
    id: 'tiang-mercusuar',
    name: 'Tiang Mercusuar',
    english: 'Lighthouse Piles',
    depth: 12,
    current: 0.7,
    snag: 0.6,
    unlockCoins: 460,
    boatTier: 2,
    dawn: '#E8A878',
    water: '#1E6484',
    note: 'The keeper watches from above. Big fish circle the piles.',
  },
  {
    id: 'palung-dalam',
    name: 'Palung Dalam',
    english: 'The Deep Trench',
    depth: 22,
    current: 0.8,
    snag: 0.3,
    unlockCoins: 650,
    boatTier: 2,
    dawn: '#DFA06F',
    water: '#17516F',
    note: 'Drop the lure deep and wait. Something old lives down there.',
  },
  {
    id: 'pulau-karang',
    name: 'Pulau Karang',
    english: 'Coral Island',
    depth: 14,
    current: 0.9,
    snag: 0.7,
    unlockCoins: 880,
    boatTier: 3,
    dawn: '#EBA97B',
    water: '#1B6A8C',
    note: 'A full crossing from the pier. Reef sharks steal hooked fish.',
  },
  {
    id: 'gerbang-pasir-terakhir',
    name: 'Gerbang Pasang Terakhir',
    english: 'Gate of the Last Tide',
    depth: 18,
    current: 1.2,
    snag: 0.5,
    unlockCoins: 1200,
    boatTier: 3,
    dawn: '#F6D29B',
    water: '#123B4F',
    note: 'Where the last lantern tide comes in. The final dawn waits.',
  },
];

export function groundById(id) {
  return NINE_FISHING_GROUNDS.find((g) => g.id === id) || NINE_FISHING_GROUNDS[0];
}

export function groundIndex(id) {
  const i = NINE_FISHING_GROUNDS.findIndex((g) => g.id === id);
  return i < 0 ? 0 : i;
}

// A ground is open when the boat can reach it and the harbour fee is paid.
export function groundUnlocked(ground, save) {
  return save.boatTier >= ground.boatTier && save.unlocked.includes(ground.id);
}

export function nextLockedGround(save) {
  return NINE_FISHING_GROUNDS.find((g) => !save.unlocked.includes(g.id)) || null;
}

// Tide runs harder at the outer grounds: the same hour pulls more water,
// which is why the late spots fight back even before a fish bites.
export function tideAtGround(ground, tideHeight) {
  return tideHeight * (0.6 + ground.current * 0.55);
}

export function snagRiskAt(ground, rodAngle) {
  const centred = 1 - Math.min(1, Math.abs(rodAngle) / 1.2);
  return Math.max(0, ground.snag * (0.35 + centred * 0.65));
}

export function groundDepthLabel(ground) {
  if (ground.depth <= 5) return 'SHALLOW ' + ground.depth + ' m';
  if (ground.depth <= 10) return 'MID WATER ' + ground.depth + ' m';
  if (ground.depth <= 16) return 'DEEP ' + ground.depth + ' m';
  return 'ABYSS ' + ground.depth + ' m';
}

export function currentLabel(ground) {
  if (ground.current < 0.35) return 'GENTLE CURRENT';
  if (ground.current < 0.65) return 'PUSHING CURRENT';
  if (ground.current < 1) return 'STRONG CURRENT';
  return 'LAST-TIDE CURRENT';
}
