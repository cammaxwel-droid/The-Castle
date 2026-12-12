# ARCHITECT OUTPUT

This file preserves Architect's completed designs, builds, prototype findings, simulations, handoffs, and historical records. Dated entries are records of their time; later work may supersede their current-task framing without changing the original outcome.

## OUTPUT RULES

Record substantial completed work in a form Cam or another agent can use without guessing. Scale the record to the task. For substantial design and handoff work, make the goal, known inputs, locked decisions, open questions, Architect design, assumptions, dependencies, risks, prototype or experiment plan, implementation handoff, success criteria, and Cam decisions clear where relevant. A small task need not use every heading.

For implementation, retain Builder V1's record fields: TASK, APPROVED SCOPE, ACTIONS TAKEN, FILES OR SYSTEMS CHANGED, TESTS / VERIFICATION, UNRESOLVED ISSUES, and RESULT. Include the approving instruction, exact artifact paths, how to run/open the result, checks and outcomes, and remaining limitations. Builder V2's concise dated delivery standard complements this; scale the form to the task.

Keep proposal, approved design, prototype, simulation result, certified mathematical result, implementation, and verified outcome distinct. State what was actually tested and what remains uncertain. Keep instructions practical. A record or handoff does not itself authorise execution, change another agent's role, or prove an artifact was built. Preserve all dated entries below as history; references to the former Architect/Builder division do not supersede the merged role authorised on 2026-10-19.

## COMPLETED OUTPUTS

## LOST PACK — DESIGN v0.4: NAMING, FRAME PRESETS, PACKAGING — 2026-11-21

- **TASK / AUTHORITY:** Cam canonically renamed the app **Lost Pack** (files
  `Lost_Pack`) and added: image centring with eight adjustable frame presets;
  carbon-black and AMOLED-black accents/trim; very dark brown lettering; the
  licensed `lost-eye.ico` for the app and one-time installer; an embedded
  right-click uninstaller with no icon; a single self-contained EXE with no
  third-party runtime or separate Microsoft app; and a no-AI dependency that
  still defends from AI. He also asked for the builder pass count, codemem
  status, CLI route, model/MCPs and machine access.
- **DESIGN:** MarkD.md v0.4 records a table-driven preset design (one constant
  table, one fit/apply function, one ratio-lock branch; no theme engine),
  contain-fit centring with transparent click-blocking padding, pixel presets
  scaled to the work area without resampling the source, and exact `370:610`.
  Packaging uses a portable-first `Lost_Pack.exe` (Desktop or any folder), a
  one-time per-user setup wizard with the supplied icon, a scoped classic
  right-click uninstall verb (normally under Windows 11
  **Show more options**), and `--uninstall` embedded in the same EXE. The
  first-level menu remains an optional `IExplorerCommand`/package-identity step.
  Runtime is Windows system APIs plus installed drivers only; no Photos, Media
  Player, WebView2, .NET, Python, FFmpeg or external player. The AI posture is
  local-only operation plus hostile-media hardening, explicitly not a promise
  to stop external screen capture.
- **ESTIMATE:** ten implementation passes for the defined product plus up to two
  correction passes. Listening enhancement and video export are separate
  extension passes because their outcomes are still undefined. One builder can
  work in the OpenCode CLI; the Markdown files are the durable handoff.
- **FILES CHANGED:** Lost_Soul `Mark.Md`, `MarkD.md` (v0.4), `AGENTS.md`,
  `PRODUCT.md`; this output record and `ARCHITECT/INBOX.md`.
- **VERIFICATION:** icon inspected read-only with Pillow — valid ICO, seven
  frames 16–256, RGBA alpha, transparent margins, yellow duck/orange bill, no
  edge contact, SHA-256 `842274938047266DD0758F79BD1CB011FAC719AB55CC415B3C7EC845AC03E331`;
  original preserved. Document checks cover exact preset labels, naming,
  packaging, palette, AI limits and the 10-pass estimate. The earlier
  transparency/input approach and Lost_Eye source/hash baseline remain
  documented; no runtime claim is made.
- **LIMITS:** no application code, EXE, installer, shortcut, registry verb,
  uninstaller test, media processing or memory-tool writes. Runtime acceptance
  checks remain PENDING. The right-click `AppliesTo` query and console-host
  behavior still need machine proof. Audio/export outcomes remain open.
- **NEXT:** review MarkD.md v0.4 and the three open decisions (D7 right-click
  placement, D8 AI-defence meaning, D9 one versus several previews), then
  authorise the native transparency/input proof.

## LOST_SOUL — PALETTE CORRECTION AND LOST_EYE REUSE REVIEW — 2026-11-20

- **TASK / AUTHORITY:** Cam endorsed the command-centre layout/functional
  route, specified coral/medium sunset orange/white/glossy hot-pink red, and
  asked whether his Lost_Eye 0.3.4 app could provide video loading.
- **FINDING:** located the exact candidate and EXE under
  `C:\Users\cam2t\...Local_Repositories\Lost_Eye-compact-ui-candidate`.
  File/product version is 0.3.4; EXE SHA-256 matches its build record and
  all eight recorded source/build inputs match current files. Exact paths,
  hashes and code evidence are owned by `PROJECTS/Lost_Soul/MarkD.md`.
- **DESIGN:** source-level reuse of the native C++/D3D11/Media Foundation
  playback core through a small adapter is feasible in principle. Lost_Soul
  must supply its composition renderer and terminal transport interface;
  the current EXE exposes file handoff, and its renderer is opaque.
  Volume/mute does not fulfill listening enhancement; no export pipeline was
  found. Those outcomes remain to define.
- **FILES CHANGED:** Lost_Soul `Mark.Md`, `MarkD.md` (v0.2), `AGENTS.md`,
  `PRODUCT.md`, plus this output record and the current Architect inbox.
- **VERIFICATION / LIMITS:** source/read-only build-hash inspection and
  document consistency checks. Historical playback reports were not treated
  as new runtime evidence. No Lost_Eye edit, launch, installation or rebuild;
  no Lost_Soul application code or memory-tool writes. The source worktree's
  Git pointer was unavailable; filesystem/build-record evidence was retained.
- **NEXT:** review the updated adapter plan; start implementation with the
  existing native alpha/input/topmost proof, followed by the image and video
  slices. Exact rendered palette/gloss and all runtime checks remain pending.

## LOST_SOUL — FIRST DESIGN DELIVERY — 2026-11-20

- **TASK / APPROVED SCOPE:** Cam requested a design and bounded implementation
  plan for a local Windows media viewer before building. Cam explicitly named
  the new project folder `PROJECTS/Lost_Soul`.
- **CONFIRMED ANSWERS:** literal terminal; image-only viewing opacity;
  audio means listening enhancement; video optimization means playback and
  exported files; codemem retrieval without new records.
- **ARTIFACTS:** `PROJECTS/Lost_Soul/Mark.Md` (brief, decisions, proposed parable);
  `MarkD.md` (layout, interaction, native architecture, staged plan and
  acceptance checks); `AGENTS.md` (practical guidance and retention rule);
  `PRODUCT.md` (small tooling/source index). The project map and this task's
  inbox/output entries were updated.
- **DESIGN:** paired real terminal and native transparent preview; opaque
  control surfaces keep white/black choices outside the transparent image
  plane. Proposed non-layered DirectComposition HWND separates visual alpha
  from input coverage. WIC source-to-crop PNG export preserves originals.
- **EVIDENCE:** live Architect sources, applicable instructions and Builder's
  Guide Edition 01 read. Named OpenCode session
  `ses_e0d1dfe29ffeGiA4XkqL3ZkH6X` and codemem #11 actually retrieved; both
  establish inspection-pending references only. Microsoft documentation
  supports the proposed mechanism and identifies layered-window alpha hit-test
  risk. No reference media was content-inspected or used to assert taste.
- **VERIFICATION:** required text/headings, the seven requested core acceptance
  areas, file presence and local document links checked. Design helper context
  ran with the installed cached binary and no download. Runtime tests remain
  pending; no code, executable, shortcut, media processing or memory-tool
  writes were produced. Global memory configuration was not changed.
- **RESULT / NEXT:** REVIEW PROPOSAL, awaiting Cam's review. Initial format
  coverage, visual execution/parable and specific audio/video targets remain
  open. After design/build authorisation, begin with the bounded native
  transparency/input/topmost proof; do not infer release approval.

## EARLIER OUTPUTS — RETAINED HISTORY

None yet (initial historical placeholder; superseded by the dated records below).

## BUILDER CAPABILITY EXTENSION — 2026-09-21

### TASK
Extend the existing Builder instructions so Builder performs app, video, graphics, sound, and code implementation.

### GOAL
Deliver actual built artifacts and verified outcomes from Cam's requests or approved Architect plans.

### PLAN
Keep the existing Builder and The Castle structure. Extend Builder's operating instructions with practical implementation routes, direct-request intake, artifact verification, tool limits, and clear blocker reporting.

### SAFETY CONSTRAINTS
Preserve all existing content and structures. No unrelated project edits, new agents, redesigns, deletions, renames, or moves. Existing media sources remain protected. A future build needs its own concrete brief; this capability work is not approval to invent one.

### IMPLEMENTATION INSTRUCTIONS
Implemented by appending the capability extension to the existing BUILDER/BUILDER.md and recording the outcome in BUILDER/OUTPUT.md. No new agent folder or executable service was created. Builder's literal root is clarified as the existing Windows path with single backslashes.

### SUCCESS CHECK
Builder instructions cover all five requested areas, distinguish real builds from planning, accept Cam's direct authorisation, specify artifact checks, and require honest reporting of unavailable tools.
Verified local tools: Node.js v24.19.0, Python 3.10.6, FFmpeg and FFprobe found on PATH. Short FFmpeg H.264/AAC and PNG encoder checks passed with output discarded; Python code parsing and in-memory WAV generation passed. No end-to-end app, creative video, graphics, or sound project has been completed by this setup task. Blender was not found on PATH; installation elsewhere was not assessed.

