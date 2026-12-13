[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/rior061200-stack/last-lantern-tide/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/rior061200-stack/last-lantern-tide/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

Bounty: https://make.fun/bounty/best-fishing-game-20261213-1200

# THE LAST LANTERN TIDE — 9 fishing grounds, 36 species, 18 lures, 27 harbour orders, 3 endings

The harbour lights are going out one by one. You are the last lantern
fisher, and for seven dawns your boat lantern is the light the fish come
home to. One chained system: **tide and moon choose the fish, lure depth
chooses its size, line tension decides if it lands, the logbook and
27 harbour orders turn the catch into coins, and coins buy the boat to
the next ground — where the tide runs harder.**

![Mid-fight: a red snapper leaps, rod bent, tension in the red](screenshots/1-lantern-tide-fight.jpg)

## The game

- **9 named fishing grounds** — Dermaga Tua to Gerbang Pasang Terakhir —
  each with its own depth, current, snag risk and species table, opened
  in order by boat tier and harbour fee.
- **36 species**, each gated by tide phase (rising / falling / slack),
  moon phase (dark / crescent / half / full), depth band and home
  grounds. The right tide at the right moon is the whole secret.
- **Cast meter** with a green sweet spot, **depth choice**
  (shallow / mid / deep: deep means bigger, rarer, stronger), fake
  nibbles, then the vermilion float sinks — strike in the window.
- **Tension fight**: hold to reel and tire the fish, release to drop
  tension. The gauge has a green safe zone and a red snap zone; slack
  line lets the hook fall out; snags force the rod sideways.
- **Logbook 36 species** with counts and best weights, **27 harbour
  orders** from named villagers who remember finished orders and change
  their greetings, **18 lures**, 4 boats, 4 lines, and a shop window
  that shows **what the day was worth**.
- **3 endings** on the final dawn, from logbook + orders together.
- Seven days, 04:30–18:30, tide turning twice a day, seeded weather.
  Progress saved in localStorage.

**Controls:** hold/release Space or mouse to cast, strike and reel ·
↑/↓ or wheel for lure depth · ←/→ rod angle on a snag · Tab cycles
map / logbook / shop · 1/2/3 screens · M mute. Buttons are clickable.

**Sound:** procedural WebAudio — waves, splash, reel creak that follows
tension, order bell. No audio files.

**Tech:** plain HTML + canvas ES modules, no dependencies, no network
requests, every fish and harbour drawn in code.

## Play it

```sh
node serve.ts        # then open http://localhost:8080
# or open game/index.html in desktop Chrome
```

## Files

```
game/index.html                  page: canvas + controls line
game/styles.css                  stage frame
game/nine-fishing-grounds.js     NINE_FISHING_GROUNDS, tideAtGround
game/thirty-six-species.js       THIRTY_SIX_SPECIES, speciesBitingAt
game/eighteen-lures.js           EIGHTEEN_LURES, lureDepthProfile
game/tide-moon-weather.js        tideHeightAt, moonPhaseAt, weatherAtHour
game/cast-and-bite.js            castMeterPower, biteWindowFor
game/tension-fight.js            lineTension, fishStaminaDrain, snagCheck
game/logbook-and-orders.js       TWENTY_SEVEN_HARBOUR_ORDERS, recordCatch
game/shop-and-boat.js            buyLure, unlockNextGround, dayWorthSummary
game/painted-harbour-renderer.js drawDawnHarbour, drawLeapingFish, drawBentRodAndLine
game/hud-evidence-panel.js       drawScaleStrip, drawTensionGauge, drawCatchCounter
game/map-logbook-shop-screens.js map of 9, logbook 36, shop + day worth
game/sea-audio.js                procedural waves / reel / bell
game/save-and-endings.js         endingForLogbookAndOrders, 3 endings
game/input.js                    keyboard + mouse
game/main.js                     state machine, shot staging
main.ts                          copies game/ + screenshots/, writes dossier
vendor/makefun-game.ts           kit library, unchanged
screenshots/                     4 real renders (cover = mid-fight)
```

## Screenshot scenes

Real renders of this code, staged deterministically with `?shot=` in
states a player reaches: `?shot=cover` day 3 mid-fight, catch 6,
logbook 17/36 · `?shot=map` nine grounds · `?shot=logbook` logbook and
orders · `?shot=shop` shop and what the day was worth.
