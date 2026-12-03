# NEON LINK Generator V3 — audit and migration plan

Status: audit of the current tools completed; implementation plan only. This document is internal to the authoring tools. It does not change game runtime or authored levels.

## 1. Current repository layout

The `tools/` directory contains:
- `generator-v2-core.js` — deterministic graph-based generator, currently focused on ordinary wires, dead-end branches and 1–2 portal pairs.
- `generator-v2-scoring.js` — topology analysis, warnings, 0–100 heuristic score and fixed profiles for levels 11–20.
- `sim-core.js` — standalone authoring simulator; supports ordinary wires, endpoints, keys, hackers, virus, antivirus, gates, switches and portals.
- `generator-v2-preview.html` — V2-only visual preview for profiles 11–20.
- `generator-v2-tests.html`, `generator-v2-portal-tests.html`, `generator-v2-scoring-tests.html` — separate regression suites for graph generation, portals and scoring.
- `constructor.html`, `generator-core.js`, `generator-smart.js` — older constructor/generator path. The constructor still loads the legacy core/smart generator, not V2.
- `generator-tests.html`, `generator-smart-tests.html`, `sim-tests.html` — legacy/simulator regression pages.
- `approved-v2-levels-11-15.json` — authored/approved data; treat as read-only.

## 2. What V2 already does

- Deterministic seeded RNG and reproducible batches.
- Builds a connected grid tree, prunes it to the active solution skeleton, and can add attached dead-end branches.
- Supports one or two boundary recipients and checks their branch separation.
- Assigns solution rotations, scrambles a requested percentage of rotatable route tiles, and rejects solved starts.
- Supports 1–2 portal pairs by replacing a physical tree edge with a virtual portal connection.
- Runs the authoring simulator against the solved and scrambled boards.
- Provides topology metrics: cycle count, path counts, recipient independence, route distances and non-essential route cells.
- Provides candidate ranking by a fixed difficulty interval.

## 3. Confirmed gaps and stale assumptions

1. V2 is not yet a campaign generator. Its core only constructs base wire topology plus portals. Key/Hacker, Locked, Virus/Antivirus, Switch/Gate are simulated elsewhere but are not placed or reasoned about by V2 generation.
2. Profiles stop at level 20 and encode fixed settings. They do not model a cumulative unlocked-mechanics pool or the author's five-level rhythm (gentle introduction, then four proper puzzles).
3. The V2 preview is a separate page; the main `constructor.html` still loads `sim-core.js`, `generator-core.js` and `generator-smart.js`. It is not the V2 workbench.
4. The older constructor exposes Cross options and old level 11–15 assumptions. Cross is deprecated by the author and must not be offered by the new campaign generator.
5. `generator-v2-core.js` explicitly rejects cycles and supports only base topology plus portals. This is acceptable as a V2 constraint, but the next architecture must validate the full logical graph after adding mechanics.
6. V2 initializes every board cell as empty and leaves cells outside the active solution/decoy topology empty. Its `emptyCount` input reserves additional empty cells rather than controlling the final total. V3 now defines `emptyMode: auto | range | exact` and filters candidates by the final number of explicit `t: 'empty'` cells. The V3 auto heuristic currently targets a modest board-size-dependent band; the V2 topology can still produce a candidate outside that band, which is rejected. This is an initial compatibility layer, not the final V3 topology solution.
7. V2's false-portal setting is used to constrain portal placement near a dead-end branch, but the generator does not yet perform a robust counterfactual test that removing the portal pair changes the puzzle's solution structure.
8. Existing score components are mostly base-topology metrics. They do not measure mechanic dependencies, state transitions, switch-group logic, key/hacker order, infection/cleaning order, or diversity of mechanic combinations.
9. Current test pages cover useful cases, but there is no single campaign-wide suite, no cross-level mechanic unlock validation, and no systematic checks for requested settings, exact empties, diversity, or difficulty progression from 1 to 50.
10. Current profile language and score targets are legacy assumptions. In particular, old profile 12 is labelled “first cycle” while its settings specify zero cycles; do not carry those labels forward.

