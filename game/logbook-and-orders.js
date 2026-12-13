// The logbook and the twenty-seven harbour orders. Villagers remember:
// a finished order changes their greeting and unlocks their next request,
// so the harbour fills in as the logbook does.

export const TWENTY_SEVEN_HARBOUR_ORDERS = [
  { id: 'o01', villager: 'Bu Sari, warung cook', species: 'kembung-fajar', count: 2,
    reward: 40, ask: 'Two dawn mackerel for the morning sambal.',
    thanks: 'The warung smells of you now. In a good way.' },
  { id: 'o02', villager: 'Pak Darto, boat builder', species: 'belanak-dermaga', count: 3,
    reward: 45, ask: 'Three pier mullet. My apprentices eat like gulls.',
    thanks: 'Fed boys build straight boats. Yours is next.' },
  { id: 'o03', villager: 'Nek Imah, net mender', species: 'teri-lentera', count: 4,
    reward: 35, ask: 'Anchovies for the drying rack, four handfuls.',
    thanks: 'The rack is silver again, child.' },
  { id: 'o04', villager: 'Bu Sari, warung cook', species: 'lele-muara', count: 1,
    reward: 70, ask: 'One river catfish, big enough to argue about.',
    thanks: 'They argued. Then they ate. Perfect.' },
  { id: 'o05', villager: 'Lighthouse keeper Rudi', species: 'cumi-lentera', count: 2,
    reward: 65, ask: 'Lantern squid. I like things that carry light.',
    thanks: 'Two small lanterns for my big one.' },
  { id: 'o06', villager: 'Pak Darto, boat builder', species: 'bandeng-pasir', count: 2,
    reward: 75, ask: 'Milkfish for the launching feast.',
    thanks: 'The new hull slid in smiling.' },
  { id: 'o07', villager: 'Mbak Wulan, fish smoker', species: 'baronang-bakau', count: 3,
    reward: 80, ask: 'Rabbitfish take smoke beautifully. Three.',
    thanks: 'Golden. The whole lane queued.' },
  { id: 'o08', villager: 'Nek Imah, net mender', species: 'udang-windu', count: 2,
    reward: 90, ask: 'Tiger prawns for my granddaughter wedding.',
    thanks: 'She cried. The prawns were innocent.' },
  { id: 'o09', villager: 'Bu Sari, warung cook', species: 'kakap-merah', count: 1,
    reward: 110, ask: 'A red snapper worthy of the harbour board.',
    thanks: 'I wrote your name under it in chalk.' },
  { id: 'o10', villager: 'Old Bimo, retired ferryman', species: 'sebelah-teluk', count: 2,
    reward: 85, ask: 'Flounder. Flat fish, honest fish.',
    thanks: 'Flat and honest, like my ferry years.' },
  { id: 'o11', villager: 'Mbak Wulan, fish smoker', species: 'tenggiri-tiang', count: 1,
    reward: 140, ask: 'Spanish mackerel from the lighthouse piles.',
    thanks: 'Rudi waved. The fish waved back, smoked.' },
  { id: 'o12', villager: 'Lighthouse keeper Rudi', species: 'layur-perak', count: 2,
    reward: 120, ask: 'Cutlassfish shine like my lamp beam.',
    thanks: 'Silver on silver. The log is noted.' },
  { id: 'o13', villager: 'Pak Darto, boat builder', species: 'kerapu-karang', count: 1,
    reward: 150, ask: 'A grouper to christen the deep boat.',
    thanks: 'She floats deeper now. In every way.' },
  { id: 'o14', villager: 'Nek Imah, net mender', species: 'kepiting-bakau', count: 2,
    reward: 105, ask: 'Mud crabs that pinch. I pinch back.',
    thanks: 'We reached an understanding. Soup.' },
  { id: 'o15', villager: 'Bu Sari, warung cook', species: 'bawal-emas', count: 1,
    reward: 160, ask: 'Golden pomfret for the festival table.',
    thanks: 'The festival table bowed to it.' },
  { id: 'o16', villager: 'Old Bimo, retired ferryman', species: 'gabus-bakau', count: 1,
    reward: 125, ask: 'Snakehead from the mangrove dark.',
    thanks: 'Tastes like the old river. Thank you.' },
  { id: 'o17', villager: 'Mbak Wulan, fish smoker', species: 'kuwe-pulau', count: 1,
    reward: 190, ask: 'Island trevally. Bring the island with it.',
    thanks: 'The island arrived. We ate the map.' },
  { id: 'o18', villager: 'Lighthouse keeper Rudi', species: 'sidat-palung', count: 1,
    reward: 175, ask: 'A trench eel. The lamp wants a rival.',
    thanks: 'It glows less. It fights more.' },
  { id: 'o19', villager: 'Pak Darto, boat builder', species: 'tongkol-dalam', count: 1,
    reward: 220, ask: 'Deep tuna to prove the new hull.',
    thanks: 'Proven. The hull sang all the way home.' },
  { id: 'o20', villager: 'Nek Imah, net mender', species: 'kakaktua-biru', count: 2,
    reward: 150, ask: 'Blue parrotfish, pretty as thread.',
    thanks: 'I mended nets in their colours.' },
  { id: 'o21', villager: 'Bu Sari, warung cook', species: 'napoleon-bibir', count: 1,
    reward: 260, ask: 'Napoleon wrasse. The board will need bigger chalk.',
    thanks: 'Bigger chalk ordered. Worth it.' },
  { id: 'o22', villager: 'Old Bimo, retired ferryman', species: 'pari-palung', count: 1,
    reward: 240, ask: 'A stingray, gently. I knew its mother.',
    thanks: 'Gently received. She would approve.' },
  { id: 'o23', villager: 'Mbak Wulan, fish smoker', species: 'tuna-sirip', count: 1,
    reward: 300, ask: 'Yellowfin elder. Smoke needs a legend.',
    thanks: 'Legend smoked. Lane still talking.' },
  { id: 'o24', villager: 'Lighthouse keeper Rudi', species: 'hiu-karang', count: 1,
    reward: 280, ask: 'The reef shark that circles my piles.',
    thanks: 'The piles are quiet tonight.' },
  { id: 'o25', villager: 'Pak Darto, boat builder', species: 'ikan-layar', count: 1,
    reward: 380, ask: 'A sailfish for the gate boat name-board.',
    thanks: 'Her name is carved. Sailfish. Yours.' },
  { id: 'o26', villager: 'Bu Sari, warung cook', species: 'marlin-pasir', count: 1,
    reward: 500, ask: 'The last-tide marlin. Feed the whole harbour.',
    thanks: 'The whole harbour ate. Every lantern lit.' },
  { id: 'o27', villager: 'Everyone at the pier', species: 'ikan-lentera-tua', count: 1,
    reward: 777, ask: 'The Old Lantern Fish. Bring the light home.',
    thanks: 'The light is home. So are you.' },
];

