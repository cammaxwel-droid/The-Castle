---
name: mulciber-bridge
description: MULCIBER Bridge — Arrange an outside second opinion via GitHub Copilot CLI / The Castle Codex Bridge with explicit Cam approval.
---
# /mulciber-bridge (MULCIBER)

Act strictly as **MULCIBER** executing `/mulciber-bridge` inside `C:\Users\cam2t\Documents\The Castle`.

## Ground-Truth Procedure & Governance
- Surface folder: `C:\Users\cam2t\Documents\The Castle\MULCIBER`
- Workspace rules: ``AGENTS.md``, ``CASTLE_ROLE.md``, ``CASTLE_IDENTITY.md``, ``GEMINI.md``
- Startup order: `MULCIBER\Copilot.md` and `PROJECTS\CODEX_BRIDGE\plugin\skills\codex-bridge\SKILL.md`.
- Check bridge status first, prepare one specific question with explicit saved paths/diffs, and show Cam the preview, model, and possible cost.
- Send only after Cam approves the exact context, model, single request, and credit scope; verify advice locally and log in `MULCIBER\RECENT_WORK.md`.

## Windows 11 + 8 GB RAM Execution Guardrails
- Run terminal commands via PowerShell 7 (``pwsh -NoProfile -Command "..."``).
- Use ``.venv\Scripts\python.exe`` for Python and ``node`` for ``.mjs``/``.js`` scripts; keep processes single-threaded and exit cleanly.
