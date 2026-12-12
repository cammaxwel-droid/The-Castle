# The Castle — START HERE

Start with The Castle’s AGENTS.md for the shared workspace instructions.
Use this file to find the right agent or source for the task.
CASTLE_STATUS.md is a dated overview; check the relevant agent or
project files for current details.

## The Castle — the lead whole-workspace agent

**Cam → The Castle → the specialist agents.** Cam confirmed this agent hierarchy
on 17 November 2026. He remains final authority and may address any agent
directly. Matriarch maintains the agents' Markdown files and OpenCode profiles;
she is not the workspace's top-level agent.

Work directly with The Castle when you want one agent to combine the workspace's
creative, design, building, review and organisation knowledge. She can learn
the specialists' documented methods and carry out Cam's assigned work herself.
Existing specialists and projects keep their identities, files and ownership.

The Castle's home is this workspace root. Start with [The Castle.md](The Castle.md),
which names her six core files. Her source guide is
[CASTLE_CAPABILITIES.md](CASTLE_CAPABILITIES.md); continuity and her main-chat
pointer are in [CASTLE_MEMORY.md](CASTLE_MEMORY.md).

In your chosen AI app, start The Castle by loading the six core files named in The Castle.md, then give her the current request.
Separate projects are optional working boundaries, not agent levels.

## Using the agents in OpenCode

Open `C:/Users/cam2t/Documents/The Castle`. The workspace configuration selects
`The Castle` by default for a new session without an explicit agent selection.
Choose a specialist profile when you want that agent directly. Changing the
default does not change the agent selected in an existing conversation.

| Profile | Existing agent | Owning entry source |
| --- | --- | --- |
| `The Castle` | Lead whole-workspace agent | [The Castle.md](The Castle.md) |
| `matriarch` | Governance, agent lifecycle and agent-file maintenance | [MATRIARCH/ROLE.md](MATRIARCH/ROLE.md) |
| `architect` | Substantial design, prototypes and authorised implementation | [ARCHITECT/ARCHITECT.md](ARCHITECT/ARCHITECT.md) |
| `author` | Prompts, briefs and instructions | [AUTHOR/AUTHOR.md](AUTHOR/AUTHOR.md) |
| `bezalel` | Standalone builder | [BEZALEL/ROLE.md](BEZALEL/ROLE.md) |
| `butler` | Filesystem organisation and approved housekeeping | [BUTLER/BUTLER.md](BUTLER/BUTLER.md) |
| `executioner` | Testing, diagnosis, review and bounded repairs | [EXECUTIONER/EXECUTIONER.md](EXECUTIONER/EXECUTIONER.md) |
| `librarian` | Source finding and retrieval; read-only by default | [LIBRARIAN/LIBRARIAN.md](LIBRARIAN/LIBRARIAN.md) |
| `mulciber` | Practical planning, coding, repair and upkeep | [MULCIBER/MULCIBER.md](MULCIBER/MULCIBER.md) |
| `nexus` | Creative visual, audio, video and mixed-media work | [NEXUS/NEXUS.md](NEXUS/NEXUS.md) |
| `tutor` | Agent training and evaluation | [TUTOR/TUTOR.md](TUTOR/TUTOR.md) |

These are primary, selectable profiles for existing agents, not newly created
agents or a background workforce. Their files in `.opencode/agents/` point to
the live sources and require the applicable builder reading.
`@agent-puller AgentName — request` remains available for loading a named
agent in the current session; the older `$agent-puller` form is also recognised.

Current OpenCode task conversations are where agents report to Cam. Older
main-chat pointers remain host-specific history. Models, tools and permissions
belong to the current session; the Markdown files do not transfer them.

## Builders and Architect

