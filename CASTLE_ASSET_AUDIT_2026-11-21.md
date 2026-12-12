# The Castle asset audit and current-state record

**Recorded:** 21 November 2026 · **Revised:** 22 November 2026 · **By:** Matriarch, The Castle governance lead · **Status:** read-only record, not approval, not canon

Cam asked for an asset audit of the "pre approved The Castle folder" and for its current state to be recorded in `AGENTS.md`, `PROJECTS/README.md` and the Builder's Guide. No folder by that name exists; Cam chose the **whole The Castle workspace** as the scope and asked that the record express the The Castle agents and their Markdown files. This file is the dedicated record those three documents point to.

The audit itself was read-only: nothing was moved, renamed, deleted, approved or published to produce the findings. Later on 22 November Cam authorised two separate cleanup actions, recorded in section 11: deletion of nine unreferenced sampled files and creation of a portable `C:/Users/cam2t/.The Castle/` folder for agent and skill sources. No API calls were made and no CLI/desktop tests were run.

---

## 1. Scope and method

- **Root audited:** `C:/Users/cam2t/Documents/The Castle`
- **Method:** bounded, read-only inventory. A PowerShell stack walk counted directories and files, excluding `.git`, `.deps`, `__pycache__`, `node_modules`, `.venv`, `venv`, `.idea` and `.vs` so bundled tool dependencies would not swamp the result.
- **Counts:** 8,171 directories walked; 68,534 files seen.
- **Artefact location:** the inventory scripts and output were written to `C:/Users/cam2t/AppData/Local/Temp/opencode/`. Cam flagged on 22 November that this is an OpenCode folder, not a portable The Castle location. The inventory artefacts themselves remain there; the portable folder created later holds agent and skill sources, not these audit outputs (see section 11).

## 2. Current shape of the workspace

Root: 31 entries — agent folders, `PROJECTS`, `TO_SORT`, `TOOLS`, root instruction files, `opencode.jsonc`, `START_HERE.md` and the historical `START_HERE.before-provider-neutral-20261117.md`.

| Area | Files | Bytes |
| --- | ---: | ---: |
| `.agents` | 11 | 72,003 |
| `.codemem` | 1 | 8,444 |
| `ARCHITECT` | 408 | 1,064,489,442 |
| `AUTHOR` | 5 | 22,303 |
| `BEZALEL` | 13 | 74,344 |
| `BUTLER` | 5 | 30,273 |
| `EXECUTIONER` | 5,261 | 357,085,962 |
| `LIBRARIAN` | 6 | 15,841 |
| `MATRIARCH` | 11 | 716,564 |
| `MULCIBER` | 17 | 36,275 |
| `NEXUS` | 223 | 460,222,824 |
| `PROJECTS` | 24,536 | 18,349,420,200 |
| `TO_SORT` | 37,814 | 10,630,956,669 |
| `TOOLS` | 202 | 489,561,314 |
| `TUTOR` | 6 | 17,900 |

`PROJECTS/EDGE_STUDIO` is present but **empty**; the older note about an Edge Studio ZIP there is not true of the current tree. Nothing was restored.

## 3. The The Castle agents, expressed through their live Markdown files

Role readings come from the first lines of the live files. They describe documented roles, not observed behaviour, and grant no task permission. `INBOX.md` is current state for its own agent; `OUTPUT.md` and `MEMORY.md` are history or summaries.

