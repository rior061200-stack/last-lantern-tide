// Eighteen lures on the harbour shop wall. Each one fishes a depth band,
// favours a kind of water and changes the bite odds the player can see.

export const EIGHTEEN_LURES = [
  { id: 'cacing-dermaga', name: 'Pier Worm', price: 0, band: 'shallow',
    favours: 'shallow', bite: 1, colour: '#B0563A', note: 'Free from the bait bucket. Honest.' },
  { id: 'udang-kecil', name: 'Little Shrimp', price: 25, band: 'shallow',
    favours: 'shallow', bite: 1.25, colour: '#E89A7A', note: 'Everything small and bright loves it.' },
  { id: 'sendok-perak', name: 'Silver Spoon', price: 45, band: 'mid',
    favours: 'mid', bite: 1.3, colour: '#C7CFD2', note: 'Flashes like a turning sardine.' },
  { id: 'bulu-ayam', name: 'Chicken Feather', price: 60, band: 'shallow',
    favours: 'shallow', bite: 1.35, colour: '#F2E8C9', note: 'Tied by the warung cook herself.' },
  { id: 'jig-karang', name: 'Reef Jig 40g', price: 85, band: 'deep',
    favours: 'deep', bite: 1.3, colour: '#E4572E', note: 'Sinks past the coral heads, mostly.' },
  { id: 'popper-fajar', name: 'Dawn Popper', price: 110, band: 'shallow',
    favours: 'mid', bite: 1.45, colour: '#E8C84A', note: 'Loud on the surface. Trevally hear it.' },
  { id: 'minnow-bakau', name: 'Mangrove Minnow', price: 130, band: 'mid',
    favours: 'shallow', bite: 1.5, colour: '#7FA86E', note: 'Wiggles between the roots.' },
  { id: 'cumi-lembut', name: 'Soft Squid', price: 155, band: 'mid',
    favours: 'deep', bite: 1.55, colour: '#D9A8B8', note: 'Grouper cannot leave it alone.' },
  { id: 'jig-palung', name: 'Trench Jig 120g', price: 190, band: 'deep',
    favours: 'deep', bite: 1.6, colour: '#3A6E9E', note: 'For water that swallows light.' },
  { id: 'lentera-kecil', name: 'Little Lantern', price: 230, band: 'mid',
    favours: 'mid', bite: 1.7, colour: '#F2A65A', note: 'Glows the colour of the boat lantern.' },
  { id: 'kepiting-palsu', name: 'False Crab', price: 260, band: 'deep',
    favours: 'deep', bite: 1.65, colour: '#B0563A', note: 'Walks sideways on the sand.' },
  { id: 'ikan-terbang', name: 'Flying Fish', price: 300, band: 'shallow',
    favours: 'mid', bite: 1.8, colour: '#9FC0CC', note: 'Skips. Sailfish chase the skip.' },
  { id: 'sendok-emas', name: 'Golden Spoon', price: 350, band: 'mid',
    favours: 'mid', bite: 1.9, colour: '#D9B25C', note: 'The pomfret thinks it is royalty.' },
  { id: 'gurita-lembut', name: 'Soft Octopus', price: 410, band: 'deep',
    favours: 'deep', bite: 1.95, colour: '#A85C4A', note: 'Eight arms, zero mercy.' },
  { id: 'pelampung-merah', name: 'Vermilion Float Rig', price: 470, band: 'shallow',
    favours: 'shallow', bite: 2, colour: '#E4572E', note: 'The float the whole harbour watches.' },
  { id: 'jig-bulan', name: 'Moon Jig', price: 540, band: 'deep',
    favours: 'deep', bite: 2.1, colour: '#E8E4D2', note: 'Pale as the moon it is named for.' },
  { id: 'umpan-mercusuar', name: 'Lighthouse Lure', price: 640, band: 'mid',
    favours: 'mid', bite: 2.25, colour: '#F2C894', note: 'The keeper swears by it. So does the marlin.' },
  { id: 'lentera-terakhir', name: 'The Last Lantern Lure', price: 800, band: 'deep',
    favours: 'deep', bite: 2.5, colour: '#FFB347', note: 'One was made. The old fish remembers it.' },
];

export function lureById(id) {
  return EIGHTEEN_LURES.find((l) => l.id === id) || EIGHTEEN_LURES[0];
}

export function lureDepthProfile(lure) {
  if (lure.band === 'shallow') return { label: 'SHALLOW 0-2 m', sink: 0.25, sizeBias: 0.08 };
  if (lure.band === 'mid') return { label: 'MID 3-7 m', sink: 0.55, sizeBias: 0.3 };
  return { label: 'DEEP 8 m+', sink: 0.9, sizeBias: 0.55 };
}

export function ownedLures(save) {
  return EIGHTEEN_LURES.filter((l) => save.lures.includes(l.id));
}

export function nextLureForSale(save) {
  return EIGHTEEN_LURES.find((l) => !save.lures.includes(l.id)) || null;
}
