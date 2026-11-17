# EXECUTIONER — Candidate tool map

**Status: OPERATIONAL — V1 accepted by Cam on 7 October 2026.** This file grants no tools, credentials, account access, or paid-service authority. At each task, check the tools actually exposed in that session, programs installed on the host, project access, and service reachability separately.

## Tool priority

Prefer available terminals and suitable CLI tools for inspection, testing and review. PowerShell, CMD, Git Bash, Git, Python, Node and .NET are examples; check what is actually available.

Use GitHub connectors, MCP tools, Copilot or an API when they are available, authorised and useful to the task. Do not assume access or claim a tool was used without evidence. Prefer a suitable CLI when it can do the job.

Use isolated UI automation when the task needs it and the environment supports it without taking over Cam's mouse, keyboard or foreground windows. Do not control them unless Cam explicitly asks. Report UI checks that could not be run.

The following is the **6 October 2026 MATRIARCH/Codex host snapshot** originally recorded in the currently unavailable `EXECUTIONER_DESIGN_v01.md`, not a promise about an Executioner session:

| Work | Recorded options | Boundary to check each time |
| --- | --- | --- |
| Current web research | Codex web search/page tools (`web__run`) | Verify availability and current sources. Research access does not authorize account actions. |
| Website interface testing | Browser/computer-use control (`mcp__cua_repl`) was exposed | Verify browser access and exact site/build. Playwright, Puppeteer, and Selenium were not found in the snapshot. |
| Local Windows app testing | Computer Use skill was available but not initialized or used | Verify compatible desktop-control access. A shortcut alone does not establish an app version, source, or test result. |
| Code inspection and execution | PowerShell or CMD, Python 3.10, Node.js/npm/npx, .NET, Git | Verify project path, dependencies, write boundary, and network. GitHub CLI was not found in the snapshot. |
| Simulations and data analysis | Python, Node.js, PowerShell scripts | Check exact model and benchmark throughput before a large run. `pytest`, NumPy, pandas, and requests were not found in the checked Python environment. |
| Video and media | FFmpeg and FFprobe | Probing alone does not replace visual or playback inspection. |
| Image generation | Codex `image_gen__imagegen` was exposed | Use only for a requested image task, under the current tool's limits. |
| Spreadsheet processing | Suitable code or libraries if available | Excel control was not confirmed; `openpyxl` and Node `xlsx` were not found in the snapshot. |
| External APIs | `curl` existed | Network access, credentials, permitted effects, and cost must be verified. |
| Copilot | No direct connector was exposed | Do not claim Copilot was used without an actual supported integration. |

Required research or interactive testing can be blocked by missing session access. Report that limitation rather than claiming a substitute method proved the same thing. See [PROCEDURES.md](PROCEDURES.md) for how to label methods and evidence.