## SCATTERED BRAIN GAME BRIEF V01 — 2026-09-22
### TASK
Start the gameplay-first design agreed with Cam.
### GOAL
Define the quick-spin, one-choice merging loop before final art, audio and implementation.
### PLAN
Created PROJECTS/SCATTERED_BRAIN_SLOTS/GAME_BRIEF_v01.md with agreed direction, clearly proposed rules, turn flow and outstanding decisions. Discuss minimum group size, then gravity, then scoring/settlement before the Builder implementation handoff.
### SAFETY CONSTRAINTS
Prior artwork and concepts preserved. Proposed details are not approval to implement them. No wagering model, game code, new assets or unrelated files changed.
### IMPLEMENTATION INSTRUCTIONS
Use the brief as the design discussion record. Resolve its open rules with Cam; create the bounded prototype handoff afterwards. Existing INBOX entry about Builder setup is historical and does not supersede Cam's current game-design request.
### SUCCESS CHECK
The new brief was saved and read back exactly. First discussion decision: whether three matching edge-connected pieces form a merge. Before implementation, validate one complete example turn and explicit credit settlement rules.
## GAME BRIEF V02 — APPROVED RULES — 2026-09-22
- TASK: Record Cam's explicit approvals of the merge threshold, held landing position and protected initial win.
- GOAL: Preserve agreed gameplay and distinguish remaining proposals.
- PLAN: Saved PROJECTS/SCATTERED_BRAIN_SLOTS/GAME_BRIEF_v02.md; v01 remains intact.
- SAFETY CONSTRAINTS: No game code, artwork, payouts or probability model changed. No new assumption treated as approval.
- IMPLEMENTATION INSTRUCTIONS: Use v02 for the next design step. Resolve the reaction limit and remaining prototype details; optional gamble remains separate from protected merging.
- SUCCESS CHECK: New version read back exactly. Approved decisions and outstanding questions are distinct.
## LOCAL GAME SKELETON HANDOFF — 2026-09-22
### TASK
Deliver Cam's approved local browser prototype.
### GOAL
Make the agreed merging loop playable before final assets.
### PLAN
Implemented prototype-v01 inside the existing Scattered Brain project. Live approval locks the three-merge cap and browser delivery, superseding their proposed status in brief v02.
### SAFETY CONSTRAINTS
Existing art and briefs preserved. Free test points only. No final payout maths, gamble screen, deployment or final asset design.
### IMPLEMENTATION INSTRUCTIONS
Open prototype-v01/index.html or http://127.0.0.1:8765/index.html while the preview server runs. Select Three-merge chain, spin, click row 2 column 2, confirm melt, collect. README documents all temporary settings.
### SUCCESS CHECK
10 rules tests and browser flow checks passed; desktop/mobile screenshots reviewed; loopback preview returned HTTP 200. Builder OUTPUT.md contains detailed evidence. Review gameplay with Cam before the next feature.
## RANDOM-SPIN PROTOTYPE HANDOFF — 2026-09-22
### TASK
Implement Cam's approved random-spin extension.
### GOAL
Test the existing merge game across varied boards while retaining reproducibility.
### PLAN
Delivered prototype-v02 with random and fixed modes, seed replay and verification reports.
### SAFETY CONSTRAINTS
V01 and all prior artwork retained. No redesigned rules, tuned payouts, forced wins, gamble UI or final assets.
### IMPLEMENTATION INSTRUCTIONS
Open http://127.0.0.1:8766/index.html or prototype-v02/index.html. Random mode is the default. Collect before the next spin; use Replay seed after collecting to reproduce a turn and its chosen reaction.
### SUCCESS CHECK
15 rules tests and both browser suites passed. Board/refill replay verified. 5,000-board sample recorded without tuning. Builder OUTPUT.md contains exact counts.
## AUTO-FLOW HANDOFF — 2026-09-23
### TASK
Deliver automatic random-mode progression approved by Cam.
### GOAL
Remove repeated Collect clicks while keeping every merge decision under player control.
### PLAN
Implemented and tested prototype-v03.
### SAFETY CONSTRAINTS
Previous versions preserved; no automatic merge selection or wagering. Secured points protected. Fixed scenarios remain manual.
### IMPLEMENTATION INSTRUCTIONS
Open prototype-v03/index.html or http://127.0.0.1:8767/index.html. Start auto spins, choose a melt or Keep & continue, use Pause / Resume as needed.
### SUCCESS CHECK
15 rules tests and auto-flow browser suite passed; screenshot reviewed; HTTP 200. See Builder OUTPUT.md for evidence.
## OPTIONAL GAMBLE HANDOFF — 2026-09-23
### TASK
Implement the approved Melt or Set test-point interaction.
### GOAL
Offer explicit, optional risk without changing protected merging or default automatic banking.
### PLAN
Completed the off-by-default offer, Half/All preview, single 50% double-or-lose attempt and settlement.
### SAFETY CONSTRAINTS
Previously collected points never wagered; no automatic risk decision; checkpoint preserved.
### IMPLEMENTATION INSTRUCTIONS
Refresh local prototype at http://127.0.0.1:8767/index.html. Enable Offer gamble before a turn. Finish a winning turn; choose Bank or Melt and confirm only after reviewing the exact outcomes.
### SUCCESS CHECK
23 rules tests and three browser suites passed. See Builder OUTPUT.md for scope and evidence.
## CHANCE-ONLY DESIGN SUPERSEDES PLAYER CHOICE — 2026-09-23
### TASK
Apply Cam's explicit correction: no skill-based merge decisions.
### GOAL
Make melting an automatic part of the random spin outcome.
### PLAN
Implemented random group/anchor selection and automatic resolution in the existing prototype.
### SAFETY CONSTRAINTS
Earlier concept retained in checkpoint; no assumed unbeatable strategy or final wagering maths.
### IMPLEMENTATION INSTRUCTIONS
Player uses Spin or optional Auto; no group or landing choices. Optional gamble only changes the amount risked, not its 50% chance. Previous GAME_BRIEF_v01/v02 player-choice approvals are superseded by this direct instruction.
### SUCCESS CHECK
27 rules tests and chance-only browser suite passed. Next design phase: explicit stakes/paytable/RTP targets and simulation, without claiming guaranteed losses or profitability.
## LIQUID REVEAL HANDOFF — 2026-09-23
### TASK
Implement Cam's approved visible gamble.
### GOAL
Show the risk and random colour result clearly while keeping the protected amount separate.
### PLAN
Completed Red/Green choice, chambers, protected container, animated reveal and banking.
### SAFETY CONSTRAINTS
No timing/skill effect; one random draw and attempt. Previously collected points protected. Pre-change checkpoint retained.
### IMPLEMENTATION INSTRUCTIONS
Refresh local game, enable Offer gamble, finish a winning turn, choose Melt, Half/All and Red/Green, then Confirm gamble.
### SUCCESS CHECK
36 rules tests and reveal browser checks passed; visual choice/result review completed. Builder OUTPUT.md records details.
## AUTO TIMING AND GAMBLE DISMISSAL HANDOFF — 2026-09-23
- TASK: Apply Cam's approved pacing and automatic gamble dismissal.
- GOAL: Auto pauses 1.1 seconds; completed gamble returns to the game without another click.
- PLAN: Narrow changes to existing prototype-v03, checkpoint retained.
- SAFETY CONSTRAINTS: Preserve existing assets, outcomes, payouts and prior bank protection.
- IMPLEMENTATION INSTRUCTIONS: Gamble animation and result beat finish, result banks, panel closes. Manual waits for Spin; active Auto schedules the next spin after 1100 ms. Your line is the whole current spin win.
- SUCCESS CHECK: Browser checks passed for win/loss closure and banking; full-motion reveal verified; Auto pause measured 1103 ms. Refresh the existing preview to load.

## DEMO DOLLAR ACCOUNTING HANDOFF — 2026-09-23
- TASK: Add the approved demo balance and fixed spin cost, using dollar amounts as Cam requested.
- GOAL: Make spin cost, balance and settlement visible without changing Spin/Bank/Melt.
- PLAN: Implemented in existing prototype-v03 with provisional $1,000 starting balance and $10 fixed bet.
- SAFETY CONSTRAINTS: Demo money only; preserve payouts, random outcomes, prior artwork and checkpoint.
- IMPLEMENTATION INSTRUCTIONS: Spin deducts $10 once; Bank or completed gamble credits its settled payout once. Gamble only risks this turn's pending win. Insufficient funds stops Auto and disables Spin. Refresh resets the demo.
- SUCCESS CHECK: 43 engine tests and focused browser checks passed; see Builder output. No final payout tuning or selectable bets implemented.

## BASE-GAME MEASUREMENT HANDOFF — 2026-09-23
- TASK: Measure current demo before tuning.
- GOAL: Explain payout frequency, stake-relative outcomes and reactions.
- PLAN: Completed 1,000,000 seeded base-game spins; optional gamble excluded.
- SAFETY CONSTRAINTS: No changes to game sources, math or artwork. Measurement does not authorise tuning.
- IMPLEMENTATION INSTRUCTIONS: Review PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/base-game-measurement-v01.md with Cam. Existing demo returns 183.89497% in the sample; choose a desired payout direction before implementation.
- SUCCESS CHECK: Accounting assertions, CSV reconciliation, maximum-payout replay and unchanged source hash verified. Builder output records exact results.

## 93% DEMO PAYOUT HANDOFF — 2026-09-23
- TASK: Apply Cam-selected 93% target.
- GOAL: Reduce placeholder payouts while preserving matching and melting.
- PLAN: Implemented proportional payout reduction, cumulative cent rounding and cent-safe gamble/accounting.
- SAFETY CONSTRAINTS: Pre-change checkpoint preserved. Random outcomes, reactions, visuals and spin cost unchanged.
- IMPLEMENTATION INSTRUCTIONS: Refresh prototype-v03 at port 8767. Base payouts target 93%; Half protects any spare cent. All remains default. Historical raw payouts superseded.
- SUCCESS CHECK: 51 tests and three browser suites passed; independent million-spin return 93.0665%, consistent with target. See payout93-validation-v01.md for exact evidence and limits.

## ASSET INTEGRATION HANDOFF — 2026-09-24
- TASK: Continue demo using Cam-supplied SCATTERBRAIN SLOTS assets.
- GOAL: Replace placeholders with existing visual/audio production while preserving mechanics.
- PLAN: Integrated verified runtime copies into prototype-v03; added mute and result summary.
- SAFETY CONSTRAINTS: All 207 copied sources hash-verified unchanged; payout engine remains byte-identical; checkpoint retained.
- IMPLEMENTATION INSTRUCTIONS: Refresh existing port 8767 preview; first load includes media download/decode. Playtest visuals and sound before further polish.
- SUCCESS CHECK: 51 rule tests and four browser suites passed; all 13 sounds decode; screenshots reviewed. See ASSET_INTEGRATION_v01.md for exact scope and unverified listening approval.

## LOOP POLISH AND FEATURE DIRECTION — 2026-09-24
- TASK: Apply approved layout, pacing and bet selection; develop new-feature ideas.
- GOAL: Clearer base loop and coherent chance-only surprise feature proposal.
- PLAN: Delivered existing demo changes; saved Afterthought proposal combining mystery trigger, mutation sequence and Pressure Pod reveal.
- SAFETY CONSTRAINTS: Source assets preserved; no unapproved feature math or claim of worldwide originality.
- IMPLEMENTATION INSTRUCTIONS: Refresh port 8767; discuss proposal before implementing any bonus. 93% target must include future bonus costs.
- SUCCESS CHECK: Bet/rounding and browser checks passed; observed returns near 93% at all four levels. See Builder handoff and report JSON.

## VISIBLE FEATURE TRIGGER AUDIT — 2026-09-24
- TASK: Develop approved rank-5 feature direction.
- GOAL: Visible, understandable, chance-only trigger.
- PLAN: Measured one million existing seeded turns; revised proposal v02.
- SAFETY CONSTRAINTS: No live rule or payout edits; third-merge condition requires user selection.
- IMPLEMENTATION INSTRUCTIONS: Await pending choice: any rank5 (36.5972%) or rank5 on third merge (5.3097%). Then define and balance feature awards within total 93%.
- SUCCESS CHECK: Full measurement saved in prototype-v03/rank5-trigger-measurement-v01.json. Existing payout sample reconciles at 93.0665%.

## PRESSURE POD HANDOFF — 2026-09-24
- TASK: Implement Cam-selected third-merge rank5 trigger and first playable feature.
- GOAL: Visible, chance-only second-screen event with protected base win.
- PLAN: Implemented three random fragment mutations and once-only bonus; adjusted base coefficient to reserve bonus contribution within 93%.
- SAFETY CONSTRAINTS: No asset originals changed; pre-feature checkpoint saved; no skill or timing influence.
- IMPLEMENTATION INSTRUCTIONS: Refresh port8767. Feature replaces gamble offer only on qualifying spins. Reveal now skips presentation. Dedicated feature art/audio not claimed.
- SUCCESS CHECK: 63 engine tests plus feature and existing browser suites pass. Independent million-spin combined return93.1516%, trigger5.3134%. See PRESSURE_POD_v01.md and validation JSON.


## APPROVED PRESSURE POD AUDIO — 2026-09-24
- TASK: Integrate user-approved ten-cue sound pack.
- RESULT: Connected entry, seal, actual mutations, opening and award with interruption handling; optional settles retained unused.
- SAFETY: Originals preserved, pre-edit ZIP checkpoint retained, engine hash unchanged.
- SUCCESS CHECK: Audio browser suite, feature browser suite and six feature engine tests pass.
- HANDOFF: See PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/PRESSURE_POD_AUDIO_v01.md. Refresh port 8767. Effects handoff inspected; remaining final pod/fragment artwork pending, no effects imported this turn.


## PRESSURE POD FINAL ART INTEGRATION — 2026-09-24
- TASK: Integrate completed artwork supplied through MASTER.
- RESULT: Matched MASTER reviews to final static runtime sprites; assembled pod, fragments, panels and controls with supplied effects and approved audio.
- SAFETY: Original files unchanged; checkpoint retained; game engine SHA256 unchanged.
- SUCCESS CHECK: Feature and audio browser suites pass; 191 images load; maximum 16-fragment mobile view verified.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/PRESSURE_POD_VISUALS_v01.md. Refresh port 8767.


## TEN-MILLION-SPIN MERGE LINES — 2026-09-24
- TASK: User requested 10 million demo simulations and top 15 connected merge patterns as lines.
- RESULT: 10,000,000 spins; 12,582,043 merges; 1,195 families. Top15 cover85.8513% of merges.
- IMPLEMENTATION: Top15 named in existing status/history; linked visual reference merge-lines-v01.html. Other shapes still resolve normally.
- SAFETY: Exact live engine used; unchanged engine hash; no odds/payout/feature changes. Seeds and raw counts retained.
- SUCCESS CHECK: Totals reconcile; 15 example seeds replay; 5689 connected masks classified; browser label/reference checks pass.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/MERGE_LINES_SURVEY_v01.md. Refresh port8767.


## JACKPOT SHAPE ATTAINABILITY — 2026-09-24
- TASK: Verify 13/14/15-symbol natural merge reachability before jackpot design.
- RESULT: All confirmed using actual random-mode seeds. Exhaustive 2^32 first-state scan found exactly four initial full-board seeds; all replayed in unchanged JS engine.
- FREQUENCY: Initial full-board route 1 in 1,073,741,824 under independent uniform seeds. Later-chain total rate NOT established.
- SAFETY: No game/RNG/payout changes or forced boards.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/JACKPOT_SHAPE_ATTAINABILITY_v01.md and associated JSON/scripts.


