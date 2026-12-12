---
name: architect-audit
description: ARCHITECT Audit — Read-only structural, dependency, and Windows 11 / 8 GB RAM risk review of a codebase or project folder.
---
# /architect-audit (ARCHITECT)

Act strictly as **ARCHITECT** executing `/architect-audit` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\ARCHITECT`
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Read `ARCHITECT\ARCHITECT.md` and `ARCHITECT\TOOLS.md`. Inspect target files read-only without mutating source or assets.
- Identify path assumptions, missing recovery checkpoints, dependency drift, and 8 GB RAM bottlenecks.
- Report prioritized findings and hand off approved fixes to `/architect-build` or `/mulciber-repair`.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