## 4. Preserve

- V2 seeded RNG and deterministic batch identity.
- Grid coordinate/direction helpers and tree-based base-route generation.
- Portal-as-virtual-edge concept and current portal simulator regression coverage.
- Solution-first generation and start-state scrambling.
- Simulator-driven acceptance, explicit errors, and candidate batches.
- Topology analysis concepts: path uniqueness, cycle detection, target independence, required/non-essential tiles.
- The existing V2 code and approved data remain available as a stable reference; do not rewrite them in place while V3 is being built.

## 5. V3 architecture

Build V3 as a separate toolchain under `tools/`, then replace neither V2 nor the game runtime until V3 passes regression and author review.

Proposed modules:
- `generator-v3-campaign.js`: 1–50 campaign profiles, five-level cadence, unlock schedule, per-level mechanic pool and difficulty targets.
- `generator-v3-core.js`: seeded generation orchestration, candidate retries, solution-first construction and batch output.
- `generator-v3-topology.js`: base grid graph, route tree, recipient branching, false branches, portal virtual edges, topology and cycle analysis.
- `generator-v3-mechanics.js`: placement and constraints for portals, Key/Hacker, Locked, Virus/Antivirus, Switch/Gate.
- `generator-v3-validator.js`: exact settings, solvability, unsolved start, mechanic correctness, no forbidden overlaps, meaningful mechanic participation, no accidental empty cells, and explicit failure diagnostics.
- `generator-v3-scoring.js`: 0–100 explainable score with separate topology, manipulation, mechanic dependency, visual load and campaign-fit components.
- `generator-v3-diversity.js`: structural signatures and distance between candidates and previously authored campaign levels.
- `generator-v3-preview.html`: new workbench using V3 only; no runtime dependency.
- `generator-v3-tests.html` plus focused mechanic regression pages.

Keep `sim-core.js` as the shared authoring simulation reference unless audit/testing reveals a specific simulator defect. Do not modify `js/sim.js` or runtime as part of generator work.

## 6. Campaign cadence

- 1–10: base wire language; retain existing authored content as reference.
- 11–15: junctions, walls and richer route geometry. First level of a new mechanic group is a gentle introduction; following four are full puzzles.
- 16–20: portals. Level 16 is a gentle introduction; 17–20 are proper puzzles.
- 21–25: Key/Hacker introduced gently, then combined with portals and known topology.
- 26–30: additional key/hacker patterns and Locked; combinations draw from all unlocked mechanics.
- 31–35: Virus/Antivirus introduced gently; later levels may combine with Key/Hacker, Locked and portals.
- 36–40: Switch/Gate introduced gently; subsequent levels may combine any earlier mechanics.
- 41–50: boss finale built from varied subsets of already introduced mechanics. No mandatory new mechanic. Challenging but fair, not a pile-up of every mechanic in every level.

Base wire shapes are one common language, not separate mechanic unlocks. A mechanic's first level in its five-level group should be an approachable demonstration; the next four should be real puzzles with gradual escalation. Mechanics accumulate in the available pool, but each level uses a deliberate subset.

## 7. Author-defined mechanics constraints

- Portal: paired standalone one-opening tiles, bidirectional; preserve key mask and infection state. Do not combine with overlays/endpoints/switches/gates. Existing V2 pair rules remain baseline.
- Key: adds its keyId to the current signal branch; key is not consumed; branch splits copy state.
- Hacker: blocks signals without the matching keyId; must be a real dependency, not decorative.
- Locked: prevents player rotation only; does not change signal simulation.
- Virus: sets infected=true; signal continues.
- Antivirus: sets infected=false; keys remain unchanged; infected targets reject the signal.
- Switch: player-operated toggle, initially in the wrong state for the level; repeated presses alternate states.
- Gate: all gates sharing linkId change together; correct switch state opens them, wrong state closes them. V3 must validate the solved board with the correct switch state and confirm the initial state is wrong.
- Do not silently invent extra rules for multiple switch groups; validate only the explicitly supported schema until the existing simulator and author confirm the intended behavior.

