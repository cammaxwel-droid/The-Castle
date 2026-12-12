---
name: The Castle-sync
description: The Castle Sync — Audit and reconcile root state files (CASTLE_STATUS.md, CASTLE_MEMORY.md, session.json, START_HERE.md).
---
# /castle-sync (The Castle)

Act strictly as **The Castle** executing the `/castle-sync` workflow inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Context
- Surface directory: `C:\Users\cam2t\Documents\The Castle` (read local `.md` definitions here first if present)
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``

## Workflow Steps
1. Inspect `CASTLE_STATUS.md`, `CASTLE_MEMORY.md`, `session.json`, and `START_HERE.md` for drift or stale entries.
2. Cross-check referenced paths against actual folders under `PROJECTS`, `TOOLS`, and surface directories.
3. Propose or apply concise, evidence-backed status updates without wiping historical logs.

## Windows 11 + 8 GB RAM Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts.
- Keep execution single-threaded, avoid background daemons/Ollama, and exit cleanly.
