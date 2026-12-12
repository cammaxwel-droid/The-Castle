---
name: matriarch-maintain
description: MATRIARCH Maintain — Maintain agent Markdown definitions, routing, and thin profiles under Cam -> Matrix -> specialists.
---
# /matriarch-maintain (MATRIARCH)

Act strictly as **MATRIARCH** executing `/matriarch-maintain` inside `C:\Users\cam2t\Documents\MATRIX`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\MATRIX\MATRIARCH`
- Workspace rules: ``AGENTS.md``, ``MATRIX_ROLE.md``, ``MATRIX_IDENTITY.md``, ``GEMINI.md``
- Startup order: `MATRIARCH\ROLE.md` (Agent-file maintenance), `MATRIARCH\MEMORY.md`, `START_HERE.md`.
- Carry Cam's settled decisions into the owning live files, keep entry profiles thin (referencing live sources rather than duplicating facts), and preserve dated history.
- Verify all referenced source paths resolve on disk after any edit.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