## 8. Mandatory V3 acceptance gates

- Deterministic output for the same seed and settings.
- Exact requested number of recipients, walls, portal pairs, mechanic elements, and exact final empty-cell count.
- All recipients receive a clean signal in the intended solution.
- Start state is not already solved.
- Requested scramble is respected or a precise technical deviation is reported; never silently lower it.
- Every requested false branch is attached and functional, not decorative.
- Every special mechanic participates meaningfully in the puzzle's logic.
- Portal pairs are valid and are part of the logical topology; no cycles in the active solution graph.
- Key/Hacker IDs match and each Hacker has a reachable matching key on the same signal branch.
- Virus/Antivirus order is logically valid; infected targets reject infected signal.
- Switch/Gate starts in the wrong switch state, and the intended solution works after the player toggles it correctly.
- Locked tiles remain logically rotatable in the solution but cannot be changed by the player in the play state.
- No Cross tiles are generated or exposed in the V3 UI.
- 4–6 valid candidates are returned; otherwise provide explicit failure details.
- Difficulty and diversity are measured across the full campaign, not only within a single batch.
- No runtime or approved campaign file is modified by generator development.

## 9. Migration sequence

1. Add the V3 campaign data and mechanics schema without changing V2.
2. Implement the V3 validator against the existing authoring simulator and add regression tests.
3. Reuse and extract V2 base topology and portal construction into V3 topology helpers.
4. Add mechanic placement one family at a time: Key/Hacker, Locked, Virus/Antivirus, then Switch/Gate.
5. Add campaign-wide scoring and diversity.
6. Build the V3 preview/workbench, keeping the old constructor and V2 preview intact.
7. Run seeded stress batches and all regression suites; inspect generated boards and solutions.
8. Only after the user approves candidate levels, export level data. No automatic replacement of levels 1–20.


## 10. Progress update — 24 November 2026

- V3 settings now default to `emptyMode: 'auto'`.
- `range` requires `emptyMin` and `emptyMax`; `exact` requires `emptyCount`.
- Candidate generation checks the final explicit empty-cell total, not V2's reserved-extra-empty input.
- The V3 core verifies the V2 batch response shape before reading `variants[0]`.
- Every base candidate is now passed through `generator-v3-validator.js` before acceptance.
- The redundant/incorrect validator condition that duplicated solution failure has been removed.
- Basic runtime diagnostics were executed in a JavaScript harness using the actual fetched source files: auto mode, range mode, exact mode, and a portal-enabled level each produced four candidates; every returned candidate passed the V3 validator in those test cases.
- These checks were not browser UI tests. The HTML test pages have not yet been confirmed in a real browser.

Important remaining limitation: V3 still obtains its base topology from V2. It does not yet generate Key/Hacker, Locked, Virus/Antivirus or Switch/Gate as part of `generateBatch`; the current placement helper is not integrated. The next major task is to design and implement V3 topology/mechanics integration rather than presenting this wrapper as a finished generator.


## 11. Independent V3 topology — initial implementation (24 Nov 2026)

Created `generator-v3-topology.js` and switched `generator-v3-core.js` to call it instead of V2. The new module independently builds a seeded grid tree, chooses boundary endpoints, prunes unused branches, adds requested dead-end branches, converts graph edges into wire tiles, places walls, checks final empty-cell bounds, scrambles rotatable tiles, and checks solved/start states with the authoring simulator.

This is an initial implementation, not a validated milestone yet. No post-switch harness/stress run has been completed. Verify target-side constraints (especially corners), independent recipient branching, empty-cell distributions, false-branch quality, candidate yield, and structural diversity. Portals and special mechanics are not yet supported by this independent topology module. V2 remains unchanged as a reference. Runtime and approved levels remain untouched.