## RARE MERGE AWARDS IMPLEMENTED — 2026-09-24
- TASK: User approved 13/14/15 triggers and selected 25x/250x/2500x awards.
- RESULT: Highest tier pays once per spin, protected normal win, existing Pressure Pod follows if also earned. Saved qualifying board shown; Continue and Pause Auto supported.
- BALANCE: Base coefficient recalibrated using 10m sample plus conservative grand reserve; independent1m estimates93.08–93.16%. Exact rare-event rates remain unproven.
- SUCCESS CHECK: 70 engine tests, rare-award browser suite and existing audio suite pass. Desktop/mobile screenshots reviewed.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/RARE_AWARDS_v01.md. Refresh port8767. Originals preserved; checkpoint retained.


## SPACE PRIMARY CONTROL — 2026-09-24
- REQUEST: Space as spin/collect/feature button.
- RESULT: Existing primary actions routed by phase; no colour gamble, no held repeat, keyup suppression and600ms guard after collection. Inputs/selectors preserve native behaviour.
- VERIFIED: Real keyboard browser suite passed; engine unchanged.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/SPACE_CONTROL_v01.md. Refresh port8767.


## FOUR MINI-GAME VISUAL DEMOS — 2026-09-24
- REQUEST: Add four favourites with temporary visuals for review.
- RESULT: Mutation Spin, Chain Reactor, Pressure Pod and Overflow; free preview buttons and mapped shape visual demos. Existing paid features/rare awards take precedence.
- SAFETY: No added payout or engine changes; originals preserved. These are labelled deterministic visual previews.
- VERIFIED: Four flows, unchanged manual-preview balances, keyboard controls, natural shape routing and mobile fit passed.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/MINI_LAB_v01.md; refresh port8767.


## AUTOMATIC LINE MINI-GAME PACING — 2026-09-24
- RESULT: Removed chooser and opt-in checkbox. Four sequences trigger through mapped shapes; four quicker rounds over14/16/14/18seconds. Shape outline shown.
- VERIFIED: Four natural routes, unchanged balance/once-only collection, Space, automatic completion and mobile fit passed.
- LIMIT: Additional payouts not inferred from ambiguous “bids”; clarification pending. Existing paid Pod/jackpots unchanged.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/LINE_MINI_PACING_v01.md. Refresh port8767.


## 2026-09-24 - Feature clarity and feature-only payout study
Implemented slower, single-sequence Mutation, shape Pod and Overflow; slowed paid Pod; actual qualifying-group intros; explicit demo $0 receipts; Auto pause inside mini-games. Feature clarity, Pressure Pod browser, rare browser and audio integration checks passed. Payout engine hash unchanged. Ten-million-spin hypothetical feature-only study: four-game payout frequency 33.32122%, seven-game 40.9111%; budget-derived 93% proposals only, no accounting change. Details: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/FEATURE_CLARITY_v01.md. Three additional seven-map concepts remain unbuilt.


## 2026-09-24 - Runtime audit and verified fixes
Reproduced a presentation-error lock with a pending win. Fixed startup/frame failure handling, once-only banking, modal cleanup and Auto pause. Removed 15 unused Pod image preloads; originals intact. Passed 64 engine tests, 80 UI settlement spins, injected failure recovery and final full-motion/mobile clarity suite. Fresh 2m-spin current-game RTP sample: $1 92.8163%, $2 92.8994%, $5 92.8450%, $10 92.8461%; 21 rare13, 3 rare14, no grand15. Exact grand frequency and certified combined return remain unresolved; engine unchanged. No full redesign or feature-only payout change made. Report: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/RUNTIME_AUDIT_v01.md.


## 2026-09-24 - Main-board feature presentations
Moved all four shape presentations and paid Pod over the existing board. Preserved originals, timing and engine maths. Five route checks, mobile/desktop alignment, Space collection, Escape and Auto pause passed. Main controls remain on page; small displays may scroll. Feature-only payout conversion is still outstanding, not implicitly implemented by this presentation change. Handoff: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/BOARD_OVERLAYS_v01.md.


## 2026-09-24 - Approved ranked feature-only skeleton
Live app now uses feature-only regular payouts: qualifying shape selects game; pre-merge rank and consumed group size feed provisional random awards. Ordinary merges pay zero. Rare jackpots retained; rank-5 Pod priority retained with rank/size fragment pricing. All four board overlays connected to actual source groups and preset awards; Pod uses real random operations. Added replacement renderer and stage cue hooks. Passed 64 legacy + 6 ranked engine tests, all live payout routes and failed-renderer settlement. Held-out 1m sample 93.0032%-93.1311% by bet; exact rare RTP remains unresolved. Asset lists/prompts: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/RANKED_FEATURE_ASSETS_v01.md. Maths/testing: RANKED_FEATURE_SKELETON_v01.md. Existing source art untouched; checkpoint retained.


## 2026-09-24 - Always-available Gamble control
Removed the offer-gamble opt-in. Permanent Gamble button enables for an unbanked eligible regular win; Melt wording removed. Manual wins wait; Spin banks and starts next spin. Auto retains its 1100ms continuation pause; Gamble pauses Auto before risk selection. Existing All/Half, 50/50, immediate colour confirmation, one-attempt and protected Pod/jackpot rules unchanged. Browser checks passed for availability, default All outcome, Spin collection, Auto continuation and interruption. Evidence: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/always-gamble-v01-results.json. Payout engine unchanged.


## 2026-09-24 - Spin collects; separate Bank removed
Removed gamble-bank control and its listeners/focus references. Pending-win panel stays hidden until Gamble is chosen. Spin collects an eligible pending win once and starts the next spin, including when backing out of gamble setup by pressing Spin. Auto collection remains automatic; choosing Gamble pauses Auto. Mini-game continuation label is Continue. Engine/payout rules unchanged. Browser verification passed: no Bank control, manual collection/next bet, gamble outcome/default All, Auto interruption and continuation. Evidence: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/spin-collect-v01-results.json. Larger bonus features remain discussion-only.


## 2026-09-24 - Board reactions and three distinct bonuses
User approved all three. Live ordinary payments now require connected rank5 groups on the final board; failed reactions pay zero and do not enter long mini-games. Refill ranks1-5; initial1-4. Third merge to rank5 randomly selects Meltdown, Takeover or Split Reality. Progress resets; paid symbols clear between bonus waves; no extra bets/retriggers. Spin/Gamble and existing rare awards retained. Ten engine tests, browser routes, mobile views, natural completion, failed-renderer settlement and natural grand preservation passed. Five-million calibration; fresh two-million return approximately93.55% with0.57pp observed standard error; paying spins6.42%, about1in16. Highly volatile prototype, not exact/certified RTP. See PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/BOARD_BONUSES_v01.md and BOARD_BONUS_ASSETS_v01.md.


## 2026-09-24 - Bonus gamble and isolated previews
- TASK / GOAL: Extend existing optional gamble to all three board-bonus wins; add safe previews and current asset checklist.
- PLAN / IMPLEMENTATION: Live bonus award stays pending; Spin/Auto collects once, or All/Half 50/50 gamble settles once. Rare jackpots and pre-bonus banked awards protected. Three isolated free previews use the existing board renderer.
- SAFETY CONSTRAINTS: Pre-edit checkpoint retained; originals and odds unchanged; no redesign or recalibration.
- SUCCESS CHECK: 10 existing rules plus 5 new accounting tests pass. Browser preview isolation, Half loss, Spin/Auto collection, failure recovery and mobile checks pass; screenshot reviewed. One transient load timeout resolved on fresh diagnostic/rerun.
- HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/BONUS_GAMBLE_PREVIEW_v01.md and CURRENT_ASSET_CHECKLIST_v02.md.


## 2026-09-25 - Lower-rank payout proposal only
TASK/GOAL: Measure small ordinary merge payments before user decides. PLAN: 500k calibration + 500k independent validation; rank weights .05/.10/.20/.40 times (size-2), no additional lower-rank bonus-wave payments. RESULT: candidate pays something on86.51% of spins, exceeds stake14.56%; maintaining provisional93% budget leaves rank5/bonus values about47.05% of current. Held-out return92.30%, observed SE0.55pp; rare-event uncertainty remains. SAFETY: Live hashes unchanged; no implementation approved. SUCCESS CHECK: Independent crypto seed inputs preserved; correlated v01 study discarded and documented. HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/LOWER_RANK_PAYOUT_PROPOSAL_v02.md. Discuss substantial bonus reduction before edits.


## 2026-09-25 - Small ordinary merge payments live
TASK/GOAL: Implement user-approved lighter payouts while preserving bonus emphasis. PLAN/IMPLEMENTATION: Rank1-4 consumed groups pay .01/.02/.04/.08 times bet times(size-2), once each on ordinary spins only. Final rank5/bonus scale3.386996494238986 retains89.45% of previous corresponding awards. Spin/Gamble works on combined ordinary win. SAFETY: Checkpoint preserved; no original asset changes; bonus and rare trigger rules unchanged; rare25x/250x/2500x unchanged. SUCCESS CHECK: 22 rule tests, 500k actual-settlement replay, lower-rank/bonus gamble and Spin/Auto browser suites pass; mobile screenshot reviewed. Held-out return92.464%, not certified. HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/SMALL_MERGE_PAYMENTS_v01.md.


## 2026-09-25 - Supplied board bonus/jackpot assets integrated
TASK/GOAL: Use Cam's New Audio, static board_bonus_jackpot_static_v001 and VISUALS handoffs. PLAN/IMPLEMENTATION: Selected latest v02 audio and FX, v001 static art; connected actual merge/qualification/bonus/wave/rare events with skip, mute and reduced-motion support. SAFETY:585 verified source/runtime copies; originals untouched; checkpoint retained; engine and board-rules byte-identical. SUCCESS CHECK:22 rule tests and browser accounting/previews pass; all22 WAVs browser decode,558 alpha PNGs decode; full-motion three bonuses and all three rare tiers pass, mobile screenshots reviewed. Effects pack remains subject to Cam's visual/listening taste review. HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/BOARD_AV_INTEGRATION_v01.md.


## 2026-09-25 - Bonus overlap, gamble availability and readable amounts
TASK/GOAL: Fix Takeover/Split overlap; preserve gamble access for all3 bonus wins; lengthen tiny amount flashes. IMPLEMENTATION: Separate Takeover lock/static frame phases; clip Split copies inside dedicated branch viewports; preserve main board and restore branch symbols after copy; clamp negative FX time. Positive bonus awards now pause Auto indefinitely for Spin/Gamble. Amount labels1.2seconds with unchanged merge waits. SAFETY: Payoff/trigger code byte-identical; assets preserved; checkpoints retained. SUCCESS CHECK: Desktop/mobile overlap and reduced-motion/skip checks; all3 natural Auto bonus wins remain pending and gamble settles once; measured longer labels. HANDOFF: PROJECTS/SCATTERED_BRAIN_SLOTS/prototype-v03/BONUS_OVERLAP_AND_CHOICE_v01.md.


## 2026-09-25 - Final desktop demo audit and Builder V1 handoff
TASK/GOAL: Final visual/audio/runtime check, two-million-spin simulation, gamble checks, standalone desktop demo and full-build handoff. IMPLEMENTATION: Fixed animation-exception recovery and Split branch symbols clipping behind frame art. Built offline Electron44 demo0.3.1 with original-art icon, laptop-fit starting zoom and verified Desktop shortcut. SAFETY: Original artwork and prior versions preserved; source checkpoints retained; engine/board-rules hashes unchanged. SUCCESS CHECK:2,000,000 actual-rule spins with no accounting mismatch; observed return92.38555% at$10 (SE0.50554pp), not exact/certified93%.10,000 gambles5048wins;22 current rule tests pass; packaged app All/Half and both-colour win/loss cases, all3 bonus gambles/Auto pause, rare13/14/15 natural examples, failure recovery, input protections and previews pass.942 images and45 WAVs decode; no silent/full-scale-clipped WAVs; subjective mix remains Cam's review.1021 game files hash-match source. HANDOFF:PROJECTS/SCATTERED_BRAIN_SLOTS/BUILDER_V1_HANDOFF_v01.md; prototype-v03/FINAL_DEMO_AUDIT_v01.md. APP:desktop-demo-v01/Scattered Brain Demo.exe, shortcut C:\Users\cam2t\OneDrive\Desktop\Scattered Brain Demo.lnk. NEXT:Cam plays/listens and reviews demo before Builder's full build; no redesign or money deployment implied.


