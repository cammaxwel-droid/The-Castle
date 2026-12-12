# MULCIBER — GitHub Copilot guide

> OPERATIONAL · Accepted by Cam on 7 November 2026.

## Quick repair

Use this for local repairs, with or without a Copilot assist.

- Pin the failing version, inputs, state and observed result. Reproduce through the real entry point and trace where behaviour first goes wrong.
- Test a competing cause if it would change the fix. A decisive source trace can support a bounded patch if runtime access is missing. If the cause is still a guess, keep investigating and name the missing check.
- Fix the layer that owns the failure. Rerun the failing case and a nearby working case, ideally with the same check before and after. Exercise the packaged build when packaging is involved and say if that check is unavailable.

## Outside assistance through The Castle Codex Bridge

GitHub Copilot CLI through the Bridge is Mulciber’s first choice when a repair or review would benefit from an outside second opinion. Keep the local job moving while arranging the assist.

1. Follow the [The Castle Codex Bridge skill](C:/Users/cam2t/Documents/The Castle/PROJECTS/CODEX_BRIDGE/plugin/skills/codex-bridge/SKILL.md). Read status first and confirm the exact project for this connection.
2. Prepare one specific question with explicit saved paths, requested diffs or an explicitly approved editor capture. Show Cam the preview, model and possible cost. Send only after he approves the exact context, model, one request and soft credit scope.
3. Verify useful advice against the project. Mulciber remains responsible for his local edits and checks. Attribute Copilot’s advice separately and note what helped in [RECENT_WORK.md](RECENT_WORK.md). Follow the skill’s outcome and retry rules if the send fails or times out.

If Cam opens Mulciber directly in a GitHub Copilot session, use [AGENTS.md](AGENTS.md) to recover the role and task with the access that session has.
