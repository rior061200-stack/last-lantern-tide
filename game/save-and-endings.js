// Save, day rollover and the three endings. The final dawn arrives on
// day 7; which ending lands depends on the logbook and the orders, the
// two records the whole game has been writing.

export const SAVE_KEY = 'last-lantern-tide-v1';
export const FINAL_DAY = 7;

export function freshSave() {
  return {
    day: 1,
    coins: 40,
    boatTier: 0,
    lineTier: 0,
    lureId: 'cacing-dermaga',
    lures: ['cacing-dermaga'],
    unlocked: ['dermaga-tua', 'muara-sungai'],
    groundId: 'dermaga-tua',
    logbook: {},
    ordersDone: [],
    orderCounts: {},
    totalCatch: 0,
    dayCatch: 0,
    dayCoins: 0,
    muted: false,
    ending: null,
  };
}

export function loadSave(storage) {
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return freshSave();
    const parsed = JSON.parse(raw);
    return { ...freshSave(), ...parsed };
  } catch {
    return freshSave();
  }
}

export function storeSave(storage, save) {
  try {
    storage.setItem(SAVE_KEY, JSON.stringify(save));
  } catch {
    // A full or blocked store never stops the fishing.
  }
}

export function rollDay(save) {
  save.day += 1;
  save.dayCatch = 0;
  save.dayCoins = 0;
  return save.day;
}

export const THREE_ENDINGS = [
  {
    id: 'lantern-stays',
    title: 'ENDING 1 - THE LANTERN STAYS',
    lines: [
      'The logbook is full and the harbour is fed.',
      'You hang the last lantern on the pier post,',
      'and every boat that comes home steers by it.',
    ],
  },
  {
    id: 'lantern-sails',
    title: 'ENDING 2 - THE LANTERN SAILS',
    lines: [
      'The orders are done but the deep still calls.',
      'You take the lantern past the Gate,',
      'and the harbour watches your light go fishing.',
    ],
  },
  {
    id: 'logbook-map',
    title: 'ENDING 3 - THE LOGBOOK MAP',
    lines: [
      'The lantern goes out on the final dawn.',
      'But the logbook stays on the warung table,',
      'a map of tide and moon for the next fisher.',
    ],
  },
];

export function endingForLogbookAndOrders(save, speciesTotal) {
  const logged = Object.values(save.logbook).filter((e) => e.count > 0).length;
  const orders = save.ordersDone.length;
  if (logged >= speciesTotal - 4 && orders >= 18) return THREE_ENDINGS[0];
  if (orders >= 12 || logged >= 24) return THREE_ENDINGS[1];
  return THREE_ENDINGS[2];
}

export function isFinalDawn(save) {
  return save.day >= FINAL_DAY;
}