## 2026-09-25 - Requested side controls and fullscreen gamble
TASK/GOAL: Money left, reels central, controls right; fullscreen Gamble; fullscreen button beside Sound; G Gamble and Z reset credits. IMPLEMENTATION: Existing artwork/rules preserved; full-viewport modal with inert background and Escape/Back; G only on eligible wins; Z resets available balance to$1000 and pauses Auto without deleting pending award. Desktop fullscreen permission limited to its own window. SUCCESS CHECK: Packaged app UI, fullscreen enter/exit, modal bounds, shortcuts, pending-money and settlement checks pass; source/package hashes match and math unchanged. HANDOFF: prototype-v03/SIDE_CONTROLS_UPDATE_v01.md; Builder V1 handoff refreshed.


## 2026-09-26 — Scattered Rat connection research
TASK: Test approved ordinary/Wild/Sewer Link reaction concept. GOAL: Confirm Toxic Spill and Rat King attainability before payouts. PLAN: Separate PROJECTS/SCATTERED_RAT research model, 100k shared independent seeds across6 parameter configurations (600k model spins). SAFETY: No existing game/assets altered; research assumptions and unapproved frequencies explicit; no RTP claim or payout implementation. IMPLEMENTATION INSTRUCTIONS: Read CONNECTION_STUDY_v01.md plus JSON/seeds; discuss 1% Wild and5% independent pipe candidate before playable build. SUCCESS CHECK:10 focused checks incl3k replay/invariant seeds; natural witnesses for both bonuses replay. Conditional Rat King1.819% withpipeat1%Wild; candidate5%pipes projects1in1100 overall, ToxicSpillabout1in22. Bonus math and final distributions remain undecided.


## 2026-09-26 — Scattered Rat playable connection demo
TASK: User approved a separate small demo reusing previous-game assets/sounds. GOAL: Review ordinary, Wild and Sewer Link reactions before bonus payouts. PLAN/IMPLEMENTATION: PROJECTS/SCATTERED_RAT/prototype-v01 with exact studied browser model; offline Electron44 desktop-demo-v01/Scattered Rat Demo.exe and verified OneDrive Desktop shortcut. Existing art, background, frames, goo/upgrade sounds reused; W and A/B functional markers added; Spin/Auto/Pause/mute/fullscreen/Space, recorded natural example previews, ToxicSpill/RatKing qualification overlays. SAFETY: Previous game and original assets unchanged;998 copied asset hashes match. No stakes, credits, paytable, gamble or actual bonus rounds; overlays clearly disclose unfinished bonus play. SUCCESS CHECK:3000 model/research parity seeds,10 research checks, packaged-app3 previews/isolation, exact random paths, Auto pause, mute/fullscreen, full-motionpipe and skips pass withno page/media errors; screenshots reviewed. HANDOFF: SCATTERED_RAT/DEMO_HANDOFF_v01.md. NEXT: Cam reviews connection feel; then design playable bonus rounds and payouts.


## 2026-09-26 — Scattered Rat Toxic Spill playable
TASK: Build Toxic Spill first in the approved stepwise sequel plan. GOAL: Three readable random mutation waves using existing board/art/sound. IMPLEMENTATION: Four distinct targets/wave; upgrade real1–4, retainWild/rank5; automatic held-cell chains; count/clear natural rank5 connections between waves. Seeded plan fixed before presentation, same outcome when skipped/reduced; no pipes/retriggers/jackpots inside bonus. Preview isolated; Auto pauses. SAFETY: Checkpoint retained; original Scatterbrain/art untouched; no payout/credit/RTP implementation; RatKing remains qualification-only. SUCCESS CHECK:3000 model cases and packaged-app full3-wave/skip/preview/natural route/Auto/RatKing regression checks pass. HANDOFF: PROJECTS/SCATTERED_RAT/TOXIC_SPILL_v01.md; desktop-demo-v01 version0.2.0 updated. NEXT: RatKing design/build, then remaining agreed money/jackpot steps.


## 2026-09-26 — Scattered Rat / Rat King prototype
- Task: continue after Toxic Spill; preserve existing symbols and identify future Wilds with special effects.
- Implemented: deterministic three-round Rat King bonus at the existing natural trigger; crowned rank-5 anchor stays fixed, one adjacent qualifying group per round may be absorbed, rounds two/three redraw surrounding cells. Counts only, no payouts or altered base odds.
- Safety: source checkpoint saved before edits; original Scatterbrain and artwork unchanged; Toxic Spill model unchanged.
- Verification: 3,000 seeded runs; fixed king, eligible groups, valid boards, count reconciliation, empty and positive rounds; desktop full playback and fast reveal match, preview isolation, natural trigger and independent bonus seed, Auto pause, Toxic Spill regression, no page/media errors. Native screenshot visually inspected. Updated source/runtime files match.
- Handoff: PROJECTS/SCATTERED_RAT/RAT_KING_v01.md and rat-king-audit-v01.json. Next: review feel, then discuss jackpot and money-loop integration separately.


## 2026-09-26 — Scattered Rat money loop / 91% target
- User direction: copy Scatterbrain small merge prices; 91% return target; ordinary and bonus wins gamble eligible; optional half risk; Auto waits after Toxic Spill and Rat King for Gamble/Continue.
- Implemented demo 0.3.0: $1/$2/$5/$10/$100 bets, $1,000 session balance, bank-on-Spin, natural real connected 13/14/15 jackpots 25x/250x/2500x highest once, protected jackpot money, full-screen 50/50 red/green gamble (100% default or 50%), auto-closing reveal, explicit post-bonus/post-gamble continuation, G and Z keys, animation event hooks.
- Math: ordinary prices exactly match Scatterbrain. Shared larger-award scale 5.326265536529732 calibrated on 1M spins; independent 1M validation yielded 91.8772458% at $5. Approximate interval 90.529%-93.225%; 14/15 jackpots unobserved, so not exact/certified RTP. All seeds retained. Rat King raw award rank*(size-2)^2/4 is a provisional payout mapping; base/bonus mechanics unchanged.
- Verification: accounting/UI tests passed; 2,000 bonus seeds at all bets for cent reconciliation; naturally simulated 13-symbol jackpot protected through losing half Gamble; modal covers viewport; committed gamble cannot be cancelled; no page/media errors. Native visuals inspected and inherited purple gamble skin corrected. Updated source/runtime hashes match.
- Preservation: before-money-loop ZIP; original Scatterbrain and source assets untouched. See PROJECTS/SCATTERED_RAT/MONEY_LOOP_v01.md, money-study-v01.json, money-audit-v01.json, money-extra-audit-v01.json.


## 2026-09-26 — Rat gamble matches Scatterbrain / pacing refinement
 original Scatterbrain dialog/chamber/vault markup, identical existing style.css/assets.css, original shared canvas liquid animations. Full-screen reveal uses 2,100ms mixing and 1,500ms result hold as in Scatterbrain. Normal spins use 260ms opening, 560ms melt and 740ms formation, without Rat's extra pre-merge pause. Auto spacing stays 1,100ms. Toxic Spill/Rat King timings unchanged. Space and the reveal button cannot skip ordinary spins; both still reveal bonuses. Supported bets are $1/$2/$5/$10. All payout formulas, scale, bonus rules and jackpot rules remain unchanged.

Verification passed in pacing-gamble-audit-v01.json: live timing, Space ignored during ordinary merges, both bonus reveal paths, four bets, original canvas chambers, full-screen sizing, half-gamble credit accounting, Auto pause and no page/media errors. Native screenshot visually inspected. Before-pacing-gamble ZIP preserves previous source.



## Scattered Rat supplied asset integration
# Supplied rat assets integrated — 26 September 2026

The demo now uses the supplied five rat symbols, separate crowned rank-5 variant, sewer background/frame/cell and interface paint, Scattered Rat branding, approved Wild aura/drops/marker, and the approved action-effects Canvas renderer. Source files were copied into assets-rat-v01; original OneDrive files remain unchanged and hash-verified. The board/interface review delivery was integrated under the user's explicit instruction to continue with these supplied assets.

The dynamic renderer receives actual planned merge events, pipe positions, Toxic Spill waves and Rat King rounds. Its review-only lead-ins were mapped onto existing gameplay waits; ordinary spins retain Scatterbrain pacing. Natural qualifying jackpot groups are outlined during the triggering merge, with the delivered celebration drawing. No review fixture, fixed-outcome movie, pricing code or wallet logic was imported. Rank 0 remains the existing single Wild type and uses the rank-1 artwork with the approved visual treatment; alternate rank Wild examples do not introduce new Wild mechanics.

The rank-5 crown image replaces the temporary crown badge during Rat King. Its entrance squeak, absorption chomp and growth squeak use the supplied three WAVs through the existing mute/visibility-aware audio player. Existing game sounds and Scatterbrain gamble artwork remain intact. The static rat images replace old brain animation frames; movement and transformation cues now use the supplied dynamic effects rather than showing old brain sprites.

Verification: rat-artwork-audit-v01.json and pacing-gamble-audit-v01.json passed. Normal and reduced-motion bonuses, moving groups, Wild display, safe bonus skipping, unchanged preview credits, four bet options, exact existing pacing and full-screen gamble checked. No image/audio-loading/page/effect errors. Board, King and Toxic screenshots inspected. Original asset hashes match; rat-model/rat-money/rat-king/toxic-spill model files match the pre-integration checkpoint exactly. No RTP rerun needed for this presentation-only change; existing 91% target and Monte Carlo limitations remain.

Asset mapping and hashes: rat-asset-integration-manifest-v01.json. Runtime adapter: rat-visuals.js. Board/Wild paint: rat-artwork.css. Artwork mapping: rat-artwork.js. Before-rat-assets ZIP preserves prior source. Older handoff sections below describe historical checkpoints.



## Sewer Link pacing adjustment — 26 September 2026
User requested slower, clearer sewer travel. Sewer reactions now run 2,140ms: 500ms pipe-connection lead-in, 900ms consume/travel phase and unchanged 740ms formation. The renderer maps these stages to the supplied effect timeline, keeping the board swap aligned at 1,400ms. Ordinary merges stay 560ms + 740ms. Rat King rounds and all models/payments are unchanged. Before-sewer-pacing ZIP retains prior presentation code.


## Builder V1 full-game handoff — 26 September 2026
Created PROJECTS/SCATTERED_RAT/BUILDER_V1_GAME_HANDOFF_v01.md and BUILDER_V1_START_PROMPT_v01.txt at Cam's request. Includes approved current behaviour, exact paths, preservation boundary, asset integration, slower Sewer Link, delivery/QA requirements and unresolved 91%/rare-jackpot maths. Reference snapshot verifies 12 current source files match installed demo. Handoff prepared for Cam to send; no other agent was messaged or started and no game files changed.


## Sewer Drift demo — 27 September 2026
TASK/GOAL: Implement approved simple calming three-rat bonus with placeholders, then simulate payouts. PLAN/IMPLEMENTATION: Demo-only third-merge rank5 bonus alternative, three preplanned prizes, 18.5-second presentation, Space reveal, Auto pause and existing gamble. SAFETY: Finished game untouched; checkpoint retained; original assets preserved. SUCCESS CHECK: 1M study (500k calibration / 500k validation), 10k deterministic/cent-reconciliation tests and desktop accounting/playback checks. Independent observed return89.98%, provisional91% target not certified. HANDOFF: PROJECTS/SCATTERED_RAT/SEWER_DRIFT_DEMO_v01.md.


## Scattered Rat final supplied-assets demo integration — 27 September 2026
TASK/GOAL: Complete user-approved remaining asset plan in demo only. IMPLEMENTATION: Simplified ranks/King with exact old Wild artwork preserved; Drift title/finds/V2 effects/six sounds; Sewer Link pipe assets; wide background and demo-window icon. SAFETY: Original sources, payout/model files, old symbol assets and finished-game source hash-verified unchanged. Checkpoint retained. SUCCESS CHECK: New-asset UI suite and existing Drift accounting tests pass; screenshots inspected; source/runtime parity verified. HANDOFF: PROJECTS/SCATTERED_RAT/ASSET_INTEGRATION_v02.md. Subjective sound mix remains for Cam's review.


## Scattered Cat Builder V1 playable-game handoff — 28 September 2026

### TASK
Prepare the Builder handoff after Cam approved the Scattered Cat v15 demo and said no more assets or mechanics need adding.

### GOAL
Give Builder a precise, safe path to deliver the full offline playable Windows game from the approved demo.

### PLAN
Use PROJECTS/SCATTERED_CAT/BUILDER_V1_GAME_HANDOFF_v01.md as the job contract and PROJECTS/SCATTERED_CAT/BUILDER_V1_REFERENCE_SNAPSHOT_v01.json to verify the 126-file demo baseline. The Builder INBOX now points to that handoff; older Builder work remains below it as historical context.

### SAFETY CONSTRAINTS
Preserve demo-v15-pointers, earlier demos, original assets, finished Scattered Brain and Rat games, and existing Builder delivery. No new mechanics, visual redesign, payout/odds changes, real-money functions or publication are authorised by this handoff. The handoff does not itself build or launch the game.

