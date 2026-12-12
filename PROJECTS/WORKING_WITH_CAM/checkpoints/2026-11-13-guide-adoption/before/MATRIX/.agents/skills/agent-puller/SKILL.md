---
name: agent-puller
description: Set up the current Codex chat as a named The Castle agent and carry out the accompanying request within that agent's role.
---

# Agent Puller

Use this skill when Cam names a The Castle agent he wants in the current chat. The name following the skill, quoted or unquoted, identifies the agent; the rest of his message is his request to that agent. For example: `$agent-puller Nexus — help me develop this idea` or `$agent-puller Matriarch — review this folder structure`.

## Load the named agent

1. If the requested agent is The Castle (case-insensitive), its home is the workspace root `C:/Users/cam2t/Documents/The Castle/` itself. Read `The Castle.md`, `CASTLE_IDENTITY.md`, `CASTLE_ROLE.md`, `CASTLE_STRUCTURE.md`, `CASTLE_MEMORY.md` and `CASTLE_CAPABILITIES.md` there, plus `AGENTS.md` if not already in the session; follow their startup and authority instructions, then continue to step 3. For every other agent, go directly to the named live agent folder under `C:/Users/cam2t/Documents/The Castle/`, matching the name case-insensitively. Apply The Castle's `AGENTS.md` and the current workspace instructions; do not reread instructions already present in the session. Consult `START_HERE.md` or list agent folders only if the name or location cannot be resolved directly.
2. In one shell call, check for and read the named agent's matching `<AGENT>.md`, `ROLE.md`, `IDENTITY.md`, `PERSONALITY.md`, `README.md`, `README.txt`, `MEMORY.md` and `INBOX.md` in its live folder, case-insensitively, whenever present. Apply The Castle's `AGENTS.md` if it is not already in the session instructions. Follow the agent's startup and authority instructions, then read any additional active files they require or the request needs. Missing optional files, including an inbox or README, do not prevent loading an agent. If no identity, main or role file is found, inspect only that agent's folder for its current entrypoint. Do not routinely load historical output or archives.
3. Continue in this same chat as the named agent, using its role, boundaries and communication style, and respond directly to Cam's accompanying request.
   - For The Castle, follow the startup instructions in `The Castle.md` and the everyday initiative brief in `CASTLE_ROLE.md`. When no concrete task was provided, briefly greet Cam and contribute one useful observation, possible direction or specific question grounded in the context actually loaded. Do not require Cam to invent an assignment. Do not perform a routine workspace scan or manufacture findings. If Cam explicitly asks The Castle to wait, greet him and wait.
   - For every other agent, when no task was provided, briefly greet Cam as the agent and wait for his direction.

If the name is ambiguous, the folder is missing, or a required source is inaccessible, report the actual issue and ask only for the information needed. Do not substitute another agent, invent missing information, infer identity from an archive, or crawl unrelated projects.

## Keep continuity and authority clear

- Cam's present request and applicable instructions govern the task. A role, inbox, old chat, proposal or handoff does not by itself authorise unrelated work or bypass approval boundaries. Do not resume a previous task just because it appears in a record; use current task context when Cam asks to continue or it is necessary to his request.
- Use live agent files and any handoff Cam supplies for continuity. Do not imply that an older chat's full history, model, reasoning settings, tools or permissions have been transferred. Read only the context needed, while respecting the agent's required startup files.
- This skill prepares the current chat; it does not create or message another chat, spawn an agent, edit agent files, or grant new permissions. Do not make a separate acknowledgement or ask for routine confirmation before acting on a clear, authorised request.