| Agent | Role in the current roster | Live Markdown files |
| --- | --- | --- |
| **The Castle** | Lead agent above the specialists; home and core files at the workspace root. Cam remains final authority. | Root `AGENTS.md`, `The Castle.md`, `CASTLE_IDENTITY.md`, `CASTLE_ROLE.md`, `CASTLE_STRUCTURE.md`, `CASTLE_MEMORY.md`, `CASTLE_CAPABILITIES.md`, `CASTLE_STATUS.md`, `START_HERE.md` |
| **Matriarch** | Cam's partner and The Castle governance lead for shared folder architecture and agent lifecycle; maintains agents' Markdown and OpenCode profiles. | `MATRIARCH.md`, `ROLE.md`, `STRUCTURE.md`, `MEMORY.md`, `INBOX.md`, `OUTPUT.md` |
| **Architect** | Cam's primary substantial-design, game-design, prototype, systems-planning and practical implementation agent; absorbed Builder V1/V2 capabilities. "ARCHITECT IS THE PLAN". | `ARCHITECT.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `README.md`, `TOOLS.md` |
| **Author** | Cam's prompt-writing specialist; turns intent into copy-paste-ready instructions. | `AUTHOR.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `TEMPLATES.md` |
| **Bezalel** | Cam's standalone build agent; turns assigned builds into working, checked, maintainable deliverables; Builder's Guide startup reading applies. | `BRAIN.md`, `CONSTRUCTION.md`, `ENVIRONMENT.md`, `EXPERTS.md`, `INBOX.md`, `INVENTION.md`, `MEMORY.md`, `OUTPUT.md`, `PROCEDURES.md`, `PURPOSE.md`, `ROLE.md`, `STRUCTURE.md` |
| **Butler** | The Castle organisation and workspace-maintenance specialist; preservation over cosmetic neatness. | `BUTLER.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `PROCEDURES.md` |
| **Executioner** | Tests, reproduces, reviews and verifies assigned work, repairing causes when assigned; OPERATIONAL V1 accepted 7 October 2026. | `EXECUTIONER.md`, `BRAIN.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `PROCEDURES.md`, `README.md`, `TOOLS.md` |
| **Librarian** | Specialist for knowledge discovery, source finding, cataloguing and retrieval; read-only unless authorised. | `LIBRARIAN.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `PROCEDURES.md` |
| **Mulciber** | OPERATIONAL accepted 7 November 2026; plans, builds and codes focused software; Architect remains for broader system design. | `MULCIBER.md`, `AGENTS.md`, `Copilot.md`, `INBOX.md`, `Induction.md`, `MEMORY.md`, `OUTPUT.md`, `README.md`, `RECENT_WORK.md`, `ROLE.md` |
| **Nexus** | Cam's female creative agent; visual, audio, video and 3D work within a brief; six active files. | `NEXUS.md`, `PERSONALITY.md`, `PROCEDURES.md`, `REFERENCES.md`, `MEMORY.md`, `ENVIRONMENT.md` |
| **Tutor** | The Castle agent-training, skills-development and evaluation specialist; trains existing agents rather than doing their work. | `TUTOR.md`, `INBOX.md`, `MEMORY.md`, `OUTPUT.md`, `PROCEDURES.md`, `TRAINING_TEMPLATE.md` |

Markdown by area: root 11, ARCHITECT 30, AUTHOR 5, BEZALEL 12, BUTLER 5, EXECUTIONER 25, LIBRARIAN 5, MATRIARCH 7, MULCIBER 17, NEXUS 26, PROJECTS 211, TO_SORT 123, TOOLS 5, TUTOR 6.

## 4. Asset inventory (pruned scope)

| Extension | Files | Bytes |
| --- | ---: | ---: |
| `.gif` | 4 | 922,454 |
| `.ico` | 130 | 25,095,735 |
| `.jpg` | 23 | 354,250 |
| `.mp3` | 1 | 447,020 |
| `.mp4` | 24 | 209,503,723 |
| `.ogg` | 516 | 277,089,807 |
| `.png` | 6,178 | 3,430,875,643 |
| `.svg` | 162 | 1,799,505 |
| `.ttf` | 2 | 35,961,784 |
| `.wav` | 6,927 | 2,329,642,628 |
| `.webm` | 9 | 31,192,430 |
| `.webp` | 8,885 | 225,701,636 |

**Total: 22,861 asset files.** By area: ARCHITECT 70, EXECUTIONER 410, NEXUS 144, PROJECTS 13,727, TO_SORT 8,503, TOOLS 7. These are mostly retained game releases, backups and browser-profile material. A full pixel-level audit is not feasible or bounded on this machine.

## 5. Metadata pass

A deterministic metadata pass was run on a 16-file local sample on 21 November. Cam instructed on 22 November that most of the per-file detail be removed, so it is not reproduced here. No visual inspection was part of that pass and no canon reference was supplied.

## 6. Report order required by the creative-asset-audit skill

**Confirmed problems:**

- The first draft of this record kept per-file sample detail and a retired-agent file reference that were not useful here. Both were removed on 22 November.
- No "pre approved" folder exists; scope was resolved by Cam to the whole workspace.
- `PROJECTS/README.md` documents nine folders while `PROJECTS` now contains ten, with `EDGE_STUDIO` empty. Recorded as a discrepancy, not silently rewritten.
- The 21 November audit artefacts went into an OpenCode temp folder rather than a portable The Castle location. That remains true; the portable folder created on 22 November is for agent and skill sources only.

**Subjective observations:** none that can be supported. Style, taste and canon fit cannot be judged from metadata alone, and no canon reference was supplied.

**Passed checks:** top-level directory and file counts; agent Markdown inventory; asset counts by type and area; re-test of all 16 sampled paths before deletion; valid `content.json`; successful `python build.py` rebuild of `BUILDER_GUIDE.md` and `index.html`; pointers added in all three requested documents; pre-existing uncommitted Git work preserved; nine approved deletions completed and verified; both config junctions verified.

**Untested:** visual inspection of image and GIF content; comparison against a canon reference; CLI/desktop tests; the Gemini SDK kit proposal; and the GitHub reference supplied on 22 November, which returned 404 from this session. No claim of visual or creative approval is made.

## 7. Git state at the time of the audit

Pre-existing uncommitted work was present and has been preserved. Modified files included `AGENTS.md`, most agent identity/inbox/output/memory files across ARCHITECT, AUTHOR, BEZALEL, BUTLER, EXECUTIONER, LIBRARIAN, MATRIARCH, MULCIBER and NEXUS, root `The Castle*.md` files, `START_HERE.md` and `PROJECTS/WORKING_WITH_CAM/README.md`. `test_rembg_options.py` was deleted. Untracked: `NEXUS/CHARACTER_ASSETS.lnk` and `opencode.jsonc`. `BUILDER_GUIDE.md` itself was clean at the start of the audit.

This record, the Markdown note additions, the sourced Builder's Guide note, the nine authorised file deletions, the portable-config move, the 26 November rename and subsequent deletion of the seven kept PNGs are the changes made for this task. Pre-existing uncommitted work was not touched.

## 8. Where this state is recorded

- `C:/Users/cam2t/Documents/The Castle/AGENTS.md` — current-state note pointing here.
- `C:/Users/cam2t/Documents/The Castle/PROJECTS/README.md` — current-state note pointing here.
- `C:/Users/cam2t/Documents/The Castle/PROJECTS/WORKING_WITH_CAM/BUILDER_GUIDE.md` — current-state note in "04 / How We Build", generated from `src/content.json` with this file as a source. Edition 01 / 13 November 2026 approval is unchanged.

## 9. Reference supplied by Cam

`https://github.com/cammaxwel-droid/The-Castle` — supplied on 22 November. It returned 404 from this session, so it has not been used as a source of truth. Cam approved adding it as a stated reference, and it now appears in `AGENTS.md`, `PROJECTS/README.md` and the Builder's Guide source list. If Cam supplies a reachable address, those notes should be corrected.

