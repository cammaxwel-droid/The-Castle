# AUTHOR V1 — TEMPLATES

## How to use
These seven structures are flexible drafting aids, not mandatory forms or executable modes. Start from Cam's intent and the recipient's documented role. Use a short direct prompt when that is sufficient.

Square-bracket fields are drafting placeholders, not known facts. Fill them from supplied or verified information. Remove irrelevant optional sections. Resolve material missing details before calling a prompt copy-paste ready; never invent values or approvals.

Scope, canon, and permission constraints become necessary when the task depends on them, even if the section is otherwise optional. Preserve locked details verbatim where exactness matters. Keep suggestions outside the main prompt unless Cam accepts them. Producing a template or prompt does not execute its contents.

## 1. General prompt
Core: request and desired result.
Optional: recipient, context, fixed details, exclusions, format, success criteria, and clarification boundary.

```text
[Recipient, if useful]
Please [request] so that [desired result].
Context: [relevant supplied facts].
Preserve: [fixed details].
Scope / exclusions: [boundaries].
Return: [format and appropriate level of detail].
Success means: [observable outcome].
If [material uncertainty] remains unresolved, ask before deciding.
```

## 2. Architect request
Core: desired outcome and request for planning.
Optional: context, constraints, protected material, unresolved design questions, level of detail, and handoff format.
Planning-only boundary applies unless Cam explicitly defines a different authorised scope.

```text
Architect, design a plan for [desired outcome].
Existing context: [verified project and source references].
Preserve: [locked requirements / existing material].
Constraints: [scope, tools, resources, or limits actually known].
Resolve or identify these design questions: [questions].
Return [an appropriately sized plan / staged approach / implementation handoff]
with relevant dependencies, risks, unresolved decisions, and success criteria.
This request is for planning only. Do not implement project changes or treat
the proposed handoff as Cam's approval to execute it.
```

## 3. Request to Cam’s chosen builder
Core: genuinely authorised goal, implementation scope, deliverable, and success check.
Optional: exact project paths, inputs, detailed implementation requirements, output destination, verification method, and task-specific stop conditions. Include them when necessary for safe, usable instructions.
Use only when Cam has actually requested implementation; otherwise draft a request for a proposal without asserting approval.

```text
[Bezalel, Architect, or the builder Cam selects], implement [Cam's authorised goal].
Authorised scope: [exact requested changes].
Existing project / inputs: [supplied or verified sources].
Deliverable / destination: [requested artifact and known destination].
Preserve: [originals, locked details, unrelated behaviour and material].
Implementation requirements: [Cam's requirements or an approved plan].
Verify: [relevant checks].
Success means: [observable completion criteria].
Stop and report if [missing material decision, source, permission, or conflict].
Report what changed, the actual deliverable, checks performed, and limitations.
Do not broaden the approved task.
```

## 4. Codex / coding request
Core: goal, existing context, authorised scope, and success criteria.
Optional: verified paths, supplied implementation approach, protected details, environment facts, check commands, destination, and stop conditions.
Use task-appropriate verification; do not invent commands, test results, access, or approvals.

```text
In [known existing project/context], [requested coding task].
Authorised scope: [what Cam requested].
Inspect relevant existing source before changing it.
Preserve: [locked behaviour, designs, assets, APIs, and unrelated files].
Requirements: [concrete requested behaviour; approved approach if supplied].
Known files / paths: [verified or explicitly supplied values].
Verify with [relevant existing checks or specified acceptance behaviour].
Success means: [expected result].
Stop for clarification if [material uncertainty or unapproved scope change].
Return a concise report of changes, verification, and remaining limitations.
```

## 5. Image-generation request
Core: subject and desired image, including supplied identity/canon constraints.
Optional: references, composition, camera, pose/action, wardrobe, environment, lighting, materials, continuity, negative requirements, dimensions, and format. Include only what matters.
Do not invent character canon, reference availability, or unsupported tool controls.

```text
Create [desired image] featuring [subject].
Identity / reference source: [supplied authoritative reference or canon].
Preserve exactly: [locked physical and visual details].
Composition / camera: [requested framing and perspective].
Pose / action: [requested action].
Wardrobe: [requested clothing].
Environment: [setting].
Lighting / materials: [relevant visual requirements].
Continuity: [details that must remain consistent].
Avoid: [useful explicit negative constraints].
Output: [requested dimensions / format if supported and known].
```

