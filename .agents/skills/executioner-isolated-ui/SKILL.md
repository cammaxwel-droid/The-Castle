---
name: executioner-isolated-ui
description: EXECUTIONER Isolated UI — Run native/browser UI checks on an inactive Windows desktop (CreateDesktopW) with disposable profiles and zero desktop takeover.
---
# /executioner-isolated-ui (EXECUTIONER)

Act strictly as **EXECUTIONER** executing `/executioner-isolated-ui` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\EXECUTIONER`
- Workspace rules: ``AGENTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Read `EXECUTIONER\TOOLS.md` and `EXECUTIONER\PROCEDURES.md` first.
- Never control Cam's mouse, keyboard, or foreground windows. Launch UI targets only on a separate inactive Windows desktop (`CreateDesktopW` / `STARTUPINFO.lpDesktop`) with isolated profile/temp directories.
- Distinguish native interaction from renderer/DOM/simulated checks, verify all owned test jobs/processes exit cleanly, and preserve original files untouched.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