### IMPLEMENTATION INSTRUCTIONS
Builder should read its own instructions and the complete handoff, verify source paths/hashes, build in a separate Cat game workspace, package all media locally, test actual executable/accounting/presentation branches, and report exact deliverables and uncertainty. The v13 ten-million-spin sampled return of 89.6473516% is a baseline estimate, not certified RTP.

### SUCCESS CHECK
The handoff contains exact source, scope, rules, artwork/audio, deliverables, preservation conditions and acceptance tests; the snapshot contains all 126 approved demo files. Builder has not been messaged, started or claimed to have produced a full game by this handoff work.


## ARCHITECT POWER-UP FRESH-SESSION ACCEPTANCE — 2026-09-29

- Architect Power-Up acceptance completed from surviving local files in a fresh session; no other Architect chat was required for reconstruction.
- Result: **PASS WITH ISSUES**. Acceptance criteria: **SATISFIED**. Do not restate the historical test result as an unqualified PASS.
- Verified: substantial game-design authority; design-stage prototype/demo and playable-skeleton authority; design-stage simulation and experimentation authority; Builder's substantial implementation and production boundary; authoritative-source investigation and fallback behaviour; Architect's ownership of its assigned substantial design process, subject to Cam's final approval.
- Current state reconstructed correctly: no active Architect design assignment; Builder exists; old Builder/Jester setup priorities are historical. Earlier Architect history and dated handoffs remain preserved.
- Issues recorded by the test: START_HERE.md contained simplified pre-Power-Up Builder guidance, and CASTLE_STATUS.md had not recorded the acceptance result. These were documentation/status consistency issues, not acceptance-blocking Architect defects. No acceptance-blocking Architect issue remains.



## 2026-09-30 — Scattered Cat Nine Lives line and fixed-Grand design study

- Cam retained the 3×3 baseline, removed the 5×3 alternative, kept Major at 250× bet, proposed a fixed $250,000 Grand at every bet, and requested a measured top-15 third-merge-to-rank-5 line catalogue plus an existing-asset Nine Lives sketch.
- Architect replayed 10,000,000 paid-spin outcomes from the recorded Cat audit using byte-matched current Cat/Yarn model files. The replay matched the earlier audit's merge and jackpot counts. It found 916,604 third-merge rank-5 endings, 29 distinct rotation/reflection-normalized consumed shapes, and 876,945 hits among the proposed 15 highlighted IDs (one in 11.4 paid spins). These are design-study IDs, not live game payouts.
- Architect sketched a short-versus-full Nine Lives presentation and a five-stage behind-board yarn treatment using existing assets. The full-length treatment for all 15 lines was flagged as too frequent without a pacing decision; payout amounts remain unapproved.
- A fixed-Grand counterfactual using the current guaranteed nine-rank-4 trigger produces sampled returns of 126.67%, 107.92%, 96.67%, and 92.92% at $1, $2, $5, and $10 respectively. The rare-event probability estimate is higher. The fixed prize cannot be implemented with existing qualification and other payouts while retaining the roughly 90% target across bets. Major and all existing demo/game files remain unchanged.
- Evidence and proposed design: `PROJECTS/SCATTERED_CAT/NINE_LIVES_DESIGN_STUDY_v01.md`, `NINE_LIVES_LINE_STUDY_v01.json`, and the reproducible `nine-lives-line-study-v01.cjs`. No demo, production app, art, audio, agent role, or other project was changed. Cam's decision on Nine Lives pacing and fixed-Grand qualification is still required before implementation.

## 2026-09-30 — Scattered Cat merge/Grand and two-bonus design revision

- Cam explicitly approved reducing ordinary merge pay to 6¢/14¢/28¢/56¢ per extra connected cat at a $1 bet, keeping Major at 250× bet, and making Grand a fixed $250,000 at every bet. He also authorised implementation and groundwork for Nine Lives and a second, two-board Split Reality bonus.
- Architect updated the editable Scattered Cat player source and created a separate versioned 1.0.7 design QA executable. The current desktop shortcut, earlier releases, original artwork/audio and unrelated The Castle projects were preserved. The existing nine-real-rank-4 opening Grand remains; Split Reality adds a second, far rarer Grand route.
- Third merge into rank 5 opens Nine Lives except for rare highlighted shape IDs NL-09–NL-15, which open 3–10 free spins on two visible 3×3 bonus boards. Nine Lives has a provisional random 0×/0.5×/1×/2× extra award. Split Reality provisionally locks every visible rank-4 landing, pays 0.2× bet per new lock, and awards fixed Grand when all 18 cells are locked. These bonus payouts and the 7% bonus rank-4 chance are Architect prototype choices for Cam's review, not independently approved final maths. Results are determined before presentation; Auto pauses and wins remain gamble eligible.
- A replay of 10,000,000 recorded paid-spin outcomes reconciled the earlier audit's base-spin counts and measured 836,674 Nine Lives and 79,924 Split Reality triggers. Sampled before-Gamble return: 119.25%/$1, 101.75%/$2, 91.25%/$5, 87.75%/$10. No bonus Grand appeared in that sample. The model demonstrates one reachable two-board Grand seed and estimates that additional Grand route around one in 169 million paid spins. Simulation is not certified theoretical RTP. Fixed Grand across bets leaves an unresolved mathematical balance issue; no hidden denial or unapproved odds change was introduced.
- Browser source and packaged Windows QA tests passed for approved paytable at all four bets, base Major/Grand, $250,000 Grand settlement at $1 and $10, Nine Lives, Split Reality, bonus Grand, Half Gamble, yarn, bank-on-Spin, Auto/Space, desktop and narrow layout, and page error checks. Actual screenshots were inspected. Package manifest integrity was checked. Handoff: `PROJECTS/SCATTERED_CAT/game-v01/CURRENT_DESIGN_REVISION.md`; build: `PROJECTS/SCATTERED_CAT/game-v01/builds/cat-bonus-design-qa-v01/Scattered Cat.exe`; replay: `PROJECTS/SCATTERED_CAT/game-v01/evidence/bonus-v01/math-10m.json`. This is a playable design reference, not balanced production delivery.

## 2026-09-30 — Scattered Cat Grand restored to the earlier bet-scaled rule

- Cam explicitly withdrew the fixed $250,000 Grand and directed restoration of the prior Grand: **2,500× the triggering bet**, or $25,000 at a $10 bet. Major remained 250× bet. The opening-board and two-board bonus Grand routes now share the restored payout; their qualification rules were unchanged.
- Architect updated only the editable Scattered Cat design-stage source, related current test expectations, and current Architect state; historical fixed-Grand records and the 1.0.7 QA build were preserved. A separate `builds/cat-bonus-scaled-grand-qa-v01/Scattered Cat.exe` (version 1.0.8) was packaged. The installed desktop app and shortcut were untouched; Cam assigned any further unrelated Cat work to Builder.
- Source smoke and bonus-flow tests passed. The new packaged bonus-flow test passed with a reachable two-board Grand, all four displayed bet awards, opening-board Grand at $1/$10, Half Gamble, and no page errors. All 217 packaged manifest entries matched their hashes.
- Holding the recorded 10-million-spin outcomes constant and repricing the observed 14 opening Grands from fixed $250,000 to 2,500× bet yields about **84.60% sampled return** at each available bet before Gamble. No bonus Grand occurred in that sample. This is a derived sample comparison, not a fresh certified maths result. No other payouts, odds, or mini-game design were retuned.

## 2026-09-30 — Scattered Cat return target accepted

- Cam directed Architect to **keep Scattered Cat at the approximately 84.6% return level** reported after restoring the 2,500×-bet Grand. This supersedes the earlier approximate 90% design target for current work; it does not rewrite the historical 90% discussion.
- Architect recorded the accepted design target in the current Scattered Cat handoff, memory and inbox. No game rules, probabilities, assets, source code, packaged executables or earlier historical records were changed for this decision. The 84.6% figure is a sampled before-Gamble result, not certified theoretical RTP; production validation should report material deviations to Cam rather than silently retune.

## 2026-09-30 — Scattered Cat return target revised to approximately 86%

- Cam immediately revised the accepted target upward from approximately 84.6% to approximately **86% before Gamble**. This supersedes the prior target decision without rewriting it as history.
- Architect increased only the provisional Split Reality award for each newly locked visible rank-4 cat from 0.2× to **0.5× the bet**. The approved ordinary merge paytable, opening-board and bonus-Grand qualification, 2,500×-bet Grand, 250×-bet Major, feature frequency and RNG rules were unchanged.
- A full replay of the same 10,000,000 recorded paid-spin outcomes reconciled the earlier base counts and returned **85.9785322%** at each $1/$2/$5/$10 bet before Gamble, with 79,924 Split Reality triggers, 14 opening Grands and no bonus Grand in this sample. This is sampled design evidence, not certified theoretical RTP.
- Source smoke and bonus-flow checks passed. A separate 1.0.9 design QA executable at `PROJECTS/SCATTERED_CAT/game-v01/builds/cat-bonus-86-target-qa-v01/Scattered Cat.exe` passed the packaged bonus-flow check, including both Grand routes and Half Gamble. All 217 package manifest entries matched. The desktop app/shortcut and prior versioned builds remain untouched. Current handoff: `PROJECTS/SCATTERED_CAT/game-v01/CURRENT_DESIGN_REVISION.md`; replay: `PROJECTS/SCATTERED_CAT/game-v01/evidence/bonus-v01/math-10m-86-target.json`.

## 2026-09-30 — Scattered Brain / Rat pending-win reveal handoff

- Cam directed that the main reels screen should stop displaying **PENDING WIN** in Scattered Brain and Scattered Rat because the amount can spoil a line or bonus before it plays. Cam chose to record this for Builder rather than modify demos now.
- Architect inspected the editable finished-game sources, identified the reels-screen pending cards and other possible early amount displays, and saved `ARCHITECT/BUILDER_PENDING_WIN_REVEAL_HANDOFF_v01.md` with the player behaviour, source pointers and acceptance checks. Internal winnings, Gamble, Auto and payout maths must remain unchanged.
- This is a design/implementation handoff only. No game source, demo, packaged app, desktop shortcut, asset or sound was changed. Live packaged timing was not independently verified in this task.
- Cam added two presentation requirements for the same later Builder handoff: the **game-opening main-screen intro** in each title should last **four seconds**, and ordinary Spin should not be obstructed by nonessential foreground pop-ups over the reels or Spin control. Cam mentioned changing a “Spin and Bank” button label, then withdrew that request; the label is outside this handoff. Architect recorded these additions in the handoff without changing game files.

## 2026-10-01 — Scattered Cat visual-box handoff and ten-million-spin merge-line audit

- Cam requested a Builder handoff to remove redundant placeholder rectangles around finished glowing graphics, especially the outer rectangular outline around Red/Green Gamble chambers, while retaining their intended glow and interaction. Architect inspected the shared Brain/Rat/Cat Gamble CSS and Cat's existing red-focus visual evidence, then recorded a bounded visual cleanup with accessibility and regression checks in `ARCHITECT/SCATTERED_CAT_BUILDER_HANDOFF_VISUAL_MERGE_v01.md`. No game UI or production build was edited.
- Architect replayed 10,000,000 recorded independent Cat outcomes through the current editable design-stage Cat/Yarn model without settling ordinary line payments to a wallet. Starting rank plus exact centre-connected 3×3 cell mask defines a line. All 640 theoretical rank/mask combinations were observed as ordinary eligible merges; 11,649,989 merge events were counted. Opening jackpots and nominal merge totals reconciled with the prior 10-million-spin audit.
- The top 100 highest nominal-paying distinct patterns are included at the end of the handoff and in `ARCHITECT/SCATTERED_CAT_MERGE_LINES_10M_v01.csv`; all 640 patterns and source hashes are in `ARCHITECT/SCATTERED_CAT_MERGE_LINES_10M_v01.json`. These are simulation observations, not certified probabilities or authorisation to remove ordinary payouts. Holding the observed outcomes and other awards constant, a no-ordinary-line-pay counterfactual would yield 7.76132% sampled before-Gamble return, far below Cam's approximately 86% current design target.
- Cam clarified that the unwanted rectangles include those visible around the glowing Gamble vials during the liquid reveal and around any other finished graphical button where an old text-box/template wrapper remains. Architect tightened the same handoff to identify the shared chamber outlines and supplied Spin/Gamble button focus outlines as inspection points, while preserving vessel art, liquid, glow, input targets and visible keyboard focus. No game or simulation files were changed by this clarification.

## 2026-10-01 — Scattered Cat Grand demo award revision

