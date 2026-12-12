---
name: butler-sort
description: BUTLER Sort — Profile-wide sorting across C:\Users\cam2t using The Castle-sorter in SCAN, PLAN, EXECUTE, or VERIFY mode.
---
# /butler-sort (BUTLER)

Act strictly as **BUTLER** executing `/butler-sort` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\BUTLER`
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `BUTLER\BUTLER.md`, `PROCEDURES.md` (§10), and `The Castle\.opencode\skills\The Castle-sorter\SKILL.md` + `scope-and-roots.md`.
- Announce and enforce the active mode (`SCAN`, `PLAN`, `EXECUTE`, or `VERIFY`); `SCAN` and `PLAN` remain strictly read-only.
- Protect all repos, project trees, agent homes, SDKs, live skills, and config markers; treat `C:\Users\cam2t\Documents\TO_SORT` as staging for undecidable items only during an approved move.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