## 12. Independent topology quality metrics and flexible feasibility — 24 Nov 2026

Updated generator-v3-core.js:
- Removed the arbitrary fixed empty-cell capacity reserve (cells - walls - 6).
- Capacity estimation now derives a minimum structural reserve from source, requested targets, one rotatable route element, and requested false-branch length/count. The topology builder and validator remain the final acceptance gates.
- Added per-candidate descriptive metrics: required rotations, rotatable tiles, corners, tees, false-branch lengths, signal path lengths, average/longest path, explicit empties, walls, occupied density, heuristic difficulty, interaction load, and readability.
- Difficulty and interaction load are deliberately separate. Candidate ranking prefers campaign difficulty fit, moderate interaction load, and readable density; it does not mutate candidate settings or silently relax constraints.
- Metrics are labelled heuristic, not a human-quality judgement.

Programmatic JS harness results on current fetched source:
- 6×4 auto: 4/4; repeat with same seed/settings was byte-identical at candidate JSON level.
- 8×5, two targets, three walls, two false branches: 4/4; deterministic.
- 6×4 exact=3 empties: 4/4, exactly three empties; deterministic.
- 6×4 range=2..5: 4/4 within range; deterministic.
- 10×8, two targets, eight walls, three false branches: 4/4; deterministic.

The large-board test showed heuristic interactionLoad 70–75 and 25–27 required rotations. This is currently diagnostic rather than a hard rejection. It indicates that board size, branch count, and scramble need later calibration for a light CrazyGames/mobile experience.

These were JavaScript harness checks, not browser HTML tests. V3 batch generation still does not integrate special mechanics or V3 portals. Runtime, approved levels 1–20, and V2 reference files remain untouched.


## 13. Batch mechanic integration — 24 Nov 2026

`generator-v3-core.js` now integrates mechanic placement into batch generation and validates the resulting candidate after placement:
- Key + Hacker pair (auto-completes the pair if either is requested; Key precedes Hacker on the selected route).
- Locked on an ordinary route wire.
- Virus + Antivirus pair (auto-completes the pair; Antivirus is placed after Virus on the selected route).
- Switch + Gate linked pair (auto-completes the pair; Gate starts closed and is open in the solved state; Switch is placed off-route and not adjacent to Gate).

Placements are reported under `report.mechanicPlacements`; requested/normalized mechanics under `report.mechanics`. Portal requests are explicitly rejected for now: portals must be integrated as virtual topology edges, not as ordinary tile overlays.

`generator-v3-foundation-tests.html` now includes browser regression checks for independent topology and the four supported mechanic families. The page was updated but not executed in a real browser during this session.

Programmatic JS harness results: 4/4 valid candidates for Key/Hacker, Locked, Virus/Antivirus, Switch/Gate, and their combined configuration. Same seed/settings produced identical candidate batches in each tested case. During integration, route extraction was fixed to reconstruct the Source-to-first-wire segment from the simulator's initial trace because that segment is omitted from `simulator.edges`.

Runtime, approved levels 1–20, and V2 reference files remain untouched. Portal topology is the remaining major mechanic integration task.


## 14. V3 portal virtual-edge topology — 24 Nov 2026

Portal pairs are now generated by the independent V3 topology builder, not copied from V2:
- Each pair replaces one physical active-tree edge with a virtual portal connection.
- Two reserved standalone portal cells are placed adjacent to the corresponding route nodes, each with exactly one opening directed toward its node.
- The two cells share a `portalId`; adjacent route-node tile types/orientations are recalculated after the physical edge is removed.
- Portal cells and their neighboring route nodes are reserved before wall/empty allocation. Portal endpoints are not adjacent and do not face each other.
- `mechanics: ['portals']` enables portal generation; `portalPairCount` supports one or two pairs. Portals can be combined with the integrated V3 signal/control mechanic families.