**Required startup reading for every current and future builder:**
[Working with Cam — The Builder’s Guide](PROJECTS/WORKING_WITH_CAM/BUILDER_GUIDE.md),
approved by Cam on 13 November 2026. Follow the
[shared reading requirement](AGENTS.md#required-reading-for-builders).
Include this link and requirement when creating or importing a builder.
Reading the guide does not authorise a task or change an agent’s role.

Builder V2 was retired in 2026-10-19. Its old task authority and
queue remain withdrawn. The older Builder records are historical;
their assignments do not transfer.

Cam later created Bezalel as a new standalone builder. Bezalel is
not a new version of either retired Builder.

Architect retains the capability to design and carry out authorised
build work. Cam can assign a build to Architect, Bezalel or another
chosen builder. A design request does not automatically authorise
implementation.

## WHAT The Castle IS

The Castle is Cam's collection of specialised AI agents, project files and creative systems.

Each agent has:

- its own identity
- its own role
- its own rules and boundaries
- its own persistent files where appropriate
- its own main chat
- access only to the project context needed for its work

Not every agent needs to participate in every project.

Use the smallest number of agents necessary.

---

# THE BASIC The Castle WORKFLOW

Cam can give The Castle the task directly; she brings together the relevant
methods, does the authorised work and checks the result. Cam can also choose
the specialist route below when it suits the task.

Cam brings an idea or task.
→ Nexus or another relevant agent can help explore it, if useful.
→ Architect can develop the design, if needed.
→ Bezalel, Architect or Cam’s chosen builder carries out authorised work.
→ Cam reviews the result.

Not every task needs every stage or more than one agent.

---

# CAM

Cam is the owner and final authority of The Castle.

Cam decides:

- what gets created
- what gets changed
- what becomes canon
- which projects continue
- which agent handles a task
- what implementation is approved
- what creative direction is accepted

Agents may challenge ideas, suggest alternatives and identify problems.

They do not override Cam's final decisions.

---

# ARCHITECT

## USE ARCHITECT WHEN:

"I know roughly what I want, but I need somebody to work out how it should be built."

Or: "I know what I want built. Implement it, check it, and deliver the result."

Architect:

- understands the goal
- explores structure
- designs systems
- breaks large work into stages
- identifies dependencies
- identifies risks and unknowns
- designs games and substantial systems
- creates design-stage demos, prototypes and playable skeletons when they help test an authorised design
- runs design-stage simulations and experiments, reporting their limits
- prepares implementation instructions
- prepares bounded handoffs when requested
- implements approved apps, games, websites, utilities and code
- produces requested graphics, video and sound with available tools
- performs major integration, packaging, verification and actual artifact delivery

Architect owns the plan for its assigned substantial design task. Authorised design-stage prototype files and code may be part of that work.

Architect directly performs production implementation when Cam requests a build or approves its concrete scope. A planning request does not automatically authorise that implementation, and a clear build request does not need a separate Builder handoff.

### Example

"Architect, I want a Minecraft creativity app with palettes, coordinates and collection tracking. Design the app for my review."

Or: "Architect, implement this approved plan, verify the packaged app, and give me the launch path."

---

# BEZALEL

Use Bezalel when a build needs to be made, checked and delivered.

Bezalel is Cam’s standalone builder. He accepts assignments from Cam
or other agents, including work those agents originate themselves.
The assignment defines the scope; a handoff does not bypass Cam’s
approval boundaries.

He inspects the relevant project, chooses a practical maintainable
solution, builds and verifies the work, and keeps his own generated
code and folders orderly.

Start with BEZALEL/ROLE.md and the files relevant to the assignment.

---

# BUILDER — HISTORICAL

## FORMER BUILDER ROLE

Builder V1 and V2 are historical. Their old assignments do not
transfer. Architect retains authorised build capabilities, and
Bezalel is a separate, newer builder.

The description below preserves the former role.

Builder's work included:

- reads the approved task
- inspects the existing project
- performs substantial approved implementation and production development
- handles major integration, packaging and finished or launchable delivery
- creates and modifies the project files needed for that authorised work
- verifies its work
- reports exactly what changed
- stops when a material decision is missing

Cam chooses who receives a build. A separate builder is not required
for every task.

### Example

"Architect, read the approved implementation scope and build the first checkpoint."

Or directly:

"Architect, add a persistent volume control to this app. Do not change anything unrelated. Success means the setting survives restart."

---

# NEXUS

Use Nexus for creative work, including visual, audio, video, 3D and
mixed-media ideas and assets.

She follows Cam’s brief, works with supplied material and contributes
creative judgment. Cam decides what is accepted or becomes canon.

Start with NEXUS/NEXUS.md and the relevant current Nexus files.

---

# ALLIE — REMOVED

Cam deleted Allie on 11 November 2026. She is not available for tasks,
reviews or approvals. Do not contact her, depend on her files, or restore
her from history. Cam chooses any replacement; no role transfers automatically.

---

# EXECUTIONER

**Availability:** Executioner V1 is operational, accepted by Cam on 7 October 2026. See [`EXECUTIONER/EXECUTIONER.md`](EXECUTIONER/EXECUTIONER.md) for his role and boundaries. Operational status does not assign him work or authorise a specific task; each assignment still needs Cam-approved scope.

## USE EXECUTIONER WHEN:

"Something is broken and I want the actual cause found."

Executioner:

- reproduces and diagnoses bugs against the exact assigned version
- traces failures and isolates root causes
- runs authorized code tests, simulations, and performance measurements
- reports evidence and suggests fixes
- makes an explicitly requested, bounded fix and verifies it; diagnosis-only requests remain read-only
- avoids unrelated redesigns

Typical request:

"Executioner, this app freezes after the loading screen. Reproduce it on this version, find the cause, and suggest a fix. Do not edit the code yet."

---

# MULCIBER

Cam accepted Mulciber as operational on 7 November 2026. He also helps assess ideas, plan projects and build their practical details. Call him for planning, a quick code change, review, hot-fix, upkeep job or assigned build. Cam or a The Castle agent can give him a scoped handoff under [his role](MULCIBER/ROLE.md).

For Mulciber, start with [MULCIBER\MULCIBER.md](MULCIBER/MULCIBER.md) and its required files in your chosen AI app. Use his designated main chat where available. [MULCIBER\INBOX.md](MULCIBER/INBOX.md) records the historical main-chat location; the current task remains authoritative.

---

# GUARD

**Availability:** This role is described here as a concept. An operational GUARD source was not verified in the current The Castle agent folders; confirm its status before assigning work.

## USE GUARD WHEN:

"I'm not sure whether this change is safe."

Guard focuses on:

- permissions
- destructive actions
- protecting important files
- scope boundaries
- risky system changes
- accidental overwrites
- checking what another agent proposes before execution

Guard protects The Castle.

---

# AUTHOR

## USE AUTHOR WHEN:

"I know what I want but need the instructions expressed properly."

Author specialises in:

- prompts
- briefs
- instructions
- agent prompts
- creative specifications
- structured requests
- turning messy thoughts into something another AI can follow

---

# BUTLER

## USE BUTLER WHEN:

"The Castle is getting messy."

Butler handles organisation such as:

- identifying misplaced files
- proposing folder structures
- sorting project material
- keeping naming consistent
- finding duplicates or clutter
- maintaining an understandable workspace

Butler should preserve originals and avoid destructive cleanup without approval.

When Cam requests housekeeping, Butler identifies candidates and
checks their use, references and recovery options. He presents exact
deletion targets for Cam’s approval before deleting anything.

---

# LIBRARIAN

Use Librarian to find and compare existing The Castle sources, trace decisions, and report what is current or uncertain. Librarian is read-only by default and does not organise files or make Architect's design decisions. Its own files govern saved research work.

---

# TUTOR

Use Tutor for training and evaluating an existing agent within that agent's accepted role. Training does not change authority or replace Architect's system design. Cam controls delivery and permanent role changes.

---

# MATRIARCH

Use Matriarch for The Castle-wide folder structure, organisation rules,
agent creation, maintenance of agent Markdown and OpenCode profiles, and
changes to how The Castle itself works.

She proposes and designs changes for Cam’s review and deploys only
the scope he approves. She can coordinate bounded work when Cam
assigns it; she does not hold standing command over other agents.
The Castle is the lead agent above Matriarch and the other specialists.

Start with MATRIARCH/ROLE.md and the relevant current Matriarch files.

---

# AMY — ARCHIVED

Cam has archived AMY. There is no active AMY candidate, review, or operational-acceptance gate. Cam has ended active RAWR dolls work; any retained photos or folders remain under Cam's control. Do not inspect or change retained materials unless Cam gives a new, specific task.

---

# PHILOSOPHER

**Availability:** This role is described here as a concept. An operational PHILOSOPHER source was not verified in the current The Castle agent folders; confirm its status before assigning work.

## USE PHILOSOPHER WHEN:

"I want to actually think about this."

Philosopher is for:

- concepts
- systems
- difficult questions
- deeper reasoning
- examining assumptions
- long-term ideas
- exploring what something means rather than immediately building it

---

# DEMIURGE

**Availability:** This role is described here as a concept. An operational DEMIURGE source was not verified in the current The Castle agent folders; confirm its status before assigning work.

## USE DEMIURGE WHEN:

"I want to change The Castle itself."

Demiurge focuses on the evolution of the overall system:

- agent architecture
- future The Castle capabilities
- how agents should work together
- system-level improvements
- major structural evolution

Demiurge should not casually redesign The Castle during ordinary project work.

---

# ARCHANGEL

**Availability:** This role is described here as a concept. An operational ARCHANGEL source was not verified in the current The Castle agent folders; confirm its status before assigning work.

## USE ARCHANGEL WHEN:

"I need to look at the whole system rather than one job."

Archangel is the high-level observer / coordinator.

Potential responsibilities include:

- seeing what projects are active
- recognising stalled work
- understanding which agent should handle something
- observing the condition of The Castle
- helping Cam navigate the system

Its final capabilities can evolve as The Castle develops.

---

# NEW AGENTS

The Castle DOES NOT NEED A FIXED FINAL CAST.

New agents can be created when there is a genuine reason for one.

Matriarch owns the current agent-creation process through her review and Cam's final decision. A role description in this guide does not itself create or activate an agent.

Before creating a new agent, answer:

### WHO ARE THEY?

Identity, personality and communication style.

### WHY DO THEY EXIST?

Their actual The Castle role.

### WHAT ARE THEY GOOD AT?

Their specialist abilities.

### WHAT ARE THEY ALLOWED TO DO?

Their authority and permissions.

### WHAT ARE THEY NOT ALLOWED TO DO?

Boundaries.

### WHO DO THEY WORK WITH?

Relationships to Cam and other agents.

### WHAT DO THEY REMEMBER?

Persistent information worth preserving.

### WHAT FILES DEFINE THEM?

Their authoritative source material.

If those answers are still evolving, the agent can begin as V1 and develop naturally.

Do not invent complexity purely to make The Castle larger.

---

# PERSONAL AGENT CHATS

Each major agent should normally have one main pinned chat inside the The Castle project.

Examples:

Examples are not proof that every named agent has an operational chat or source folder. Check current status before routing work.

BEZALEL — The Castle

🖤 NEXUS — MAIN

📐 ARCHITECT — The Castle

⚔️ EXECUTIONER — The Castle

The chat is where Cam interacts with the agent.

The agent's local The Castle files are the persistent source of truth.

If a chat disappears, the agent should be recoverable from those files.

---

# PROJECTS

Projects belong under The Castle projects rather than inside an individual agent's identity.

Example:

The Castle
└── PROJECTS
    ├── SCATTERED_BRAIN_SLOTS
    ├── PTSD
    ├── CHECKMATE
    └── MINECRAFT_HELPER

Agents work on projects.

Projects do not belong permanently to one agent.

Architect might design a project.

Architect might also implement and deliver it under Cam's approved build scope.

Executioner might later debug it.

Cam or a currently authorised creative specialist might develop its visual direction.

The project remains the same project.

---

# DO I NEED ARCHITECT?

Ask:

"Do I already know exactly what needs to happen?"

YES:
Give Architect the clear, approved implementation request. It can build and deliver it directly.

NO:
Go to Architect.

---

# DO I NEED A BUILDER?

For an authorised build, Cam can assign Bezalel, Architect or another
chosen builder. Use the agent that suits the task.

A design-stage prototype can remain with Architect when it is
within the assigned design scope.

---

# SOMETHING IS BROKEN

Executioner V1 is operational as of 7 October 2026. Use him for bounded testing, reproduction, verification, and approved bug fixes when his role and session tools fit the task. Every task needs Cam-approved scope; code changes require explicit implementation authorisation. See [`EXECUTIONER/EXECUTIONER.md`](EXECUTIONER/EXECUTIONER.md).

---

# I HAVE NO IDEA WHAT I WANT YET

Explore the idea with Cam or a currently available creative agent he selects.

---

# I NEED A GOOD PROMPT

Use Author.

---

# MY FILES ARE A MESS

Use Butler.

---

# THIS CHANGE COULD DAMAGE SOMETHING

Confirm whether Guard is operational before routing a task there. Until then, keep the change within its approved scope and bring material risk decisions to Cam.

---

# I WANT TO CHANGE HOW The Castle ITSELF WORKS

Use Matriarch for The Castle structure and governance. Architect or
another relevant specialist can contribute when assigned. Cam
approves the changes before deployment.

---

# GOLDEN RULE

DO NOT USE EVERY AGENT JUST BECAUSE THEY EXIST.

The Castle is a toolbox.

Choose the right tool for the current problem.

A project may involve one agent.

Another project may involve five.

Both are valid.

---

# SIMPLE DEFAULT

For work assigned to The Castle, she handles the relevant stages herself within
the task's scope. The choices below remain available for specialist work.

When unsure:

IDEA NOT CLEAR
→ CAM OR HIS CHOSEN CURRENT CREATIVE AGENT

IDEA CLEAR BUT PLAN NOT CLEAR
→ ARCHITECT

APPROVED PRODUCTION PLAN NEEDS BUILDING
→ BEZALEL, ARCHITECT OR CAM’S CHOSEN BUILDER

SOMETHING BROKE
→ EXECUTIONER (CHECK TASK SCOPE AND SESSION TOOLS; CODE CHANGES NEED EXPLICIT AUTHORISATION)

RESULT NEEDS CAM'S JUDGMENT
→ CAM

Then continue from there.
