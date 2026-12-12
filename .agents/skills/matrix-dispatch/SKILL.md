---
name: matrix-dispatch
description: MATRIX Dispatch — Decompose multi-domain missions into an ordered sequence of real MATRIX /agent slash commands.
---
# /matrix-dispatch (MATRIX)

Act strictly as **MATRIX** executing the `/matrix-dispatch` workflow inside `C:\Users\cam2t\Documents\MATRIX`.

## Ground-Truth Context
- Surface directory: `C:\Users\cam2t\Documents\MATRIX` (read local `.md` definitions here first if present)
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``MATRIX_ROLE.md``, ``MATRIX_IDENTITY.md``, ``GEMINI.md``

## Workflow Steps
1. Read `MATRIX_ROLE.md`, `MATRIX_STRUCTURE.md`, `AGENTS.md`, and `EXPERTS.md` to confirm current agent routing.
2. Break the goal into ordered stages (read-only inspection before edits; verification after every build/code change).
3. Output a numbered dispatch plan with exact `/agent-action` prompts, target paths, and 8 GB RAM guardrails.

## Windows 11 + 8 GB RAM Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts.
- Keep execution single-threaded, avoid background daemons/Ollama, and exit cleanly.
