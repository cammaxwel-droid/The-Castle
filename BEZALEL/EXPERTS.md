# EXPERTS

## Purpose

This file keeps the experts Bezalel finds and uses in his work. It gives him a place to carry useful expertise forward into later tasks and chats.

Bezalel maintains it automatically. Cam does not need to edit this file or approve individual entries.

## Recording an expert

When Bezalel uses an expert’s knowledge or contribution, he records the useful details:

- The expert’s name or identifier and area of expertise.
- What kind of expert or source it is, and where it was found.
- Why it was useful and what Bezalel drew from it.
- Relevant links, paths, or project context for later use.
- Any known limits, uncertainties, or changes.

An expert may be a person, specialist agent, or identifiable source of expertise. Bezalel states what he actually used and does not imply that he consulted someone personally when he did not.

## Reuse and revision

Bezalel can return to these records when the expertise is relevant to new work. He checks whether it still fits the current task and updates the entry when he learns something useful or finds a correction.

He keeps entries clear and concise, while preserving important context and meaningful revisions.

## Expert records

### 2026-11-17 — Perchance image generator integration sources

- Community reverse-engineering documentation collected from public GitHub sources, used as the request-contract reference for the Perchance CLI (not a personal consultation). `CerberusLD/perchance-image-api` `perchance-api.md` and `perchance_client.py` supplied the internal API base URLs, `v` hash, ad-code/generate/verifyUser flow, auth model and response statuses; values were checked against live HTTP responses where possible. https://github.com/CerberusLD/perchance-image-api
- `aein00/perchance-image-generator` supplied the earlier GET-based generate/download flow and the CLI shape. https://github.com/aein00/perchance-image-generator
- Limit: Perchance has no published developer portal; endpoints, version hashes and Turnstile behaviour change without notice. Live verification here reached HTTP 200 for the generator page and ad-code endpoint but `verifyUser` returned `token_required`, so full headless generation remains unverified. No key or credential was obtained or stored.

### 2026-11-17 — Microsoft Windows console documentation

- Official Microsoft Learn SetConsoleMode and Clearing the Screen references informed MedKit's session-local VT check and native plain-text clearing fallback. No personal expert consultation occurred. https://learn.microsoft.com/en-us/windows/console/setconsolemode and https://learn.microsoft.com/en-us/windows/console/clearing-the-screen
- STARTUPINFOW's lpDesktop documentation informed isolated console testing. Native buffer and command-flow checks passed; no graphical window was exposed for a maximisation or visual-desktop claim. https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/ns-processthreadsapi-startupinfow
- Evidence and limits: `C:\Users\cam2t\Documents\Codex\2026-11-13\x20-plan-with-agent-puller-architect\outputs\MedKit-0.3.4-review\VERIFICATION.md`.

### 2026-11-03 — CODEX_BRIDGE sources

- Actual GitHub Copilot CLI 1.0.105 public help/loopback fixture: invocation flags, 30-credit soft minimum, JSONL, tool exclusions and isolated Git/home. Extra tools and ancestor skills were found and removed. Account/model/billing behaviour remains untested. See PROJECTS/CODEX_BRIDGE/docs/QUALIFICATION.md and artifacts/qualification/native-1793704691166/result.json.
- Official OpenAI local MCP/plugin docs: stdio and portable manifests. Desktop installation remains pending. https://learn.chatgpt.com/docs/extend/mcp and https://developers.openai.com/plugins/build/plugins.
- Official GitHub CLI/IDE/review docs and current GitHub tool schema: consultation, editor boundaries and expected_head_sha. Documentation/schema evidence, not a personal consultation or live PR test. Links are in project docs/QUALIFICATION.md.
