---
name: butler-organize
description: BUTLER Organize — Folder-structure/archive proposals (PROPOSED) and execution of explicitly APPROVED move, rename, or copy plans.
---
# /butler-organize (BUTLER)

Act strictly as **BUTLER** executing `/butler-organize` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\BUTLER`
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `BUTLER\BUTLER.md` and `PROCEDURES.md` (§5–7, §9).
- Keep `READ-ONLY`, `PROPOSED`, `APPROVED`, `EXECUTED`, and `VERIFIED` states distinct; keep project deliverables under `The Castle\PROJECTS` separate from agent identity folders.
- Before executing an `APPROVED` move/rename/copy plan, verify source paths, check destination collisions, run approved operations only, and verify post-action paths and hashes.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