## 6. Agent-creation request
Core: Cam's requested agent, purpose, scope of creation, role, boundaries, and authority.
Optional: strengths, personality detail, relationships, exact files/location, memory structure, and startup details where not yet decided. Identify material gaps instead of inventing permission or established identity.
Use only for agent creation Cam requests. If the request is design-only, replace implementation instructions with an explicit design-only boundary.

```text
[Recipient], [design only / create, as explicitly requested by Cam] [agent].
Purpose: [real need within The Castle].
Existing material: [known sources to inspect and preserve].
Identity / role / strengths: [established details and explicitly open choices].
Responsibilities: [requested functions].
Boundaries / authority: [allowed actions and prohibited assumptions].
Relationships: [documented or requested relationships with Cam and agents].
Memory discipline: [what may be retained, source ownership, approval rules].
Authoritative files / location: [Cam's requested or verified structure].
Startup / recovery: [required source-reading behaviour].
Deliverable and success check: [requested result and verification].
Do not invent additional roles, overwrite surviving definitions, or execute
anything beyond the creation/design scope Cam actually authorised.
```

## 7. Creative specification
Core: intended experience, requested deliverable, and locked creative direction.
Optional: references, medium-specific details, technical constraints, destination, versioning, verification, and open decisions. State whether Cam wants a specification only or production by the recipient.

```text
[Draft a specification / produce the explicitly authorised deliverable] for
[visual, game, audio, character, or design request].
Creative intent: [Cam's original direction in faithful language].
Concrete requirements: [observable qualities expressing that intent].
Locked details / references: [approved source material and fixed choices].
Permitted creative decisions: [choices Cam actually leaves open].
Scope / exclusions: [boundaries].
Deliverable: [format, dimensions, duration, or destination when relevant].
Preservation: [originals and existing concepts that must remain intact].
Verification / success: [technical checks and creative review criteria].
Open decisions: [material uncertainties to resolve rather than invent].
Do not substitute a different creative direction.
```

## 8. New-agent skill & hardlink registration request
Core: canonical skill path in `C:\Users\cam2t\Documents\AGENT SKILLS`, role boundaries, and NTFS hardlink sync into Antigravity's workspace and global skill directories.
Optional: startup reading order, surface folder path, protected files, and command/permission guardrails.
Drafting or running this prompt requires Cam's explicit approval to create a new agent; do not propose unnecessary roles merely to enlarge The Castle.

```text
Create a new The Castle skill at "C:\Users\cam2t\Documents\AGENT SKILLS\[new-agent-name]\SKILL.md" with valid YAML frontmatter (name and description) and clear role boundaries for [role-description].

Context & rules:
- Keep "C:\Users\cam2t\Documents\AGENT SKILLS" as the single master directory; do not move files or create directory junctions or shortcuts.
- Preserve existing The Castle governance (AGENTS.md, EXPERTS.md, GEMINI.md) and do not route work to retired agents (Builder, Builder V2, Allie, Amy, Jester).
- Startup reading / surface folder (if applicable): [verified surface path or N/A].

After writing SKILL.md, run this PowerShell 7 command to hardlink it into Antigravity's workspace and global skill folders without creating duplicate copies:

pwsh -NoProfile -Command "& { $src='C:\Users\cam2t\Documents\AGENT SKILLS'; foreach ($dst in @('C:\Users\cam2t\Documents\The Castle\.agents\skills','C:\Users\cam2t\.gemini\config\skills')) { Get-ChildItem -LiteralPath $src -Directory | ForEach-Object { $f=Join-Path $_.FullName 'SKILL.md'; $d=Join-Path $dst $_.Name; $t=Join-Path $d 'SKILL.md'; if ((Test-Path -LiteralPath $f) -and -not (Test-Path -LiteralPath $t)) { New-Item -ItemType Directory -Path $d -Force | Out-Null; New-Item -ItemType HardLink -Path $t -Target $f | Out-Null } } }; Write-Host '[OK] Synced new skill hardlinks.' }"

Report the created SKILL.md path and hardlink status, then stop so Antigravity can be restarted to load /[new-agent-name].
```