## 10. Boundaries

This is a record of observed state, not a new standard, approval or assignment. Cam gave two specific approvals on 22 November and no blanket permission: nine named unreferenced files were deleted, and agent/skill sources were moved to `~/.The Castle`. It does not authorise reorganising `TO_SORT`, changing the nine-project table, deleting further asset files, contacting other agents, running CLI/desktop tests, setting up a Gemini SDK kit or treating any sampled asset as canon. Those remain proposals or separate tasks requiring Cam's decision.

## 11. Authorised cleanup on 22 November 2026

**Nine unreferenced files deleted.** Cam first approved deleting the 16 sampled files, but a dependency check found seven were live references in the approved Builder's Guide and verification harness, so Cam was asked to narrow the scope and chose "Delete 9 unreferenced". A final filename search found no workspace text references to these nine. They were sent to the Windows Recycle Bin, so the deletion is recoverable:

- `EXECUTIONER/RUNS/2026-10-26_feminie-v04-zip-shortcut-qa/exports/qa-default30-gif10.gif`
- the same path with `qa-default30-gif12.gif`, `qa-default30-gif15.gif` and `qa-video.gif`
- `TOOLS/GARMENT_ISOLATER/GARMENT-ISOLATER-MANUAL-TOOLS-1.1.1/GARMENT-ISOLATER-MANUAL-TOOLS/Examples/White Trousers/review_on_dark.png`
- the same `White Trousers` example's `Cutouts/white_trousers.png`, `Masks/white_trousers.png` and `Sources/white_trousers.png`
- `TOOLS/stability-images/work/men_beach_v02_mask.png`

**Seven files initially kept, then removed on 26 November:** the two `WORKING_WITH_CAM/assets` PNGs and five `WORKING_WITH_CAM/verification` PNGs were retained on 22 November because they were live references. Cam later authorised deleting all seven, so the guide generator and verification files were adapted first and the images were then recycled. The historical checkpoint was not edited.

