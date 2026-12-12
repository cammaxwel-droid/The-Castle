# Working with Cam — The Builder’s Menu

**Approved edition 01 · accepted and adopted by Cam on 13 November 2026**

Open **[index.html](index.html)** in Edge, Chrome or another current browser. Double-clicking the file is enough. There is no server, account, installation, paid service, telemetry or network dependency. Keep the `assets` folder beside the page.

Agents can read **[BUILDER_GUIDE.md](BUILDER_GUIDE.md)** directly. It contains the same five parts, examples, builder brief and source notes, with all detail expanded.

The guide is required startup reading for all current and future builders.
Follow the [shared reading requirement](../../AGENTS.md#required-reading-for-builders).
It covers checking the edition, applying the guidance to the task, recovering it
after context loss, and providing access to builders outside The Castle.

## Using the menu

- Begin with the two-minute brief. The five numbered links open the deeper sections.
- Use **Search the guide**, or press `/` outside a text field. Tab through results and press Enter. Escape closes the search.
- Expand individual detail panels or use **Expand all detail** for a section.
- **Source notes** explains the evidence. The external A-POC reference only uses the internet if you choose to open it. Local source links refer to Cam’s laptop; moving the package does not move those original files.
- **Copy quick brief** and **Copy brief** use the browser clipboard when available. If unavailable or denied, a dialog supplies selectable text. The builder brief is always directly selectable; use Ctrl+C, or Command+C on Mac.
- The preparation checklist resets on reload. It records no persistent state, grants no permissions and starts no work.
- The page respects the system’s reduced-motion preference. Without JavaScript, all sections and native detail panels remain readable; the Markdown guide includes the source notes.

## One content source

Edit `src/content.json`, then rebuild the HTML and Markdown together:

```powershell
Set-Location -LiteralPath 'C:\Users\cam2t\Documents\The Castle\PROJECTS\WORKING_WITH_CAM'
python build.py
```

The builder uses only the Python standard library. Reading the finished briefing needs no Python. Do not edit the generated outputs independently; their content fingerprint identifies the source used for both.

| File | Purpose |
| --- | --- |
| `index.html` | Generated local-browser edition; keep it beside `assets/` |
| `BUILDER_GUIDE.md` | Generated full-text agent edition |
| `src/content.json` | Shared editorial content, examples, labels and source notes |
| `src/page.html` | Local HTML template |
| `src/style.css` | Responsive presentation and reduced-motion rules |
| `src/app.js` | Navigation, disclosures, search, source notes and copying |
| `build.py` | Deterministic HTML and Markdown generation |
| `assets/` | Two byte-for-byte copies of the supplied project evidence |
| `verification/` | Preservation baseline, focused checks and review evidence |
| `checkpoints/` | Retained before-adoption recovery material, not the current edition |

The project remains at `The Castle/PROJECTS/WORKING_WITH_CAM`. Its current folder
map was checked on 17 November 2026. [All projects](../README.md) lists the
other project folders currently present in this workspace.

## Status and boundaries

Cam approved this edition and explicitly authorised making it required startup
reading on 13 November 2026. The adoption record documents the Codex-era
instructions and entrypoints updated at that time.

OpenCode now loads the same approved guide through its global Cam
instructions, [The Castle's shared instructions](../../AGENTS.md#required-reading-for-builders)
and the applicable [native agent profiles](../../.opencode/agents/).
This is a host-startup update, not a new guide edition. Existing task, role
and release permissions still govern. Publication was not requested.

Already-open chats need to load the updated startup instructions before their next task or normal resumption. No running builder was interrupted or messaged, and no claim is made that every existing chat has already read the guide.

ThunderCut’s image is a historical **1.1.3 verification capture**. Toolkit’s image is a **compiled, off-screen layout render**, not a live screenshot. Their individual visual languages and operating rules remain project-specific.

See **[verification/ADOPTION.md](verification/ADOPTION.md)** for the adoption record, changed paths and checks. The earlier **[verification/REPORT.md](verification/REPORT.md)** records the initial technical review.
