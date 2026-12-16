# Twin Harbor — Spot the Difference

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yuzhou220913-spec/twin-harbor-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/yuzhou220913-spec/twin-harbor-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

Entry for the [make.fun](https://make.fun) bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).

## The game

Three hand-drawn scenes — a harbor at dusk, a cozy cabin, a garden
market — each shown as twins with seven planted differences. Click a
difference in either picture to ring it on both; the counter tracks
how many remain. Wrong clicks cost five seconds, combos raise the
score, three hints circle a hidden difference, and the clock tightens
each level (3:00, 2:45, 2:30). Keyboard play: arrow keys move the
ring, Enter marks, H hints, P pauses. Sounds are synthesized with
WebAudio; no assets, no network, no build step.

## Run

Serve `game/` with any static server and open `index.html`, or hand
the entry in the way the grader does:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored make.fun library.

## Layout

- `game/index.html` — page and HUD
- `game/src/levels.js` — scenes, timers, the planted differences
- `game/src/scenes.js` — the vector artwork for both twins
- `game/src/main.js` — game flow, scoring, hints, keyboard ring
- `game/src/audio.js` — synthesized chimes
- `screenshots/` — real renders of the game in a browser
