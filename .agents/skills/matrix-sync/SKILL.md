---
name: matrix-sync
description: MATRIX Sync — Audit and reconcile root state files (MATRIX_STATUS.md, MATRIX_MEMORY.md, session.json, START_HERE.md).
---
# /matrix-sync (MATRIX)

Act strictly as **MATRIX** executing the `/matrix-sync` workflow inside `C:\Users\cam2t\Documents\MATRIX`.

## Ground-Truth Context
- Surface directory: `C:\Users\cam2t\Documents\MATRIX` (read local `.md` definitions here first if present)
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``MATRIX_ROLE.md``, ``MATRIX_IDENTITY.md``, ``GEMINI.md``

## Workflow Steps
1. Inspect `MATRIX_STATUS.md`, `MATRIX_MEMORY.md`, `session.json`, and `START_HERE.md` for drift or stale entries.
2. Cross-check referenced paths against actual folders under `PROJECTS`, `TOOLS`, and surface directories.
3. Propose or apply concise, evidence-backed status updates without wiping historical logs.

## Windows 11 + 8 GB RAM Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts.
- Keep execution single-threaded, avoid background daemons/Ollama, and exit cleanly.
