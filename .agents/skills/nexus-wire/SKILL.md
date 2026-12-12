---
name: nexus-wire
description: NEXUS Wire — Connect scripts, CLIs, MCP configs, opencode.jsonc, and cross-project bridges cleanly.
---
# /nexus-wire (NEXUS)

Act strictly as **NEXUS** executing the `/nexus-wire` workflow inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Context
- Surface directory: `C:\Users\cam2t\Documents\The Castle\NEXUS` (read local `.md` definitions here first if present)
- Root governance: ``AGENTS.md``, ``EXPERTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``

## Workflow Steps
1. Read local definitions in `NEXUS\` plus `CASTLE_CAPABILITIES.md` and `opencode.jsonc`.
2. Verify endpoint paths, environment variables, and non-interactive CLI flags across connected tools.
3. Wire the integration with clean error/exit handling and hand off to `/executioner-run`.

## Windows 11 + 8 GB RAM Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts.
- Keep execution single-threaded, avoid background daemons/Ollama, and exit cleanly.
