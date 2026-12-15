# double-take-spot-difference

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rheinma/double-take-spot-difference/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/Rheinma/double-take-spot-difference/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Double Take** is a spot-the-difference game with four hand-painted scenes drawn entirely in code — a harbour market at sunrise, a moon garden with a koi pond, a snowy alpine station, and a cosy library on a rainy evening. Each twin picture hides 8 sneaky changes: a cloud swallows the sun, the owl flies off, the snowman swaps its hat for earmuffs, the fireplace goes out. Click a change in either picture to ring it with a gold marker; fast finds build a combo bonus, wrong clicks cost hearts, and pulsing hints point at one hiding change when you are stuck. A big "still hiding" counter, progress pips, timer, score and star ratings keep every scene tense, with synthesized sound effects and full keyboard play (arrow-key reticle, Tab to switch picture, Enter to mark). Fully offline, no assets, no build step.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Requires Node.js 22.18 or later. No dependencies, no build step, no network: `game/index.html` and its ES modules are the whole game. Hand the entry in with `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`, which copies `game/` and `screenshots/` to `out/` and writes `out/dossier.json` via the vendored make.fun library.

## How to play

- Compare the ORIGINAL and its TWIN side by side; 8 differences hide in every scene.
- Click (or tap) a difference in either picture — both sides get a gold ring and a check badge.
- Combos: finds within 9 seconds of each other earn +50 more each. Wrong clicks −50 and a heart; hints −75.
- Clear a scene for a time bonus and 1–3 stars; clear all four for the sharpest-eyes crown.
- Keyboard: arrows aim, Tab switches picture, Enter marks, H hint, 1–4 jump to a scene, M mute, ? help.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mkpwgra8&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