**Portable config folder created.** `C:/Users/cam2t/.The Castle/` now holds `.agents/` and `skills/`, moved from `~/.config/opencode/`. Junctions at the old paths keep OpenCode and existing helper paths working; `~/.The Castle/README.md` explains the layout. This changes location only, not roles, skills, approvals or project truth. The audit's own temp artefacts were not moved.

**Seven retained PNGs renamed, then deleted on 26 November 2026.** Cam said "parse 5 - then rename all the pngs however ya want bro!!" and, when asked to disambiguate, replied "idk". Matriarch parsed section 5 of this record and renamed the seven kept sample PNGs with functional prefixes (`guide-ref-*` and `verify-*`), updating all live references and rebuilding the guide. Cam then said "yea delete the image then continue on the audit to the parent folders like i asked" and, when asked which images, answered "all them". All seven were sent to the Windows Recycle Bin, so the deletion is recoverable. The guide generator now renders the two example captions without local images; `build.py`, `check_content.py`, `content.json`, `content-checks.json`, `REPORT.md` and `browser-checks.cjs` were updated so no live file points at a removed PNG. The original source images outside the guide package remain at their recorded paths. The `2026-11-13-guide-adoption` checkpoint was deliberately left untouched as a historical snapshot; its old filenames and screenshot links remain as they were.

## 12. Parent-folder inventory — 26 November 2026

Cam asked to continue the audit "to the parent folders". When offered scopes he chose **Folders above The Castle**. This is a bounded, read-only inventory; it is not an approval to organise or delete anything outside the workspace.

**Method:** pruned recursive walks (excluding `.git`, `.deps`, `__pycache__`, `node_modules`, `.venv`, `venv`, `.idea`, `.vs`, Recycle Bin markers and reparse points). No temp report files were created; results were read directly.

**Immediate parent — `C:/Users/cam2t/Documents`:** 20,140 directories walked, 87,710 files, 51,807,907,994 bytes. Top level by bytes:

| Area | Files | Bytes |
| --- | --- | --- |
| The Castle | 35,712 | 25,586,873,277 |
| SOURCE | 30,682 | 21,193,412,528 |
| QWEN | 591 | 2,229,928,328 |
| The-Trap | 20,475 | 2,060,691,583 |
| BACKUPS | 126 | 735,479,170 |
| APP & SITES | 6 | 633,710 |
| AGENT SKILLS | 52 | 357,651 |
| ALICE (CoPilot CLI) | 9 | 245,960 |
| Toolkit-Reports | 13 | 88,939 |
| Cam's Cozy Corner | 18 | 87,989 |
| Other root items | 25 | 5,899 |

**Profile root — `C:/Users/cam2t` (top-level entries only, not deep AppData):** many tool/config directories (`.agents`, `.claude`, `.codex`, `.config`, `.gemini`, `.github`, `.The Castle`, `.opencode`, `.qwen`, and others) plus Windows profile files. Known user folders were counted separately with the same pruning:

| Folder | Directories | Files | Bytes |
| --- | --- | --- | --- |
| Desktop | 17 | 125 | 1,805,707 |
| Downloads | 31 | 283 | 1,732,865,286 |
| Pictures | 1,198 | 15,939 | 10,079,403,079 |
| Music | 3 | 22 | 17,287,228 |
| Videos | 81 | 235 | 2,011,646,143 |
| OneDrive | 2 | 2 | 340 |
| `.The Castle` | 13 | 75 | 2,293,439 |

**Observations (not actions):** The Castle and SOURCE account for almost all of Documents by size. Pictures is the largest of the counted user folders. Three zero-byte files with odd names (`t`, `-d`, `-i`) sit at the profile root; they are marked **NEEDS REVIEW** and were not touched. No duplicate or canon judgement was made.

**Verification note:** `verification/check_content.py` was adapted so it no longer expects the two removed guide images, and the stale Agent Puller ZIP path was pointed at the existing copy in `AGENT SKILLS`. The script still stops at a pre-existing baseline mismatch: the ZIP's `SKILL.md` SHA-256 differs from the recorded adoption hash. That hash was not changed. CLI/desktop tests were not run.

**Boundaries:** no files above The Castle were moved, renamed or deleted; no AppData deep scan; no API calls; no canon approval. This section records observed state only.
