# NEON LINK — current project status

Updated: 2026-12-03  
Repository: `lilonkjop-cmyk/NEON-LINK`  
Branch: `main`

## Game status

- The 40 campaign levels are already present in the game.
- The current phase is polishing the existing game: visuals, interface, animations, effects, controls, usability, and mobile adaptation.
- Do not create additional campaign levels unless the author explicitly asks.
- Do not change the CrazyGames SDK integration during this polishing phase unless explicitly requested.

## Runtime structure

- `index.html` — game entry point.
- `css/style.css` — game styling.
- `js/` — active game runtime.
- `generators/` — active PNG artwork used by the game.
- `neon_icons.svg` and `neon_tiles.svg` — active SVG sprite sheets.

## Supporting project materials

- `tools/level-generator/` — standalone level-authoring tools; not loaded by the game.
- `data/level-exports/` — saved campaign exports and historical level data.
- `docs/` — project instructions, design progression, generator notes, and reference screenshots.

The game must continue to run from `index.html` without loading anything from the authoring-tools folder.
