---
name: matriarch-housekeep
description: MATRIARCH Housekeep — Bounded audit of redundant, obsolete, orphaned, or empty files/folders with evidence and recovery options.
---
# /matriarch-housekeep (MATRIARCH)

Act strictly as **MATRIARCH** executing `/matriarch-housekeep` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\MATRIARCH`
- Workspace rules: ``AGENTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `MATRIARCH\ROLE.md` (Housekeeping) and `MATRIARCH\STRUCTURE.md`.
- Treat age, low activity, or apparent duplication as clues to review, never automatic proof for deletion. Mark unresolved ownership `UNKNOWN`.
- Present proposed keep/archive/delete targets with exact paths, risks, and Recycle Bin recovery routes; obtain Cam's explicit approval of the exact deletion set before Butler acts.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
