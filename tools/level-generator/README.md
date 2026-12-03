# NEON LINK — Level Generator Tools

This folder contains the separate authoring tools used during campaign design. These files are not loaded by the published game.

## Main V3 playtest

Open `generator-v3-game-preview.html` through a local web server (for example, VS Code Live Server). It loads the current game runtime modules from the repository's `js/` and `css/` folders, while generator logic remains in this folder.

## Other tools

- `generator-v3-campaign-review.html` — isolated campaign candidate review.
- `generator-v3-foundation-tests.html` and `generator-v3-mechanics-tests.html` — V3 regression checks.
- `sim-tests.html` — simulator regression checks.
- `generator-v2-*.html`, `generator-tests.html`, `generator-smart-tests.html`, `constructor.html`, and `validate.html` — retained earlier-generation tools for reference and legacy testing.

## Supporting files

- `runtime/` — legacy deterministic RNG and generator used by the legacy preview/validator.
- `js/levels_manual.js` — archived manual level set required by legacy simulator tests.
- `*.js` — local V2/V3 generator, topology, scoring, validation, and simulator modules.

## Important

These tools are separate from the game runtime. Do not add their scripts to `index.html`. Do not use them to overwrite `js/levels.js` automatically: campaign changes must be reviewed and explicitly approved before entering the game.