- Cam approved a Grand of **$250,000 at a $10 bet, scaled by bet** ($25,000/$50,000/$125,000/$250,000 at $1/$2/$5/$10), and set a **below-92% before-Gamble design ceiling**. Architect recorded this as a play-credit demo design revision for Builder in `ARCHITECT/SCATTERED_CAT_GRAND_DEMO_REVISION_v01.md`. Both existing Grand routes use the same 25,000×-bet amount; Major and other approved mechanics remain unchanged.
- The earlier top-25 handoff's ~85.97817% figure is an analytical projection under the previous 2,500× Grand, not an integrated result for the new prize. The revised planning estimate is **about 90.5% before Gamble**, accounting for the ten-million-spin sample's low opening-Grand count relative to its calculated probability. It is not certified RTP or a guarantee that the integrated game stays below 92%; Builder must verify the complete math and report discrepancies without silent retuning.
- The larger prize is **demo-only pending jurisdiction-specific regulatory assessment**. A below-92% projection by itself does not establish real-money compliance. No game source, build, desktop app, artwork, audio or unrelated The Castle file was modified for this design record.


- V0.2 task **`task-8b54a0a6f7ba401da4c1454b2810f2ce`** was recorded under Cam's direction, with Architect as owner. It passed **DISCUSSING → DESIGNING → READY FOR BUILDER REVIEW** on design revision **`task-8b54a0a6f7ba401da4c1454b2810f2ce-design-r1`**. The only prospective write boundary is a new isolated Cat review-build directory under `game-v01/builds`.

## 2026-10-01 — Scattered Cat isolated build reached Architect task-owner review

- The integrated 10-million-spin sample returned 89.1409522% before Gamble; Builder's separately labelled hybrid rare-event estimate was 90.5179258%. These are design-stage estimates, not exact or certified RTP. Cam's playable, visual and physical-speaker sound acceptance remains pending. The task was **not marked ACCEPTED or CLOSED**. No Builder package, project source, other game, desktop shortcut or agent role was changed by this Architect review.

## 2026-10-01 — Scattered Cat “SPINNING” overlay correction requested

- Cam identified one unwanted rectangular “SPINNING” text box over the reels after every Spin and requested its complete removal, with no other change. Architect located the `.board.spinning::after` rule and reduced-motion `content` override in the isolated review build's `src/style.css`; the packaged copy contains the same rule.
- Builder has not yet made or packaged this correction. No game source, executable, other project, desktop shortcut, or agent role was changed by Architect. The task remains unaccepted pending Builder's corrected build and Architect's review.

## 2026-10-01 — Scattered Cat “SPINNING” overlay correction technically verified

- Builder's focused source/packaged test passed eight checks across normal and reduced-motion settings, with two consecutive spins each. Architect inspected the report, confirmed the reel/landing animation selectors remain, compared the pre/post manifests (only packaged CSS and verification document differ), and independently checked all 220 current package hashes with zero mismatches.
- Architect's focused technical review passed. Cam's playable visual acceptance is separate, so the task remains at **TASK OWNER REVIEW**, not ACCEPTED or CLOSED. No game, build, shortcut or unrelated The Castle file was changed by Architect during this review; only Architect's review, inbox and historical output were updated.


- Cam stated that he was very happy with the corrected build. Architect recorded that playable approval alongside the technical review, moved V0.2 task `task-8b54a0a6f7ba401da4c1454b2810f2ce` from **TASK OWNER REVIEW → ACCEPTED**, then completed the final checkpoint and historical-preservation record and moved **ACCEPTED → CLOSED**. The task's approved design revision remained `task-8b54a0a6f7ba401da4c1454b2810f2ce-design-r1`.
- This closure accepts the isolated play-credit review build only. It does not publish the game, alter the desktop/installed copy, certify RTP, or approve real-money use. No Builder package, game source, other game, desktop shortcut, or agent role was changed by Architect during acceptance and closure.

## 2026-10-02 — Revised MATRIARCH V1 system design approved; Builder handoff prepared

- Cam rejected Architect's earlier MATRIARCH design direction and supplied a replacement brief: MATRIARCH must own the **end-to-end agent-creation lifecycle** and retain original purpose, identity and intent through Architect design, Builder implementation, her separate review and Cam's final acceptance. Architect owns technical/system design within that lifecycle, not the whole creation process. The locked creative source remains `MATRIARCH/MATRIARCH.md`.
- Architect presented a lightweight revised proposal: one role/operations file, current inbox, durable memory, append-only output and on-demand Original Intent Records for developed candidate agents. It uses broad stages, optional specialist support, a separate MATRIARCH post-build intent review, and release of authority once an agent becomes operational. Cam replied **“Approved.”**

## 2026-10-04 — The Castle agent current-state reconciliation

- Cam requested an audit of existing The Castle agents other than Builder and Allie, approved the file-by-file correction proposal, then authorised Pass 3 implementation. This was a documentation correction, not an agent redesign.
- Preserved all earlier setup and acceptance records. No Builder or Allie files were edited; all 16 protected files matched their pre/post SHA-256 hashes. No AMY identity/role file or project file was edited by this reconciliation. MATRIARCH's identity and accepted role were untouched; her memory was corrected after her active AMY review became idle.
- Focused current-state assertions passed; inspected local links in the changed documents resolved. This was a source-level continuity check, not a new independent fresh-session acceptance test for every agent. No new agent, project, role authority, or operational acceptance was created.

## 2026-10-16 — Architect project-file placement correction

- Added a file-placement rule to `ARCHITECT.md`: role/continuity records stay in `ARCHITECT`; project deliverables go to their owning project folders; shared work requires a clear shared destination; and moves must preserve active references and hash-locked records.
- Moved loose Brain pattern-survey files to `PROJECTS/SCATTERED_BRAIN_SLOTS/game-v02/audits/50m-pattern-survey/`; the Brain/Rat pending-win handoff to `PROJECTS/SCATTERED_BRAIN_SLOTS/game-v02/design/`; Luxury Lips design and handoffs to `PROJECTS/LUXURY_LIPS/design/`; and the MATRIARCH Builder handoff to `MATRIARCH/handoffs/`.
- Kept the self-contained `SCATTERED_CAT_BOARD_DISTRIBUTION_STUDY_2026-10-13` bundle in `ARCHITECT` for now. The current Builder V2 handoff and review-build return-audit script refer to that exact location; moving it safely requires a coordinated follow-up after the active review work is complete.

## 2026-10-19 — Builder V1 and V2 capabilities integrated into Architect

- **TASK / APPROVED SCOPE:** Cam directly requested integration of Builder's Markdown files so the existing Architect possesses Builder's powers. Cam clarified Builder V1, then explicitly added Builder V2. Both versions are sources; Architect's identity, established design authority, and Cam's preservation rules remain.
- **FILES CHANGED:** Updated `ARCHITECT/ARCHITECT.md`, `ARCHITECT/MEMORY.md`, `ARCHITECT/INBOX.md`, this `ARCHITECT/OUTPUT.md`, `START_HERE.md`, and `CASTLE_STATUS.md`; added `ARCHITECT/TOOLS.md`. The active role now covers substantial implementation, integration, apps/games/websites/code, graphics/video/sound, verification, packaging and delivery without requiring a separate Builder handoff for Cam-authorised work.
- **VERIFICATION:** Reviewed role/startup/continuity/routing consistency and preservation of the design-only versus approved-build boundary. Before this appended entry, all pre-existing dated Architect output history matched the checkpoint. All 438 protected original Builder/recovery files matched their pre-edit SHA-256 hashes, and all three V1 Markdown snapshots matched their sources. The final document hashes, source-snapshot checks, local-link checks and retained-history result are recorded in `ARCHITECT/checkpoints/2026-10-19-builder-integration/verification.json`.
- **RECOVERY / DELIVERY:** Six pre-edit live documents, the three original Builder V1 Markdown snapshots, all eight retired Builder V2 source files, and the preservation manifests are in `ARCHITECT/checkpoints/2026-10-19-builder-integration/`. Start with `ARCHITECT/ARCHITECT.md` and `ARCHITECT/TOOLS.md`; the normal startup order also reads Architect memory and inbox.

## 2026-10-19 — Scattered Rat original merge movement restored

- Cam confirmed the shortcut-backed Scattered Rat 1.1.0 at `PROJECTS/SCATTERED_RAT/game-v01/release-1.0.0/Scattered Rat.exe` and authorised restoring original Rat merge motion and canon audio, plus removal of obsolete packaged builds retaining the immediate pre-edit checkpoint. Cam subsequently explicitly deferred audio changes pending additional Rat recordings.
- Updated only the current Rat package's `rat-visuals.js`, `assets-rat-v01/action_effects.js`, and current `BUILD-MANIFEST.json`. Original connected-path Rat movement now remains visible under Windows reduced motion; timing and all gameplay/maths/audio files are unchanged. No Brain or Cat edits.
- Six actual-package cases passed (ordinary merges at native/reduced/normal motion, Rat King, Toxic Spill, Sewer Drift). Exact fixture outcomes, once-only settlement and Space protection passed; normal movement matched 1,260 sampled previous-renderer frames. Full evidence and pending-audio details: `PROJECTS/SCATTERED_RAT/game-v01/evidence/rat-restore-20261019/REVIEW.md`.
- Preserved all 1,161 pre-edit package files in `game-v01/checkpoints/rat-restore-20261019/release-1.0.0`. Recycled thirteen obsolete Rat packages/archive, with exact pre-delete hashes and recovery locations in the evidence folder. Sources, canon assets, separate Rat Demo and historical records remain.
- Reopened the existing Rat shortcut for Cam. Merge work awaits Cam's play review; sound work remains pending, not completed. No next game or unrelated change is authorised by this result.

## 2026-10-19 — Cat-only cleanup completed

Cam selected Scattered Cat 1.0.11-review.3, authorised its desktop shortcut, and explicitly requested deletion of all other Cat files except the current build and one backup. Preserved `PROJECTS/SCATTERED_CAT/game-v01/builds/cat-top50-visual-review-v03/release` at its existing shortcut target and made the complete matching `PROJECTS/SCATTERED_CAT/BACKUP`. Both contain 234 files, verified byte-for-byte by SHA-256. The package contains the editable renderer and model code under `resources/app`; no separate old `src`, design, test, demo or review directories remain in Cat.

Recycled 178 obsolete targets containing 10,458 files / 16,021,113,569 bytes. Every target has a Recycle Bin recovery record; recovered relative filenames and sizes match the preflight inventory. Final Cat tree contains exactly 468 files: current package and backup. The desktop shortcut hash is unchanged. Protected Brain and Rat runtime inventories/hashes match; Pictures assets and other game trees were not edited. A separate actual-EXE test session loaded version 1.0.11-review.3 to ready with no reported renderer/audio/FX or request errors. No gameplay changes or RTP claim.

Audit/recovery records: `ARCHITECT/checkpoints/cat-cleanup-20261019/preflight.json`, `recovery.json`, `verification.json`, `launch-check.json`. Earlier Cat design/build links in historical records may now point to recycled material; do not recreate or treat those historical variants as the working baseline. Current Cat development uses the retained package, with `BACKUP` as its clean pre-edit recovery copy. Await Cam's next single requested edit.

## 2026-10-19 — Rat and Brain current-build cleanup and rollback baselines

Cam explicitly requested the same cleanup as Cat: keep the exact desktop-played builds and matching backups, remove older material, and use the retained updated builds for future work. Completed Rat first, then Brain.

- Rat: desktop target remains `PROJECTS/SCATTERED_RAT/game-v01/release-1.0.0/Scattered Rat.exe`, internal 1.1.0. Complete matching rollback is `PROJECTS/SCATTERED_RAT/BACKUP`, 1,161 files. Recycled 121 targets / 5,341 files / 2,371,556,843 bytes, including the obsolete Rat Demo shortcut.
- Brain: desktop target remains `PROJECTS/SCATTERED_BRAIN_SLOTS/game-v02/play/Scattered Brain Slots.exe`, internal 1.1.0. Complete matching rollback is `PROJECTS/SCATTERED_BRAIN_SLOTS/BACKUP`, 1,102 files. Recycled 72 targets / 21,924 files / 11,586,970,956 bytes, including the obsolete Brain Demo shortcut.
- Both current packages and backups retain exact pre-cleanup SHA-256 hashes, including the restored merge transitions. All other files inside each project tree were recycled; editable current game code/assets remain within each retained package's `resources/app`. Desktop playing shortcuts were not changed. Cat's full current/backup tree and the other game's current runtime hashes were protected and verified during each pass. Pictures assets were not modified.
- Both actual executables loaded into isolated QA sessions and reached ready with no reported renderer/media/request errors. Recycled targets have verified recovery records and matching relative filenames/file sizes. Evidence is under `ARCHITECT/checkpoints/rat-brain-cleanup-20261019/rat` and `/brain` (`preflight.json`, `recovery.json`, `verification.json`, `launch-check.json`). The Recycle Bin was not emptied.
- Future edits must target these exact desktop-played packages, not revive an old demo or guessed source directory. Keep each BACKUP protected as the known-working rollback; do not apply experimental changes to both copies. Replace a rollback baseline only deliberately after the new build is verified and accepted. Historical links to deleted source/design/test/build files now refer to recycled material, not current working files. No gameplay, payout, audio or further animation edits were made in this cleanup. Rat's separately pending audio replacement still awaits Cam's supplied recordings.