export function orderById(id) {
  return TWENTY_SEVEN_HARBOUR_ORDERS.find((o) => o.id === id) || null;
}

// Orders open in harbour order: the first three at once, then each finished
// order opens the next door down the pier.
export function activeOrders(save) {
  const done = new Set(save.ordersDone);
  const open = [];
  let opened = 3 + save.ordersDone.length;
  for (const order of TWENTY_SEVEN_HARBOUR_ORDERS) {
    if (done.has(order.id)) continue;
    if (open.length < Math.min(3, opened)) open.push(order);
  }
  return open;
}

export function orderProgress(save, order) {
  return Math.min(order.count, save.orderCounts[order.id] || 0);
}

export function villagerRemembers(save, villager) {
  const finished = TWENTY_SEVEN_HARBOUR_ORDERS.filter(
    (o) => o.villager === villager && save.ordersDone.includes(o.id),
  );
  if (!finished.length) return null;
  return finished[finished.length - 1].thanks;
}

// Record one landed fish: logbook first, then any active order it feeds.
export function recordCatch(save, species, kg, coins) {
  const entry = save.logbook[species.id] || { count: 0, bestKg: 0 };
  const isNew = entry.count === 0;
  entry.count += 1;
  entry.bestKg = Math.max(entry.bestKg, kg);
  save.logbook[species.id] = entry;
  save.coins += coins;
  save.totalCatch += 1;
  save.dayCatch += 1;
  save.dayCoins += coins;

  const completed = [];
  for (const order of activeOrders(save)) {
    if (order.species !== species.id) continue;
    save.orderCounts[order.id] = (save.orderCounts[order.id] || 0) + 1;
    if (save.orderCounts[order.id] >= order.count) {
      save.ordersDone.push(order.id);
      save.coins += order.reward;
      save.dayCoins += order.reward;
      completed.push(order);
    }
  }
  return { isNew, completed };
}

export function logbookCount(save) {
  return Object.values(save.logbook).filter((e) => e.count > 0).length;
}

export function logbookRows(save, speciesList) {
  return speciesList.map((species) => {
    const entry = save.logbook[species.id];
    return {
      species,
      caught: Boolean(entry && entry.count > 0),
      count: entry ? entry.count : 0,
      bestKg: entry ? entry.bestKg : 0,
    };
  });
}
