# ARUS BALIK — self assessment

Compared with the starter Block Dodger:

- **Concept distinctiveness:** A four-suit open-hand duel with reversible suit strength. Immediate tide flips let players revalue both visible hands. Stronger identity and a specific strategic hook.
- **Visual polish:** Original nautical vector illustrations, parchment cards, teal felt, layered wooden rail, ocean and distant sail, gold typography, and a compass motif across title, table and results. Authored screenshot scenes show full hands, resolved cards, energy, hull, and a legible tide rule. Expected to be substantially stronger; screenshots are produced externally, so no screenshot capture was performed here.
- **Depth / strategy:** 24 cards across attack, piercing, healing, shield, draw and tide effects; energy management, visible enemy planning, difficulty choices, and deterministic decks. AI evaluates lethal, low-hull healing, shield and tide consequences. More decision depth than avoidance and coin collection.
- **Completeness:** Playable title, three difficulties, a full duel, clear win and loss, rematches, keyboard/mouse input, seeded randomness, four static screenshot scenes, and finite games through fatigue.
- **Juice / sound:** Hover lift/tilt, flying and drawn cards, tide pulses, floating numbers, splashes, big-hit shake, moving sea, and original synthesized sound cues and result jingles. Mute and reduced-motion support included.

Target: stronger on all five axes. Shot modes intentionally freeze motion and gameplay; the Wake labels resolved power separately from live hand power to avoid ambiguity.

Validation: all JavaScript passes `node --check`; 50 seeded AI duels finish within 7 rounds. Headless Chrome DOM checks pass for all four shot scenes at 1280×800 and 1600×900, with no overflowing card text, offscreen controls, active shot animations, browser errors, or external requests. Keyboard play, difficulty, mute, opponent turns and rematch work. The make.fun dossier build succeeds using the untouched starter screenshots. No screenshots were captured.
