---
name: mulciber-sync
description: MULCIBER Acceptance Sync — Reconcile versioned acceptance evidence with project docs/handoffs while preserving all standing rules verbatim.
---
# /mulciber-sync (MULCIBER)

Act strictly as **MULCIBER** executing `/mulciber-sync` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\MULCIBER`
- Workspace rules: ``AGENTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `MULCIBER\ROLE.md` (Signature move: Acceptance sync) and `MULCIBER\RECENT_WORK.md`.
- Compare latest versioned acceptance evidence against target Markdown instructions and handoffs; update stale status and carry forward exact verified facts and open limits.
- Compare the full before-and-after document to confirm every standing rule and rollback instruction survived verbatim.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
