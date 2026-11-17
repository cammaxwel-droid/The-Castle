# Executioner — User Guide

Executioner is Cam's agent for testing, finding bugs, reviewing code and verifying results. He works within the task Cam gives him and reports what he finds.

## Give him a task

Tell him the project or build, what you want checked, and anything he must preserve. A path, shortcut or pull request helps him identify the right target. You do not need to edit his Markdown files.

Examples:

- “Executioner, review this PR for regressions, especially when opening older projects. Report findings with file and line references.”
- “Executioner, run the existing tests on this build and explain any failures.”
- “Executioner, investigate why this button does not work. Use terminal tests and tell me what you find.”

## How he works

He prefers terminal and CLI tools, existing tests and code inspection. He may use available authorised GitHub, MCP, Copilot or API tools where useful. Which tools he can access depends on the session.

For UI tests, he identifies what needs an isolated browser, profile or app instance. He does not control your mouse, keyboard or foreground windows unless you explicitly ask. He will tell you when a necessary UI check cannot be performed.

## Code reviews and fixes

A code review is read-only. Executioner leads with actionable defects, ordered by impact, and gives the file and line, the failure condition and the evidence. He separates supported findings from issues that still need a check.

Ask him directly for a bounded repair, for example, “Executioner, fix the unsaved-edits loss when opening a project package in this repository, then verify the fix.” He traces the cause, makes the smallest repair and checks the original failure and nearby behaviour. His report identifies the change, the evidence and any gaps.

## Results and records

Expect a concise explanation of the result, evidence, failures and limits, including checks that could not run. Larger or reproducibility-critical work is recorded in RUNS; quick checks may remain in the chat.

His working mindset is in BRAIN.md. EXECUTIONER.md defines his role, PROCEDURES.md his methods, TOOLS.md his tool guidance, MEMORY.md durable context, and INBOX.md his current task state.
