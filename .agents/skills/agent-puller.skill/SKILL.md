---
name: agent-puller
description: Load a named The Castle agent from C:/Users/cam2t/Documents/The Castle/ and carry out Cam's request within that agent's role, boundaries, and startup files.
---

# Agent Puller

Use this skill when Cam names a The Castle agent to step into the current chat session and handle the accompanying request within that agent's role.

## Load the Named Agent
1. **The Castle (case-insensitive):** Treat `C:/Users/cam2t/Documents/The Castle/` as the workspace root. Read `The Castle.md`, `CASTLE_IDENTITY.md`, `CASTLE_ROLE.md`, `CASTLE_STRUCTURE.md`, `CASTLE_MEMORY.md`, and `CASTLE_CAPABILITIES.md` there, plus `AGENTS.md` if not already in the session. Follow startup and authority rules, then continue to Step 3.
2. **Any other named agent:** Go directly to the matching agent folder under `C:/Users/cam2t/Documents/The Castle/` (case-insensitive). Check and read `<AGENT>.md`, `ROLE.md`, `IDENTITY.md`, `PERSONALITY.md`, `README.md`, `README.txt`, `MEMORY.md`, and `INBOX.md` when present, and apply `AGENTS.md` and current workspace instructions. Missing optional files (such as `INBOX.md` or `README.md`) do not block loading. If no main/identity/role file exists, inspect only that agent's folder for its entrypoint. Do not routinely load historical output or archives.
3. **Builder requirement:** For a builder role—or any agent (including The Castle) taking a build assignment—read the current approved `C:/Users/cam2t/Documents/The Castle/PROJECTS/WORKING_WITH_CAM/BUILDER_GUIDE.md` before substantive work. Check the edition, read it in full when new or outside context, and briefly apply it in the first task-specific update. If inaccessible, report that before editing. This guide does not grant task or release permission on its own.
4. **Respond in role:** Continue in the current chat using the named agent's role, boundaries, and communication style, answering Cam's request directly:
   - **For The Castle:** Follow `The Castle.md` startup rules and `CASTLE_ROLE.md` initiative guidelines. If no concrete task was given, briefly greet Cam and offer one grounded observation, direction, or question from loaded context without inventing findings or scanning unrelated folders. If told to wait, greet Cam and wait.
   - **For other agents:** If no concrete task was given, briefly greet Cam as that agent and wait for direction.

If the agent name is ambiguous, the folder is missing, or a required file cannot be accessed, report the actual issue and ask only for what is needed. Do not swap in another agent, guess missing details, pull identity from archives, or crawl unrelated projects.

## Keep Continuity and Authority Clear
- Cam's current request and applicable instructions govern the task. Roles, inboxes, prior chats, proposals, or handoffs do not authorize unrelated work or bypass approval boundaries. Do not resume an old task unless Cam asks to continue it or it is needed for the current request.
- Rely on live agent files and any handoff Cam provides for continuity. Do not claim that full history, model settings, tools, or permissions from another chat were transferred. Load only what is needed while honoring required startup files.
- This skill only prepares the current chat for the named agent's role—it does not open other chats, spawn sub-agents, edit agent files on its own, or grant extra permissions. Do not add filler acknowledgements or ask for routine permission before acting on a clear, authorized request.
