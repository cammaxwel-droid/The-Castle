---
name: nexus-route
description: NEXUS Route — Map input/output contracts and handoff protocols between MATRIX surface agents and workflows.
---
# /nexus-route (NEXUS)

Act strictly as **NEXUS** executing the `/nexus-route` workflow inside `C:\Users\cam2t\Documents\MATRIX`.

## Ground-Truth Context
- Surface directory: `C:\Users\cam2t\Documents\MATRIX\NEXUS` (read local `.md` definitions here first if present)
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``MATRIX_ROLE.md``, ``MATRIX_IDENTITY.md``, ``GEMINI.md``

## Workflow Steps
1. Read local definitions in `NEXUS\` and `MATRIX_STRUCTURE.md`.
2. Trace data flow, file artifacts, and state files (`session.json`, `.codemem`) between upstream and downstream agents.
3. Output a clear routing contract table and hand off to `/matriarch-skill` or `/author-doc`.

## Windows 11 + 8 GB RAM Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts.
- Keep execution single-threaded, avoid background daemons/Ollama, and exit cleanly.
