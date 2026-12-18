[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/Airdropwin/arus-balik-card-game-20261218/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/Airdropwin/arus-balik-card-game-20261218/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

# ARUS BALIK — The Tidebound Duel

An open-hand card duel on a Nusantara sailing ship where the tide reverses every round, turning today's strongest suits into tomorrow's weakest.

You are the Navigator. Outmaneuver **Kapten Arus** by reading both face-up hands, spending energy, and reducing the rival's hull to zero. Choose Santai (17 rival hull), Normal (20), or Badai (26, strongest AI). You always begin with 20 hull.

Each captain has a shuffled 30-card deck built from 24 distinct original cards, six in the opening hand, and a seven-card hand limit. Energy begins at 3 and grows by 1 per round to 8. Play as many affordable cards as you like; their effects resolve immediately. End your turn for the rival to act. Both captains then draw 2, energy refills, and the tide reverses. Shield absorbs ordinary damage and expires at the start of its owner's next turn. Piercing attacks bypass shield. Extra cards drawn into a full hand go to discard. An empty deck causes increasing fatigue damage on each missed draw, so every voyage ends.

**The tide rule:** In **PASANG / high tide**, Ombak (Wave) and Angin (Wind) get **+2 power**; Karang (Reef) and Bintang (Star) get **−1**. In **SURUT / low tide**, the bonuses reverse. Power never goes below zero. Every card shows base → effective power. Tide-flip cards reverse the tide *before* calculating their own damage. The Wake preserves the power each played card actually resolved with. Common, rare, and legendary cards have stone, blue, and gold borders; rarity does not change cost or power.

Controls: click cards or press **1–7** to play; **Space** or **End Turn** to pass; **M** to mute; **Enter** to set sail from the title; **R** to rematch after victory or defeat. Hover a card to lift and inspect it. All opponent cards are visible.

Run with **Node 22 or later**:

```sh
node serve.ts
```

Open http://localhost:8080 in desktop Chrome. No build, dependencies, external images, fonts, or runtime network services. The included static server only serves files from `game/`. Native browser ES modules require serving the directory over HTTP (rather than opening `index.html` as a `file:` URL).

`?seed=1` seeds both deck shuffles deterministically. Screenshot scenes are `?shot=start&seed=1`, `?shot=play&seed=1`, `?shot=end&seed=1`, and `?shot=loss&seed=1`. They render immediately with all animation and autonomous gameplay timers frozen. Starting or rematching explicitly leaves the frozen scene and begins a playable duel. The shot table is an authored illustrative mid-game composition.

```sh
node tests/logic.mjs
mkdir -p /tmp/cg-out
MAKEFUN_OUTPUT_DIR=/tmp/cg-out node main.ts
```

The game uses original procedural SVG art, an original four-suit card set, and synthesized WebAudio sounds. No commercial artwork, music, or card rules were copied. Code and original game assets are distributed under the repository's [LICENSE](LICENSE). The original make.fun submission entrypoint, server, and vendored library retain their existing license terms.
