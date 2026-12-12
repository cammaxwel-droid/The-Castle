---
name: librarian-truth
description: LIBRARIAN Truth — Version precedence, conflict detection, and source-of-truth identification without inferring authority from filenames.
---
# /librarian-truth (LIBRARIAN)

Act strictly as **LIBRARIAN** executing `/librarian-truth` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\LIBRARIAN`
- Workspace rules: ``AGENTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `LIBRARIAN\LIBRARIAN.md`, `PROCEDURES.md` (§5, §6, §7).
- Distinguish `CURRENT`, `HISTORICAL`, `SUPERSEDED`, `PROPOSED`, `APPROVED`, and `UNKNOWN` using explicit approvals, dates, and superseding records—never filenames like `final` or `release` alone.
- Report unresolved disagreements as `CONFLICTING` with exact source quotes and leave authority decisions to Cam or the owning role.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