The solved board is checked by the authoring simulator; portal activation and solved/start-state validity are checked, and the V3 validator checks the requested pair count. Pair metadata is recorded in `design.portals` and `design.portalPairCount`.

Programmatic JS harness results: 7×5 with one pair: 4/4 valid; 8×5 with two pairs: 4/4 valid; portals combined with Key/Hacker: 4/4 valid. Same seed/settings reproduced identical batches in all three scenarios. HTML regression checks for one and two pairs were added to `generator-v3-foundation-tests.html`, but the page was not executed in a browser during this session.

Current limitation: each portal pair replaces one physical edge in the active tree. V3 does not yet generate extra portal-created cycles or alternate routes; this intentionally follows the current no-active-cycles rule. Runtime, approved levels 1–20, and V2 remain untouched.


## 15. Campaign profiles and endless generation — 24 Nov 2026

- Added per-level profiles for campaign 1–50: recommended board size, target count, walls, false branches, scramble percentage, mechanics, difficulty band, and introduction cadence.
- Added endless profiles for 51+: progressive board/obstacle/branch/scramble growth and rotating combinations of unlocked mechanics.
- Added `NL_GENERATOR_V3_CORE.generateCampaignLevel(levelId, seed, count, overrides)` to create a validated candidate batch directly from a campaign/endless profile.
- `validateSettings` now accepts levels >50 through endless profiles.
- Fixed recommendations that had requested Keys before unlock (level 15 and 17–20). Verified all 50 profile mechanic recommendations are subsets of their unlocked mechanics.

Programmatic JS harness: generated 4/4 valid candidates for levels 1, 6, 10, 11, 15–17, 19–22, 24–27, 30–33, 35–36, 38, 40–41, 44–45, 48, 50–51, 60, 70, 81, and 100 after the unlock correction. Campaign and endless API regression checks were added to `generator-v3-foundation-tests.html`; the page was not run in a browser in this session.

Difficulty remains heuristic and is not yet calibrated against actual playtesting; several simple configurations currently score higher than their intended campaign band. This is a known tuning task, not a correctness claim. Runtime and approved game levels remain unchanged.


## 16. Candidate quality, diversity, and campaign batch tools — 24 Nov 2026

Added `tools/generator-v3-quality.js` as a non-visual analysis layer:
- Scores each candidate against its campaign difficulty band, interaction load, readability, and estimated rotation burden.
- Reports component scores and warnings (below/above target band, high interaction load, dense board, excessive rotations).
- Computes structural similarity and within-batch diversity; candidates are ranked by quality fit plus a novelty bonus.
- Near-duplicate structures are reported, not silently deleted. Scores are heuristic comparison aids, not objective player-quality judgments.

Integrated quality ranking into `generateBatch`. Each candidate now carries `report.quality`, and the batch returns a `quality` analysis with diversity score and near-duplicate pairs.

Added `generateCampaign(levelIds, seed, count, overridesByLevel)`:
- Defaults to levels 1–50 and six candidates per level.
- Uses deterministic per-level seeds.
- Requires every requested level to produce its complete candidate batch; it throws a detailed error rather than returning a misleading partial campaign.
- Returns all candidates grouped by level and a cross-level structural similarity audit of each level's top-ranked candidate.
- Does not write to runtime level data and does not approve or publish any candidate.

Programmatic harness against current GitHub source files:
- Generated 4 candidates for every campaign level 1–50: 50/50 levels passed, all candidates passed V3 validation.
- Generated 6 candidates for every campaign level 1–50: 300/300 candidates generated, no failed levels.
- Across those 300 candidates, estimated difficulty ranged 32–94 (average 60.4), interaction load 16–83 (average 47.4), readability 65–71 (average 68.2). These distributions show that the difficulty heuristic still needs calibration; the new ranking is a comparison aid, not proof of a well-balanced campaign.
- Regression checks for quality ranking and campaign-wide audit were added to `generator-v3-foundation-tests.html`. The HTML test page was not launched in a browser.

