// Thirty-six species. Tide and moon choose which of them bite: every fish
// carries the tide it feeds on, the moon it rises under, the depth band it
// hunts in and the grounds it calls home. Lure depth then chooses its size.

export const THIRTY_SIX_SPECIES = [
  { id: 'teri-lentera', name: 'Lantern Anchovy', grounds: [0, 1, 4], band: 'shallow',
    tide: 'rising', moon: 'any', minKg: 0.05, maxKg: 0.3, coins: 6, strength: 0.2,
    body: '#B9D6DE', belly: '#F2E8C9', fin: '#E4572E', pattern: 'stripe' },
  { id: 'kembung-fajar', name: 'Dawn Mackerel', grounds: [0, 1, 2, 4], band: 'shallow',
    tide: 'rising', moon: 'crescent', minKg: 0.3, maxKg: 1.4, coins: 14, strength: 0.45,
    body: '#3E7FA6', belly: '#E8E2C8', fin: '#1B2430', pattern: 'bars' },
  { id: 'belanak-dermaga', name: 'Pier Mullet', grounds: [0, 1, 3], band: 'shallow',
    tide: 'any', moon: 'any', minKg: 0.4, maxKg: 1.8, coins: 12, strength: 0.4,
    body: '#8FA8A0', belly: '#EDE6CE', fin: '#5A6E62', pattern: 'plain' },
  { id: 'lele-muara', name: 'River-Mouth Catfish', grounds: [1, 3], band: 'deep',
    tide: 'falling', moon: 'dark', minKg: 1.2, maxKg: 6.5, coins: 22, strength: 0.8,
    body: '#4A4A52', belly: '#C9BFA4', fin: '#2B2B33', pattern: 'whiskers' },
  { id: 'kakap-merah', name: 'Red Snapper', grounds: [2, 5, 7], band: 'mid',
    tide: 'rising', moon: 'half', minKg: 1.5, maxKg: 8, coins: 34, strength: 0.95,
    body: '#C14A3A', belly: '#F0C9A8', fin: '#8E2F24', pattern: 'plain' },
  { id: 'kerapu-karang', name: 'Reef Grouper', grounds: [2, 7], band: 'deep',
    tide: 'slack', moon: 'any', minKg: 2, maxKg: 11, coins: 40, strength: 1.15,
    body: '#7A5C3E', belly: '#D9C49A', fin: '#4E3A26', pattern: 'spots' },
  { id: 'baronang-bakau', name: 'Mangrove Rabbitfish', grounds: [3, 4], band: 'shallow',
    tide: 'rising', moon: 'crescent', minKg: 0.3, maxKg: 1.2, coins: 16, strength: 0.5,
    body: '#C9A84C', belly: '#F2E3B0', fin: '#8A6E2A', pattern: 'spots' },
  { id: 'bandeng-pasir', name: 'Sand Milkfish', grounds: [4, 1], band: 'shallow',
    tide: 'any', moon: 'full', minKg: 0.8, maxKg: 3.5, coins: 18, strength: 0.65,
    body: '#A9C4C9', belly: '#F4EFDA', fin: '#6E8B91', pattern: 'plain' },
  { id: 'sebelah-teluk', name: 'Bay Flounder', grounds: [4, 0], band: 'deep',
    tide: 'falling', moon: 'any', minKg: 0.6, maxKg: 2.8, coins: 20, strength: 0.55,
    body: '#9A7E58', belly: '#EFE6D2', fin: '#6E5838', pattern: 'flat' },
  { id: 'tenggiri-tiang', name: 'Pile Spanish Mackerel', grounds: [5, 7, 8], band: 'mid',
    tide: 'rising', moon: 'half', minKg: 2.5, maxKg: 12, coins: 44, strength: 1.25,
    body: '#4E86A8', belly: '#E9E4CC', fin: '#26465C', pattern: 'spots' },
  { id: 'kuwe-pulau', name: 'Island Trevally', grounds: [7, 5, 8], band: 'mid',
    tide: 'rising', moon: 'full', minKg: 3, maxKg: 16, coins: 52, strength: 1.4,
    body: '#6E93A8', belly: '#E4E8D8', fin: '#35586E', pattern: 'plain' },
  { id: 'hiu-karang', name: 'Reef Shark', grounds: [7, 8], band: 'deep',
    tide: 'falling', moon: 'dark', minKg: 6, maxKg: 28, coins: 70, strength: 1.7,
    body: '#7E8B94', belly: '#EDEBE2', fin: '#4A565E', pattern: 'shark' },
  { id: 'pari-palung', name: 'Trench Stingray', grounds: [6, 4], band: 'deep',
    tide: 'slack', moon: 'dark', minKg: 4, maxKg: 22, coins: 58, strength: 1.35,
    body: '#6B6257', belly: '#E2D8C4', fin: '#453E35', pattern: 'flat' },
  { id: 'tongkol-dalam', name: 'Deep Tuna', grounds: [6, 8], band: 'deep',
    tide: 'rising', moon: 'half', minKg: 5, maxKg: 30, coins: 76, strength: 1.65,
    body: '#2E5E8C', belly: '#DDE4DC', fin: '#C9A84C', pattern: 'stripe' },
  { id: 'layur-perak', name: 'Silver Cutlassfish', grounds: [5, 6], band: 'mid',
    tide: 'falling', moon: 'crescent', minKg: 0.8, maxKg: 3.2, coins: 26, strength: 0.85,
    body: '#C7CFD2', belly: '#F4F2E8', fin: '#8A979C', pattern: 'long' },
  { id: 'gabus-bakau', name: 'Mangrove Snakehead', grounds: [3, 1], band: 'mid',
    tide: 'slack', moon: 'dark', minKg: 0.9, maxKg: 4.5, coins: 24, strength: 0.9,
    body: '#5C6E46', belly: '#D8D2AE', fin: '#39452A', pattern: 'bars' },
  { id: 'nila-muara', name: 'Estuary Tilapia', grounds: [1, 0, 3], band: 'shallow',
    tide: 'any', moon: 'any', minKg: 0.4, maxKg: 2, coins: 11, strength: 0.42,
    body: '#7E8C7A', belly: '#E8E0C2', fin: '#B0563A', pattern: 'bars' },
  { id: 'udang-windu', name: 'Tiger Prawn King', grounds: [3, 1], band: 'deep',
    tide: 'falling', moon: 'full', minKg: 0.2, maxKg: 0.9, coins: 30, strength: 0.35,
    body: '#B0563A', belly: '#F0D2AE', fin: '#7E3A26', pattern: 'prawn' },
  { id: 'kepiting-bakau', name: 'Mangrove Mud Crab', grounds: [3, 0], band: 'deep',
    tide: 'slack', moon: 'any', minKg: 0.5, maxKg: 2.2, coins: 28, strength: 0.6,
    body: '#6E4A2E', belly: '#D9BE96', fin: '#E4572E', pattern: 'crab' },
  { id: 'cumi-lentera', name: 'Lantern Squid', grounds: [0, 5, 2], band: 'mid',
    tide: 'rising', moon: 'dark', minKg: 0.3, maxKg: 1.6, coins: 24, strength: 0.55,
    body: '#D9A8B8', belly: '#F4E4DC', fin: '#A86E82', pattern: 'squid' },
  { id: 'gurita-karang', name: 'Reef Octopus', grounds: [2, 7], band: 'deep',
    tide: 'slack', moon: 'crescent', minKg: 1, maxKg: 5.5, coins: 38, strength: 1,
    body: '#A85C4A', belly: '#ECC9AE', fin: '#743C2E', pattern: 'octopus' },
  { id: 'bawal-emas', name: 'Golden Pomfret', grounds: [4, 2, 5], band: 'mid',
    tide: 'rising', moon: 'full', minKg: 0.7, maxKg: 3, coins: 36, strength: 0.7,
    body: '#D9B25C', belly: '#F6EBC2', fin: '#A8842E', pattern: 'flat' },
  { id: 'sarden-fajar', name: 'First-Light Sardine', grounds: [0, 4, 1], band: 'shallow',
    tide: 'rising', moon: 'any', minKg: 0.08, maxKg: 0.45, coins: 7, strength: 0.25,
    body: '#9FC0CC', belly: '#F2ECD4', fin: '#5E7E8A', pattern: 'stripe' },
  { id: 'cendro-jarum', name: 'Needlefish', grounds: [4, 5], band: 'shallow',
    tide: 'any', moon: 'crescent', minKg: 0.4, maxKg: 1.9, coins: 17, strength: 0.6,
    body: '#7FA8A0', belly: '#EFF0DC', fin: '#4A6E64', pattern: 'long' },
  { id: 'ikan-layar', name: 'Sailfish of the Gate', grounds: [8, 7], band: 'mid',
    tide: 'rising', moon: 'full', minKg: 9, maxKg: 42, coins: 110, strength: 1.95,
    body: '#3A6E9E', belly: '#E2E8DE', fin: '#274E73', pattern: 'sail' },
  { id: 'marlin-pasir', name: 'Last-Tide Marlin', grounds: [8], band: 'deep',
    tide: 'rising', moon: 'full', minKg: 14, maxKg: 60, coins: 150, strength: 2.2,
    body: '#2E4E7E', belly: '#DFE6DA', fin: '#1B3352', pattern: 'sail' },
  { id: 'kerapu-mutiara', name: 'Pearl Grouper', grounds: [7, 2], band: 'deep',
    tide: 'slack', moon: 'full', minKg: 3, maxKg: 14, coins: 64, strength: 1.3,
    body: '#C9B8A0', belly: '#F4ECD8', fin: '#9A8668', pattern: 'spots' },
  { id: 'napoleon-bibir', name: 'Napoleon Wrasse', grounds: [7, 2], band: 'mid',
    tide: 'rising', moon: 'half', minKg: 4, maxKg: 18, coins: 72, strength: 1.35,
    body: '#4E9E8C', belly: '#DDE8CE', fin: '#2E6E5E', pattern: 'bars' },
  { id: 'kakaktua-biru', name: 'Blue Parrotfish', grounds: [2, 7, 3], band: 'shallow',
    tide: 'any', moon: 'crescent', minKg: 0.8, maxKg: 4, coins: 32, strength: 0.75,
    body: '#3E8CC4', belly: '#BFE0D2', fin: '#E4572E', pattern: 'plain' },
  { id: 'buntal-kotak', name: 'Box Puffer', grounds: [3, 2], band: 'mid',
    tide: 'slack', moon: 'any', minKg: 0.5, maxKg: 2.4, coins: 19, strength: 0.5,
    body: '#C9B25C', belly: '#F2E8C2', fin: '#8A7A34', pattern: 'spots' },
  { id: 'sidat-palung', name: 'Trench Eel', grounds: [6, 5], band: 'deep',
    tide: 'falling', moon: 'dark', minKg: 1.5, maxKg: 7.5, coins: 42, strength: 1.1,
    body: '#3E4A42', belly: '#C4C8AC', fin: '#232B26', pattern: 'long' },
  { id: 'hiu-martil', name: 'Hammerhead', grounds: [8, 6], band: 'mid',
    tide: 'falling', moon: 'half', minKg: 8, maxKg: 36, coins: 92, strength: 1.85,
    body: '#8A949A', belly: '#EFEDE4', fin: '#5A646A', pattern: 'shark' },
  { id: 'pari-manta', name: 'Dawn Manta', grounds: [8, 7], band: 'shallow',
    tide: 'rising', moon: 'full', minKg: 10, maxKg: 45, coins: 98, strength: 1.6,
    body: '#33404E', belly: '#EDEAE0', fin: '#1E2833', pattern: 'flat' },
  { id: 'tuna-sirip', name: 'Yellowfin Elder', grounds: [6, 8, 5], band: 'deep',
    tide: 'rising', moon: 'half', minKg: 7, maxKg: 34, coins: 88, strength: 1.75,
    body: '#2A5C8A', belly: '#E0E6DA', fin: '#E8C84A', pattern: 'stripe' },
  { id: 'ikan-lentera-tua', name: 'The Old Lantern Fish', grounds: [8], band: 'deep',
    tide: 'rising', moon: 'full', minKg: 2, maxKg: 9, coins: 200, strength: 1.5,
    body: '#E8A84A', belly: '#F8EBC2', fin: '#E4572E', pattern: 'lantern' },
  { id: 'bandeng-raja', name: 'Harbour King Milkfish', grounds: [0, 4, 8], band: 'mid',
    tide: 'rising', moon: 'full', minKg: 2.2, maxKg: 9.5, coins: 46, strength: 1.05,
    body: '#B8CCD2', belly: '#F6F0DA', fin: '#7E9AA2', pattern: 'plain' },
];

