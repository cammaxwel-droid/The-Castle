# INBOX

## Purpose

This file holds Bezalel’s current assignment and the context needed to continue it. Work may come directly from Cam or from an assignment another agent originates and sends as a push request or handoff. It does not have to be a request relayed from Cam.

Bezalel keeps this file current as the work progresses. Cam does not need to edit it.

## Current assignment

- 2026-11-18: Cam requested an in-place update of `C:\Users\cam2t\Desktop\Lost_Mind`. Lost Mind Studio 6 is runnable from `Launch Lost_Mind.bat`. The build and verification are complete: 107 automated checks passed, plus a launch from a clean copy. No rebuild or retest is pending.
- Next: Cam's decision on recycling the nine exact folders and moving `tests with user` intact beside the verified rollback ZIP. None has been moved or recycled. [Run report, recovery path and exact targets](../EXECUTIONER/RUNS/2026-11-18_lost-mind-studio6/REPORT.md).

## Preserved previous assignment record — Perchance CLI

- 2026-11-17: Cam asked (via @agent-puller Bezalel) to build a CLI that lets this session attach to perchance.org's free image generator, decide its own prompts, and edit/refine them. Builder's Guide Edition 01 applied. Delivered as a self-contained, stdlib-only tool at `C:\Users\cam2t\Documents\QWEN\03_IMAGE_GENERATION\perchance-cli\`; the in-progress Qwen SDK files and all other QWEN work were left untouched.
- Built: `perchance_cli.py` (suggest / themes / attach / generate / refine / rate / history), `prompts.py` (themed realism prompt library and edit helpers), `README.md`, `tests/test_perchance_cli.py`. 15 offline checks passed. No install, no key storage, no browser automation.
- Integration finding: with a browser User-Agent the generator page and ad-code endpoint return HTTP 200 and a valid 64-hex ad code; `verifyUser` still returns `token_required`, so a live browser-minted `userKey` is the attachment point. No live image was generated; no retry or method switch after that block.
- Next: Cam's review. Live generation needs a fresh `userKey` from an open Perchance session (`PERCHANCE_USER_KEY`) and a permitted network path. Do not claim acceptance or availability.

## Preserved previous assignment record — MedKit

- 2026-11-17: MedKit handoff received from the stopped Architect chat. Bezalel is the sole editing owner. Builder's Guide Edition 01 applied. First focused repair delivered for Cam's review at `C:\Users\cam2t\Documents\Codex\2026-11-13\x20-plan-with-agent-puller-architect\outputs\MedKit-0.3.4-review`; original 0.3.3 and PATH.md preserved.
- Fixed console colour detection/plain fallback, blank and invalid menu state, stale short-confirmation repeats and power-choice prompting. 42 focused checks passed. Actual outer CMD launcher/native-buffer checks passed in colour and plain modes using only py --version and cancelled repairs.
- Read candidate VERIFICATION.md for evidence and exact limits. Graphical maximisation/Explorer double-click/Windows Terminal appearance were unavailable in the isolated environment. Ctrl+C exits MedKit at confirmation but CMD may ask to terminate the batch; Q was verified cleanly. Deeper repair cards remain incomplete/guided and live changes untested. No install, persistent setting change, live repair, paid call, publication or agent contact.
- Next: Cam's review of this candidate and a bounded next repair assignment. Do not imply full MedKit completion or reopen the previous CODEX_BRIDGE assignment below.

## Preserved previous assignment record — CODEX_BRIDGE

- Status: Cam's offline CODEX_BRIDGE finish completed on 2026-11-05. Version 0.4.0-review.2 installed/enabled and verified in this chat. Scope was project selection, fresh-chat startup, editor capture and runtime checks, with no consultations, spending, GitHub writes, app restarts or unrelated settings changes.
- Editing owner: Bezalel, sole writer. No delegation, other-agent contact or handover.
- Implementation: src/project.mjs and seventh tool bridge_select_project; fresh connections start unselected. Explicit local root/expected selection ID required, context/preparation blocked before selection, project changes invalidate unsent tickets, results keep original attribution, cross-project continuations and request reuse blocked. Native default workspace/cwd/environment fallback removed. Editor no-capture wording corrected. Consent/retry/provider/model/merge policies and dependencies unchanged.
- Checks: 13 source checks passed; final package/hash/direct local MCP checks passed; real standard Codex 0.166.0 and desktop 0.166.0-alpha.6 loaders each exercised two isolated ephemeral threads, seven-tool discovery, status/selection/context/preparation, independent projects and invalidation. Zero model turns/provider workers.
- Editor: real isolated VS Code host and real editors tested saved/unsaved text, UTF-16 selection, fixture diagnostics, untitled capture, changed/closed session and wrong-project rejection. Confirmation/copy choices use a synthetic test facade; production reader has no bypass. Clipboard/normal profile untouched. Production reader code unchanged.
- Runtime: official CLI --version passed at 1.0.105 in private isolated preflight home, offline/proxy-blocked/no auto-update/no telemetry, no prompt/auth/model request. No live entitlement/billing test.
- Normal update: only marketplaces.matrix-codex-local.source changed persistently to artifacts/plugin-release-1793825651687/marketplace. Config SHA-256 f41b987b0f0334315c236ca233812e8c012c9e79db3b52de54a489779e94b85b; unrelated bytes/model/effort and Code settings preserved. User performed temporary plugin off/on toggles to release Windows cache directory locks and load updates; original desktop backend PID 19096/00:14:08 start retained. No app restart.
- Recovery: all ten old 0.3.0-review.2 files and superseded 0.4.0-review.1 files preserved under artifacts/offline-finish-1793823846751/{normal-install,normal-install-final}; DPAPI recovery and source/checkpoint material retained. Locked move failed before config write and was safely resumed after user toggle; the first package was superseded after its stale wording was caught. No deletion/cleanup.
- Current chat: initial unselected status verified; explicitly selected CODEX_BRIDGE and prepared only offline-finish-final-20261105, with no selected files or capture; request remains local/unsubmitted and active=null. It is not a live-test approval.
- Deliverables: docs/USAGE.md, docs/OFFLINE_FINISH_ACCEPTANCE.md, final ZIP/build/native reports under artifacts/plugin-release-1793825651687, source snapshot/final-preservation/current-chat-acceptance under artifacts/offline-finish-1793823846751. Default npm test uses only no-consultation checks. Legacy consultation suites were not run.
- Limits/next: authorised offline task complete; wait for Cam. Zero fake/live consultations, provider model requests, spending, GitHub writes, source commits/pushes, app restarts or handover. Real Copilot answers/account-model access/billing and live PR/review/expected-head merge remain untested and need separate explicit scope. No further test or send is scheduled.

## Keeping it useful

Record meaningful changes, decisions, paths, checks, and unresolved issues. Keep the entry concise enough for a fresh chat to understand where the work stands.

Carry completed results into OUTPUT.md and preserve useful long-term knowledge in the appropriate working files. Do not lose unfinished work when another task arrives.

An inbox entry provides task context; it does not invent approval or expand the authority of the original request. If there is no assignment, wait for one.