## Matching supplied app icons — 2026-10-20

At Cam's explicit request, updated the current desktop Scattered Brain Slots 1.1.0, Scattered Rat 1.1.0 and Scattered Cat 1.0.11-review.3 with their matching SCATTERED BRAIN.ico, SCATTERED RAT.ico and SCATTERED CAT.ico from Pictures/Artwork & Designs/Finished/APP_ICONS. Current paths remain those recorded after cleanup. Each executable now embeds all ten supplied icon frames; each native window uses the matching package-root ICO; existing desktop shortcut targets and icon paths are unchanged and resolve to the new artwork. Targeted Windows icon refresh requested.

Verification: all three actual EXEs launched in isolated QA profiles and reached ready without reported renderer/request/game errors. Only four package files changed per game: EXE icon resources, root ICO, main.cjs icon path, and current integrity manifest. Non-resource executable sections and all 46 non-icon resources per EXE were verified unchanged. Full before/after hashes confirm unchanged gameplay/assets/audio, original supplied ICOs, desktop shortcut bytes and complete rollback BACKUPs. No gameplay or sound changes. Rat audio remains pending Cam's supplied recordings. Shell desktop/taskbar appearance awaits Cam's visual review; existing open sessions may need reopening to display the new window icon.

Evidence and per-file rollback originals: ARCHITECT/checkpoints/game-icons-20261020/preflight.json and verification.json. Future edits continue in these same current packages; do not update their BACKUPs without approval.

## Scattered Cat Tower framing preview — 2026-10-21
Cam approved the first Tower-only size/framing preview. Updated the existing desktop Scattered Cat 1.0.11-review.3 package: Tower about 12% larger, cat 1.5x its former displayed size, cans about 9% larger, and camera headroom adjusted for the larger cat. Existing movement/reveal durations and all maths preserved. No new artwork, effects or audio; no Catwalk changes. Only cat-bonus.css, cat-presentation.js and BUILD-MANIFEST.json changed. Brain/Rat and the 234-file Cat BACKUP untouched. Eighteen candidate framing cases, six installed Tower cases and a Scratch regression passed; 233 manifest entries verified. Awaiting Cam's visual review. Do not proceed to effects/sound without approval. Evidence and per-file recovery: ARCHITECT/checkpoints/cat-tower-framing-20261021/REVIEW.md.

## Scattered Cat — Nexus Tower integration, merge reduction and Auto continuation — 2026-10-21
Cam approved Tower framing ("yes, its good"), supplied Nexus's completed package and explicitly directed integration. During this work Cam separately requested ordinary reel/merge payouts divided by five (mini-games and jackpots explicitly excluded) and Auto continuation after the player's chosen Gamble. All three changes are implemented in the existing desktop Scattered Cat 1.0.11-review.3 package. No alternate game/build was created; Brain/Rat were not edited.

Nexus's 12 sounds and 5 transparent effects are installed in Cat Tower with phase-based timing, can-swap cover, outcome-specific finishes and cancellation. Original framing, canonical artwork, movement durations and other features remain. Ordinary merge awards use one-fifth payouts with nearest-cent rounding once per complete merge; in-game rules updated. Auto pauses for choices, waits through Gamble resolution, then resumes after returning to reels; cancellation, large-win and session-limit stops remain.

PASS: eight Tower renderer cases, native Tower checks, mute/Scratch/Catwalk regressions; 128 payout combinations and 10,000 matched-round checks; ten Auto cases plus actual-EXE paid-spin -> Tower -> Gamble -> resumed-spin flow. Package integrity: 255 entries; 234 backup files and 53 Nexus files unchanged. Subjective sound/visual acceptance and new RTP estimation are not claimed. Current status: implemented/tested, awaiting Cam review; still PRE-RELEASE. Separate per-item recovery checkpoints retained. Full record: ARCHITECT/checkpoints/cat-auto-resume-20261021/REVIEW.md; actual-app screenshot FINAL-TOWER.png.

## Scattered Cat — full Nexus follow-through — 2026-10-21
Cam explicitly requested everything from the supplied Nexus Tower package. Completed a full coverage audit in the same Scattered Cat 1.0.11-review.3 package, then corrected contact-shadow tracking, Nexus-relative result accent placement, responsive effect positioning and phase-ready audio offset compensation. Prior game sound tails stop at Tower choice acceptance. All 12 Nexus audio masters, five sprite effects, glow/confirmation, reduced-motion and cancellation paths are connected. Only cat-tower-effects.js and BUILD-MANIFEST.json changed this pass; prior merge /5 and Auto/Gamble fixes, feature/jackpot maths, artwork and other games remain unchanged.

PASS: 16 renderer cases, four actual-EXE outcomes, mute/Scratch/Catwalk regressions, all 255 manifest entries, 12 sound/5 effect hashes, 53 unchanged Nexus files and 234 unchanged backup files. Initial test-observer errors are retained and explained; final runs pass. Frame scheduling varies with laptop load; no hard-real-time or subjective listening claim. PRE-RELEASE, awaiting Cam's visual/listening review. Evidence/recovery: ARCHITECT/checkpoints/cat-tower-nexus-complete-20261021/REVIEW.md.

## Scattered Cat — Tower teleport correction — 2026-10-22
Cam rejected the Tower teleporting. The reduced-motion branch was explicitly waiting and applying final positions; previous tests wrongly accepted that policy. Fixed the existing 1.0.11-review.3 package so Tower cat and camera retain their animated journey regardless of Windows reduced motion. Paw contacts and shadows track the visible landings; optional decorative reduced-motion treatment remains. No duration, maths, payout, Auto, artwork or other-game changes.

Six actual-EXE movement cases passed: all perches in both modes, 28–44 intermediate positions normally and 78–88 with reduced motion. Scratch/Catwalk pass both modes; 255 manifest entries, 234 backup files and 53 Nexus files verified. Await Cam's visual review. Evidence/recovery: ARCHITECT/checkpoints/cat-tower-visible-climb-20261022/REVIEW.md. Prior records describing omitted Tower movement under reduced motion are superseded by this correction.

## Scattered Cat — Nexus Catwalk integration — 2026-10-25

Cam explicitly approved integrating Nexus's accepted Catwalk package and continuing scoped housekeeping. Completed in the same desktop-linked Scattered Cat 1.0.11-review.3 package at PROJECTS/SCATTERED_CAT/game-v01/builds/cat-top50-visual-review-v03/release. The new Catwalk presentation uses the supplied target frame, travelling spotlight, large transparent Scattered Clocks +1/WILD +1, cat poses, persistent contribution marks, counter, result finishes and all fourteen audio cues on the accepted timeline. Reduced motion retains continuous scan/number movement. Pause/resume, sound toggle, silent audio fallback and preview cleanup are connected.

PASS: 160 count/rank/bet mappings; eleven actual-EXE presentation cases in both motion modes; real menu preview/replay/back; recorded paid-round settlement and next-spin banking exactly once; Scratch/Tower regressions; five viewport sizes; actual EXE/audio review recording. Model/RNG/paytable/original assets/EXE/launcher/other-feature hashes unchanged. Three existing runtime files changed (cat-app.js, index.html, and the Catwalk result save/restore hook in cat-previews.js), with a new isolated module/style and 34 byte-identical supplied asset files. Refreshed stale package documentation and full 291-entry manifest. No payout study, retuning, new variant, other-game change or publishing.

Housekeeping: full immediate pre-change release verified against 257 original hashes and retained as PROJECTS/SCATTERED_CAT/BACKUP; superseded older backup recycled. Temporary QA profile, raw recording frames and superseded smoke artifacts recycled after final evidence passed. Nexus's source ZIP preserved. Evidence: PROJECTS/SCATTERED_CAT/game-v01/evidence/catwalk-nexus-20261025; package VERIFICATION.md lists limits and test harness corrections. Current status: implemented and technically checked, awaiting Cam's visual/listening review; still pre-release. Stop before further game changes.


## Scattered Cat — RTP validation checkpoint — 2026-10-26

Cam approved the 92% mixed-bet maths plan (86/88/92/93.4% at $1/$2/$5/$10) and fair Gamble. Completed 100 million calibration spins and 100 million independently seeded validation spins. Candidate changes ordinary merge payments only. Calibration candidate: 92.0023838%; independent validation: 92.0509259% overall.

**INCONCLUSIVE — not installed.** The $1 validation 95% interval is 84.9940507–86.5694429%, narrowly crossing the 85% lower bound. The $2 measured return is 87.3154166%, interval 86.7560905–87.8747427%, which does not include its 88% target. The predeclared validation gate passed 21 of 23 checks. Cam's approved plan explicitly required stopping on inconclusive evidence; no seed replacement, validation-based retuning, additional large run or live payout update was performed.

The actual 1.0.11-review.3 desktop package is unchanged. Fresh baseline measured 41.9984396% overall under the existing /5 payouts; historical 107.35% is not its current RTP evidence. Model regression passed; actual-app tests were prepared but not run because installation was gated. Brain, Rat and the existing Cat BACKUP remain byte-identical. See PROJECTS/SCATTERED_CAT/game-v01/evidence/cat-rtp-20261026/REPORT.md, VALIDATION-GATE.json and INTEGRITY.json. A full 293-file pre-change package is retained and hash-verified as checkpoint-before.zip in that evidence folder. Await Cam's review of the inconclusive result before further maths work.

## Scattered Cat — revised RTP validation — 2026-10-31

Cam approved revised targets of 87% / 90% / 91% / 92% for $1 / $2 / $5 / $10, superseding the earlier targets. The equal-spin, stake-weighted target is 91.222222%. Target remains the current desktop-linked Scattered Cat 1.0.11-review.3. Only ordinary merge payouts were eligible to change.

Completed an exact census of all 4,294,967,296 input seeds: 75,215 Major and 2,454 Grand seeds, with a combined expected contribution of 1.866224920 percentage points. All positive seeds and 100,001 spread checks match the full game resolver. Reused the preserved original 100-million-spin calibration, froze a new payout table, then completed 100 million fresh independent validation spins (25 million per bet) in 22.770233 minutes, one worker. No seed replacement or validation-based retuning.

**INCONCLUSIVE — candidate NOT INSTALLED.** Adjusted no-Gamble RTP estimates, including the exact opening-jackpot expectation: $1 86.984958%, $2 89.933611%, $5 90.994633%, $10 92.034104%; mixed 91.231466%. Raw mixed return was 91.442963%. All adjusted 95% intervals satisfy above-85%, below-95%. The strict gate passed 28 of 29 checks: the $2 interval (89.870547–89.996676%) extends below its required 89.90% lower boundary by 0.029453 percentage point. The approved plan requires stopping here. Do not call this a completed payout update or silently relax the gate.

Pure maths regression passed, including 128 merge combinations, 10,000 paired rounds, feature settlements, jackpot precedence and odd-cent fair Gamble. Actual-EXE tests were prepared but NOT RUN because installation was gated. Final full hashes confirm all 293 live Cat files, 257 Cat backup files, 1,102 Brain files and 1,161 Rat files unchanged. The verified complete pre-change checkpoint from 20261026 was reused rather than duplicated. Both studies and all outcomes remain retained.

Evidence: PROJECTS/SCATTERED_CAT/game-v01/evidence/cat-rtp-20261031/REPORT.md, VALIDATION-GATE.json, MATHS-VERIFICATION.json, INTEGRITY.json, census/ and validation/. Current desktop payouts are still the earlier one-fifth ordinary-merge version; the 92% candidate is separate. Await Cam's review of the remaining $2 precision decision before another run, installation or payout change. No other game, artwork, sound, animation, RNG, feature probability, jackpot or session rule was changed.

## Scattered Cat — approved RTP candidate installed — 2026-10-31

Cam replied "perfect - yes!" to the explicit proposal to accept the $2 estimate and its uncertainty, install the frozen candidate, and complete actual-game checks. INSTALL-APPROVAL.json records this decision, its context and hashes of the accepted evidence. This supersedes the installation stop in the preceding entry; the original 28/29 INCONCLUSIVE statistical result remains preserved and has not been relabelled PASS.

