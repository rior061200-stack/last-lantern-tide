// The shop and the boat ladder: coins from the logbook and the orders buy
// lures, stronger line and the boats that open the next grounds. The day
// summary is the shop window that shows what the day was worth.

import { EIGHTEEN_LURES } from './eighteen-lures.js';
import { NINE_FISHING_GROUNDS } from './nine-fishing-grounds.js';

export const BOAT_LADDER = [
  { tier: 0, name: 'Sampan Lentera', price: 0,
    note: 'One lantern, one oar, no fear.' },
  { tier: 1, name: 'Perahu Karang', price: 300,
    note: 'Reef keel. Opens the reef and mangrove.' },
  { tier: 2, name: 'Kapal Mercusuar', price: 750,
    note: 'Lighthouse boat. Deep water, strong current.' },
  { tier: 3, name: 'Perahu Pasang Terakhir', price: 1500,
    note: 'Built for the Gate of the Last Tide.' },
];

export const LINE_LADDER = [
  { tier: 0, name: 'Pier Line 8 kg', price: 0, note: 'Snaps if you daydream in the red.' },
  { tier: 1, name: 'Reef Line 15 kg', price: 180, note: 'Forgives a longer red zone.' },
  { tier: 2, name: 'Trench Line 25 kg', price: 420, note: 'For tuna, rays and arguments.' },
  { tier: 3, name: 'Last-Tide Line 40 kg', price: 900, note: 'The marlin respects this line.' },
];

export function buyLure(save, lureId) {
  const lure = EIGHTEEN_LURES.find((l) => l.id === lureId);
  if (!lure || save.lures.includes(lureId)) return { ok: false, why: 'already owned' };
  if (save.coins < lure.price) return { ok: false, why: 'not enough coins' };
  save.coins -= lure.price;
  save.lures.push(lureId);
  save.lureId = lureId;
  return { ok: true, lure };
}

export function buyBoat(save) {
  const next = BOAT_LADDER[save.boatTier + 1];
  if (!next) return { ok: false, why: 'best boat owned' };
  if (save.coins < next.price) return { ok: false, why: 'not enough coins' };
  save.coins -= next.price;
  save.boatTier = next.tier;
  return { ok: true, boat: next };
}

export function buyLine(save) {
  const next = LINE_LADDER[save.lineTier + 1];
  if (!next) return { ok: false, why: 'best line owned' };
  if (save.coins < next.price) return { ok: false, why: 'not enough coins' };
  save.coins -= next.price;
  save.lineTier = next.tier;
  return { ok: true, line: next };
}

// Pay the harbour fee to open the next ground the boat can reach.
export function unlockNextGround(save) {
  const next = NINE_FISHING_GROUNDS.find((g) => !save.unlocked.includes(g.id));
  if (!next) return { ok: false, why: 'all grounds open' };
  if (save.boatTier < next.boatTier) {
    return { ok: false, why: 'needs ' + BOAT_LADDER[next.boatTier].name, ground: next };
  }
  if (save.coins < next.unlockCoins) return { ok: false, why: 'not enough coins', ground: next };
  save.coins -= next.unlockCoins;
  save.unlocked.push(next.id);
  return { ok: true, ground: next };
}

export function shopRows(save) {
  const rows = [];
  const boatFirst = BOAT_LADDER[save.boatTier + 1];
  if (boatFirst) {
    rows.push({ kind: 'boat', id: 'boat-' + boatFirst.tier, name: boatFirst.name,
      detail: boatFirst.note, price: boatFirst.price, owned: false, equipped: false, colour: '#2E7FA8' });
  }
  const lineFirst = LINE_LADDER[save.lineTier + 1];
  if (lineFirst) {
    rows.push({ kind: 'line', id: 'line-' + lineFirst.tier, name: lineFirst.name,
      detail: lineFirst.note, price: lineFirst.price, owned: false, equipped: false, colour: '#C9A84C' });
  }
  const groundFirst = NINE_FISHING_GROUNDS.find((g) => !save.unlocked.includes(g.id));
  if (groundFirst) {
    rows.push({ kind: 'ground', id: groundFirst.id, name: 'Open ' + groundFirst.name,
      detail: groundFirst.english + ' - ' + groundFirst.note, price: groundFirst.unlockCoins,
      owned: false, equipped: false, colour: groundFirst.water });
  }
  for (const lure of EIGHTEEN_LURES) {
    rows.push({
      kind: 'lure',
      id: lure.id,
      name: lure.name,
      detail: lure.band.toUpperCase() + ' - ' + lure.note,
      price: lure.price,
      owned: save.lures.includes(lure.id),
      equipped: save.lureId === lure.id,
      colour: lure.colour,
    });
  }
  return rows;
}

export function buyShopRow(save, row) {
  if (row.kind === 'lure') {
    if (row.owned) {
      save.lureId = row.id;
      return { ok: true, equipped: true };
    }
    return buyLure(save, row.id);
  }
  if (row.kind === 'boat') return buyBoat(save);
  if (row.kind === 'line') return buyLine(save);
  if (row.kind === 'ground') return unlockNextGround(save);
  return { ok: false, why: 'unknown row' };
}

// What the day was worth, in the numbers the shop window shows.
export function dayWorthSummary(save) {
  return {
    day: save.day,
    caught: save.dayCatch,
    coinsEarned: save.dayCoins,
    ordersDone: save.ordersDone.length,
    logbook: Object.values(save.logbook).filter((e) => e.count > 0).length,
    groundsOpen: save.unlocked.length,
    coinsNow: save.coins,
    boat: BOAT_LADDER[save.boatTier].name,
  };
}