Next work: improve logical diagnostics (mechanic-specific path/state checks, target reachability, locked-tile start/solution behavior), strengthen duplicate detection across all candidate alternatives rather than only top-ranked representatives, and calibrate difficulty/interaction metrics against human playtests. A human-facing visual editor/previewer is deliberately deferred. Runtime and approved levels 1–20 remain untouched.


## Scope correction — 24 Nov 2026

The generator is an authoring tool, not an autonomous game designer. The scope is deliberately reduced to:
1. Generate 4–6 valid candidates per requested level from deterministic seeds and campaign profiles.
2. Run mandatory logical/structural validation, including mechanic semantics and solvability.
3. Compare estimated difficulty of the selected candidates across adjacent campaign levels and flag only sharp drops/jumps for human review.

Do not continue building novelty scoring, structural duplicate dashboards, readability scoring, interaction-load ranking, or broad "fun/interest" heuristics unless the user explicitly asks. The standalone quality-analysis file may remain as parked reference code, but it is no longer part of the core generation pipeline. Do not spend time on a visual editor yet.

Immediate priority is to start authoring the actual campaign: generate small batches, inspect/select candidates, and only then save approved level data under the user's explicit direction. The progression audit is advisory and never blocks generation. Existing runtime and approved levels 1–20 remain protected.


## Playable V3 preview — 25 Nov 2026

User clarified that generated candidates must be playable inside the real NEON LINK presentation, using the existing graphics rather than an ASCII/SVG mock-up. Added `tools/generator-v3-game-preview.html` as an isolated opt-in test page.

- Reuses the actual runtime renderer, input handler, simulator, config, SVG assets and audio.
- Generates four deterministic V3 candidates for each base-profile level 1–10 and keeps generated batches in page memory.
- Includes level/variant selectors, restart and previous/next navigation.
- Deliberately does not load `js/main.js` or `js/storage.js`; it does not touch normal progression, save data, or approved levels 1–20.
- This is a playable preview, not a campaign integration or a visual editor.
- Browser playtesting is still required; do not describe the page as browser-verified until it has actually been opened and tested.


## Preview feedback update — 25 Nov 2026

User feedback: first V3 levels should teach gently, and the start/source and receiver/router endpoints were difficult to identify.

- Preview levels 1–3 now use a gentle tutorial-only override: source on left, one target on right, no walls or false branches, scramble 12% / 18% / 24%. Normal campaign profiles and approved levels are untouched.
- Existing renderer tutorial pointer now appears on levels 1–3.
- Fixed icon sprite sheet URL to resolve relative to `js/render.js`, rather than relative to the nested preview document.
- Added clear WI-FI and ROUTER endpoint captions with distinct cyan/green outlines.
- Browser visual QA remains outstanding and must be confirmed by the user after pulling.


## Approved V3 levels integrated — 25 Nov 2026

The user explicitly approved the ten previewed V3 levels and authorized replacing campaign levels 1–10 with these exact selections:

- L1 variant 1; L2 variant 4; L3 variant 3; L4 variant 1; L5 variant 2; L6–L10 variant 1.
- Exact deterministic preview seeds/settings were reused to regenerate the selected candidates into `js/levels_v3_approved.js`.
- L1–L3 retain their gentle tutorial settings (single target, source left, no walls/false branches, scramble 12/18/24%). L4–L10 retain their chosen topology, including decoy branches where generated.
- All ten passed V3 validation. Runtime simulator checks confirm each begins unsolved and the solution orientation wins.
- `index.html` loads the new approved data file; `js/main.js` now selects it for levels 1–10.
- Existing `js/levels_manual.js` remains present but is no longer used by the main loader for levels 1–10. Levels 11–20 remain on their existing approved data; higher levels unchanged.
- Treat `js/levels_v3_approved.js` as locked approved content. Do not regenerate, rebalance, or alter it without explicit user approval.
