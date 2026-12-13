# Lantern Tide — One Perfect Day

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/avisii1680769-cell/best-fishing-game-20261213-1200/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/avisii1680769-cell/best-fishing-game-20261213-1200/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

You are the lantern keeper’s child. Fish a mountain lake from dawn to lantern-lit night, fill three village orders, and fund the festival. Learn 14 original species, four habitats and four fighting styles. Keep your catch for coins or return it for goodwill. Improve your rod, line, reel and lantern, choose bait, and seek the night-only Lantern Saint.

Pure Canvas 2D, no libraries, no network, no asset downloads. All art is original code-drawn vector art and particles; all sounds are synthesized with WebAudio. No image model used. The static game has a restrictive CSP. MIT licensed.

## Controls

- **Enter / Begin button:** start. **Mouse / A D / arrows:** aim; W S / up down adjust depth.
- **Hold Space / left mouse:** charge; release to cast. The gold band is the sweet spot.
- Wait through small nibbles. **Space / click at !:** set the hook.
- **Hold Space / mouse:** reel; **release:** ease tension. Stay green. Sustained red snaps the line; prolonged slack loses the hook.
- **A D / left right / mouse:** steer against the fish’s run for a reel bonus. Green streaks build value combos.
- **1 / 2 / 3 / bait buttons:** crumb (endless), worm or moth. Worms favor deep heavy fish; moths favor rarities and bite faster.
- **K / Enter / Keep:** keep catch. **R / Release:** goodwill.
- **J / Journal:** collection, village orders and shop. **Tab / Enter:** navigate and activate buttons. **Esc:** close overlay.
- **H:** help; calm-motion toggle is inside. **P / Esc:** pause; new-day option inside pause.
- **M:** mute. **F:** fullscreen. **N:** new day from summary. Mouse buttons also complete the entire game.

Earn 600 coins or complete all orders to fund the festival. Fishing advances the clock; the village displays a summary at the end of night. Continue free fishing or start a new seeded day. Progress lives in memory for the current session; reload starts fresh.

## Run it

Node 22.18+ or Node 24, standard library only:

```sh
node serve.ts
# Open http://127.0.0.1:8080
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Any static web server can serve `game/`; there is no frontend build. `main.ts` copies the game and four screenshots, then uses the unchanged kit vendor to write `dossier.json` with the required caps. No login, upload or submission occurs.

## Verification and deterministic scenes

`shots.json` defines four seeded, live-rendered states: dusk fight, casting, collection/shop and legendary night catch. Append the specified query to the local game URL. Any gameplay input resumes the simulation. These states use the same catch, order, fish and renderer code as normal play.

With an existing Playwright installation:

```sh
PLAYWRIGHT_MODULE=/path/to/playwright node tests/playtest.cjs
PLAYWRIGHT_MODULE=/path/to/playwright node tests/capture.cjs
```

The runner drives real keyboard/mouse events and `advanceTime` (fixed simulation steps), without assigning gameplay state. `render_game_to_text` exports concise read-only state for automation. Test results and non-deliverable screenshots go in ignored `artifacts/`. See the task-directory `BUILD-REPORT.md` for results.
