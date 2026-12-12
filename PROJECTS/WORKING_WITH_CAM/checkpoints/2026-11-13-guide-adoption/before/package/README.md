# Working with Cam — The Builder’s Menu

**Review edition · 13 November 2026 · for Cam’s review**

Open **[index.html](index.html)** in Edge, Chrome or another current browser. Double-clicking the file is enough. There is no server, account, installation, paid service, telemetry or network dependency. Keep the `assets` folder beside the page.

Agents can read **[BUILDER_GUIDE.md](BUILDER_GUIDE.md)** directly. It contains the same five parts, examples, builder brief and source notes, with all detail expanded.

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
| `src/content.json` | Shared editorial content, examples, labels and source notes |
| `src/page.html` | Local HTML template |
| `src/style.css` | Responsive presentation and reduced-motion rules |
| `src/app.js` | Navigation, disclosures, search, source notes and copying |
| `build.py` | Deterministic HTML and Markdown generation |
| `assets/` | Two byte-for-byte copies of the supplied project evidence |
| `verification/` | Preservation baseline, focused checks and review evidence |

## Status and boundaries

This is a standalone candidate for Cam’s review. Creating it does not adopt it as a builder instruction, integrate it into startup, change any agent’s identity or authority, or authorise publication.

ThunderCut’s image is a historical **1.1.3 verification capture**. Toolkit’s image is a **compiled, off-screen layout render**, not a live screenshot. Their individual visual languages and operating rules remain project-specific.

See **[verification/REPORT.md](verification/REPORT.md)** for checks performed and remaining review limits.