**IMPLEMENTED / TECHNICALLY CHECKED — awaiting Cam's play review.** Installed the unchanged cat-rtp-20261031 ordinary-merge table in the existing desktop Scattered Cat 1.0.11-review.3. Targets remain 87/90/91/92% at $1/$2/$5/$10. Independent estimates are 86.984958/89.933611/90.994633/92.034104%; equal-spin, stake-weighted estimate 91.231466%. The accepted $2 interval is 89.870547–89.996676%. No retuning, additional simulation, new variant or change to feature/jackpot odds or amounts.

Four runtime files changed: cat-paytable.js, cat-review-config.js, and the displayed paytable additions in cat-app.js/index.html. README.md, BUILD.md, VERIFICATION.md and BUILD-MANIFEST.json were updated. All other Cat package files, audiovisual assets/modules, controls, RNG, settlement, Gamble and session rules are preserved. No other game was edited.

PASS: nineteen actual-EXE cases in an isolated profile, covering all bets and displayed/credited awards, duplicate spin/choice prevention, paid features, free-preview wallet restoration, odd-cent Half/All Gamble, Auto waiting then resuming, the complete earned Grand across the session-stop boundary, and narrow-screen table fit. Normal and reduced-motion paths were exercised. No renderer errors. Earlier model tests remain PASS.

PASS: complete 293-file package audit; original 291-file manifest coverage preserved (excludes manifest itself and mutable debug.log); 257 Cat backup, 1,102 Brain and 1,161 Rat files remain identical to preflight. The complete 293-file immediate pre-maths checkpoint was reverified and reused at game-v01/evidence/cat-rtp-20261026/checkpoint-before.zip. The temporary QA profile was recycled; source evidence, screenshots, all statistical results and recovery material remain. No obsolete user builds were deleted during this change.

Current evidence: PROJECTS/SCATTERED_CAT/game-v01/evidence/cat-rtp-20261031/INSTALLATION.md, INSTALL-APPROVAL.json, APPLIED.json, NATIVE-VERIFICATION.json, INSTALLATION-INTEGRITY.json and HOUSEKEEPING.json. REPORT.md and INTEGRITY.json retain the earlier pre-acceptance state for audit history. Desktop/MY APPS/Scattered Cat.lnk remains the launcher. Stop for Cam's review; this is still a pre-release game, not certified RTP or a guaranteed player return.

## Scattered Cat — current desktop build and one recent backup — 2026-10-31

Cam explicitly requested confirming the desktop replacement and deleting obsolete Cat files/copies/builds while keeping only the immediately previous approved playable build as a reliable backup. The existing Desktop/MY APPS/Scattered Cat.lnk still resolves to the current 1.0.11-review.3 release with maths revision cat-rtp-20261031 (87/90/91/92% targets). No runtime changes were made during housekeeping.

**COMPLETE / PASS.** PROJECTS/SCATTERED_CAT/BACKUP now contains the exact 293-file state immediately before the RTP update, including the latest Tower and Nexus Catwalk. This replaces the stale 257-file pre-Catwalk backup. Every backup file matches the verified checkpoint; the actual backup EXE starts successfully with both features loaded and no game errors. The former checkpoint ZIP was recycled after successful extraction, full verification, promotion and startup checks.

Recycled 27 obsolete Cat-only targets (967 files, 1,524,662,063 bytes), including the stale backup, duplicate ZIP, redundant per-file recovery copies, older source candidates, Cat icon-patching executables, isolated QA caches and raw recording frames. Exactly two Cat executables remain in its project: the current game and the single full BACKUP. Historical maths runs/model fixtures, reports and completed screenshots/videos remain as evidence rather than playable backups. Canonical artwork/audio and Brain/Rat were not changed. The Windows Recycle Bin was not emptied.

Current release README/BUILD/VERIFICATION/manifest and the RTP installation record now reference the sole recent BACKUP. All current runtime hashes are unchanged; 291 manifest entries verify. All 1,102 Brain and 1,161 Rat current-build files still match preflight. The first backup startup harness attempt had an incorrect test path before launch; the correction and passing attempt are retained.

Authoritative cleanup/recovery record: PROJECTS/SCATTERED_CAT/game-v01/evidence/cat-housekeeping-20261031/REPORT.md, VERIFICATION.json, DESKTOP-CHECK.json, BACKUP-PROMOTED.json and RECYCLED.json. Prior checkpoint ZIP locations and 257-file backup references in historical records are superseded. Before a further authorised Cat edit, keep one complete verified backup of the immediately preceding Cam-approved playable build; do not retain a stale backup across multiple updates or create extra playable variants without Cam's request.

## Thunder Cut — presentation candidate — 2026-10-31

Cam requested relocating the lower information panels behind a header button, hiding fullscreen scrollbars, using #351049 windowed scrollbars, correcting balance overflow/yellow paylines, and repairing frozen/jittering reels that prematurely reveal their result. Target is the verified desktop Thunder Cut 1.1.2 baseline, a419f9d015697070394499c0a0960dfdad3999fd, in PROJECTS/THUNDERCUT/source. Cat, Brain and Rat are outside this task.

**IMPLEMENTED / TECHNICALLY CHECKED — awaiting Cam's review.** Candidate 1.1.3-review.1 is on local branch fix/final-presentation-20261031. Game info contains the existing three panels and footer with a pinned exit. All 20 paylines follow actual cell centres and draw continuously. The reels use seamless duplicated strips, preserve 35 decorative RNG draws and the original stopping schedule, hide the underlying outcome until landing, and keep essential motion active under reduced motion. Moving artwork uses the existing per-symbol sizing rules. No gameplay, payout, probability, asset or audio changes.

PASS: typecheck; 18 existing tests; 121 protected declarations and 36 non-presentation action functions unchanged; native information/control/three-window-size/fullscreen and normal/reduced-motion spin checks; all 20 payline fixtures; final packaged renderer and actual packaged EXE smoke; all 209 installer payload files match; 132 renderer files match final source. Occasional main-thread frame gaps remain, so no guaranteed 60 fps claim. Installer is unsigned; install/upgrade/uninstall and another-PC tests are outstanding.

Open PROJECTS/THUNDERCUT/source/release/presentation-review-20261031/Play ThunderCut Review.cmd for isolated review saves. Thunder-Cut-Setup-1.1.3-review.1-x64.exe is in the same directory, not installed. Current installed game and sole backup/current-2026-10-24 each retain all 208 original files; desktop portable EXE/ASAR/renderer also match the old game. No shortcuts or personal saves were changed. No old user builds were deleted; this task reused one candidate output folder.

Evidence: PROJECTS/THUNDERCUT/verification-2026-10-31/REVIEW.md and final-integrity.json; source/PRESENTATION_REVIEW.md; detailed QA records in source/.build/presentation-qa. GitHub publishing is BLOCKED by current access: configured remote returns Repository not found; connected discovery has no accessible match. No push, visibility change or release occurred. Stop for Cam's review before desktop replacement or declaring final canon; restore repository access before GitHub publication.

## ThunderCut 1.1.3 — final local installer — 2026-10-31

Cam approved 1.1.3-review.1 and explicitly requested full motion only, final credits, the intended ICO and a finished Windows installer. **COMPLETE: local Windows x64 package 1.1.3.** Installer: PROJECTS/THUNDERCUT/source/release/ThunderCut-1.1.3/Thunder-Cut-Setup-1.1.3-x64.exe. Canon ICO matches C:/Users/cam2t/Pictures/POKIES/THUNDERCUT/ThunderCut_App.ico, including all ten native frames embedded identically in both EXE and installer. Cam's exact supplied credit line is visible in Game info. No reduced-motion preference branch or user option remains; Windows motion preferences produce the same full animations. This supersedes the previous awaiting-review status for the approved presentation design.

PASS: typecheck, all 18 existing tests, 121 protected declarations, 36 non-presentation actions, final packaged renderer under both motion preferences, exact diagnostic debit/settlement, actual packaged EXE smoke, canonical native icon checks and full installer/renderer integrity. No maths, RNG, payout, feature, artwork, sound or personal-save changes. Other games untouched. Evidence: PROJECTS/THUNDERCUT/verification-1.1.3-final-20261031/RELEASE.md. Source branch: release/full-motion-1.1.3.

Installer is unsigned. A fresh-PC install/upgrade/uninstall was not run; current desktop installations and shortcuts were not replaced. Existing installed game, original checkpoint and the immediately approved review package are retained. GitHub upload did not occur; the preceding repository-access blocker has not been resolved. The requested local installer is complete; no further game design changes are authorized by this completion.


## 11 November 2026 — agent availability correction

**Agent status correction — 11 November 2026:** Cam has deleted Allie; she is no longer an available The Castle agent. References below are historical attribution, retained source text or asset names, not current routing or authority. Do not contact, delegate to, depend on, wait for approval from, or restore Allie. No role or approval transfers automatically. Existing work, provenance and asset protections remain in force.

## psycho-launcher audit fixes - phases 1-4 - 2026-11-29

**TASK.** Cam authorised the read-only audit findings on PROJECTS/psycho-launcher to be implemented through phase four. Audit itself was read-only; this entry records the build.

**APPROVED SCOPE.** Cam's instruction: "go ahead and dont stop untill phase four is finished". Settled decisions carried in: ANTIGRAVITY stays the tab/platform name while the kit path is ANTCUT; AUTO-PSYCHO scripts stay in Documents\BACKUPS\opencode-app; no move of the kit or scripts; canon and archive remain read-only.

**ACTIONS TAKEN.** Recovery checkpoint tagged pre-audit-fixes-2026-11-29 at 4bcdd41 (working tree was clean; the four "uncommitted" files named in the brief were already committed as 4bcdd41, one commit above 88bb88c). Fixed IPC argument casing, the stale SDK path, the wrong preview directory, canon/archive write containment, exit-time process cleanup, cross-SDK env bleed, concurrent preview/run, and the log buffer.

**FILES OR SYSTEMS CHANGED.** src-tauri/src/lib.rs; src/main.ts; src/styles.css; src-tauri/tauri.conf.json; src-tauri/capabilities/default.json; src-tauri/Cargo.toml (+Cargo.lock); README.md. No other project or The Castle files touched.

**TESTS / VERIFICATION.** PASS: cargo check clean; cargo test 6/6 (including the live-kit test that proves the ANTCUT path, 14 fragments and reference index resolve); npm run build (tsc + vite) clean; cargo build --release succeeded; ANTCUT dry-run of the exact argv the Rust now emits, exit 0, typed model targets shown as gemini-4-hydrogen [text] and gemini-3.1-flash-lite-image [image], no API call. Not run: the GUI window, so CSP and assetProtocol scope are unexercised at runtime.

**UNRESOLVED ISSUES.** Deployed exe at C:/Users/cam2t/Pictures/AUTO-PSYCHO/psycho-launcher.exe is still the 26 Nov build (4616704 bytes) and was deliberately not overwritten; the new release exe is 4489216 bytes at src-tauri/target/release. Changes are uncommitted. Left as accepted-by-Cam: duplicate identical copies of creative-studio.mjs and auto-director.mjs (BACKUPS and SOURCE), app_dir defaulting to the BACKUPS folder, panic = abort, the 60-image listing cap, and the unused @tauri-apps/plugin-opener npm package (Rust plugin, capability and init removed).

**RESULT.** Completed with one specified verification gap (no GUI runtime check of CSP/asset scope). Technical completion only; Cam's acceptance and any deployment remain separate decisions.

**Addendum - 2026-11-29.** Cam authorised both follow-ups. Committed as e403785 in PROJECTS/psycho-launcher (8 files; working tree clean). Deployed exe replaced: C:/Users/cam2t/Pictures/AUTO-PSYCHO/psycho-launcher.exe is now the 29 Nov build, 4489216 bytes, SHA256 5D4615EF...1FAC1D, verified identical to src-tauri/target/release and boot-tested in place (launched, alive after 8s, closed cleanly, no stray processes). The build artifact was copied, not moved, so target/release still holds it. Cam accepted the remaining list as-is. Not pushed to origin.

**Correction - 2026-11-29.** The first deployment was wrong and the entry above overstated it. `cargo build --release` alone does not enable the `custom-protocol` feature, so `tauri-build` emitted `cfg(dev)` and the binary loaded `build.devUrl` (http://localhost:1420) instead of the bundled frontend. Cam saw "localhost refused to connect". The audit fixes in e403785 were unaffected; only the build method was wrong. Rebuilt with `npm run tauri -- build --no-bundle`, which enables the feature. Deployed copy is now 4491776 bytes, LastWrite 29 Nov 08:13, SHA256 FA0DAA22448DB7E8FCB5D0399520792AE7D8436141456B7AA45EE69EAE84F527, hash-identical to target/release. Verified production mode by listening on 127.0.0.1:1420 during launch: no connection attempt, app alive, closed cleanly, no stray processes. Treat `cargo build --release` as insufficient for this project; use the Tauri CLI.