export function speciesById(id) {
  return THIRTY_SIX_SPECIES.find((s) => s.id === id) || THIRTY_SIX_SPECIES[0];
}

// How strongly one species wants to bite right now. Tide and moon are the
// gatekeepers; the lure band and the lure itself only tilt the odds.
export function biteWeight(species, ctx) {
  let w = 1;
  if (species.tide === ctx.tidePhase) w *= 3.2;
  else if (species.tide !== 'any') w *= 0.25;
  if (species.moon === ctx.moonPhase) w *= 2.4;
  else if (species.moon !== 'any') w *= 0.4;
  if (species.band === ctx.band) w *= 2.6;
  else w *= 0.35;
  if (ctx.weather === 'rain' && species.band === 'shallow') w *= 1.5;
  if (ctx.weather === 'wind' && species.band === 'deep') w *= 1.4;
  if (ctx.lure && ctx.lure.favours === species.band) w *= 1.6;
  return w;
}

export function speciesBitingAt(groundIndex, ctx) {
  return THIRTY_SIX_SPECIES
    .filter((s) => s.grounds.includes(groundIndex))
    .map((s) => ({ species: s, weight: biteWeight(s, ctx) }))
    .sort((a, b) => b.weight - a.weight);
}

// Seeded pick from the weighted table: same dawn, same sea, same fish.
export function pickSpecies(groundIndex, ctx, rand) {
  const table = speciesBitingAt(groundIndex, ctx);
  const total = table.reduce((sum, row) => sum + row.weight, 0);
  let roll = rand() * total;
  for (const row of table) {
    roll -= row.weight;
    if (roll <= 0) return row.species;
  }
  return table[table.length - 1].species;
}

// Depth chooses size: a deep lure meets the old, heavy end of the species.
export function rollWeightKg(species, band, rand) {
  const depthBias = band === 'deep' ? 0.55 : band === 'mid' ? 0.3 : 0.08;
  const t = Math.min(1, depthBias + rand() * (1 - depthBias));
  const kg = species.minKg + (species.maxKg - species.minKg) * t * t;
  return Math.round(kg * 10) / 10;
}

export function catchValueCoins(species, kg) {
  return Math.max(2, Math.round(species.coins * (0.5 + kg / Math.max(1, species.maxKg))));
}

export function speciesHomeNames(species, grounds) {
  return species.grounds.map((i) => grounds[i].name).join(' · ');
}
