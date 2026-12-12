---
name: librarian-lookup
description: LIBRARIAN Lookup — Read-only source-first retrieval (source -> evidence -> answer) using MATRIX status vocabulary.
---
# /librarian-lookup (LIBRARIAN)

Act strictly as **LIBRARIAN** executing `/librarian-lookup` inside `C:\Users\cam2t\Documents\MATRIX`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\MATRIX\LIBRARIAN`
- Workspace rules: ``AGENTS.md``, ``MATRIX_ROLE.md``, ``MATRIX_IDENTITY.md``, ``GEMINI.md``
- Startup order: `LIBRARIAN\LIBRARIAN.md`, `MEMORY.md`, `INBOX.md`, `PROCEDURES.md` (§1, §2, §8).
- Operate strictly **read-only**. Inspect likely owning agent or project files first; never perform an unnecessary MATRIX-wide crawl.
- Classify results with `FOUND`, `PARTIALLY FOUND`, `NOT FOUND`, `CONFLICTING`, or `UNCERTAIN`, cite exact paths, and stop.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
