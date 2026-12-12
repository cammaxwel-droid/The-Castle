# Verification — Working with Cam

> Historical record of the initial review build. Cam subsequently approved and adopted Edition 01 on 13 November 2026. See [ADOPTION.md](ADOPTION.md) for the current startup requirement and adoption checks. The pending-acceptance and package-only scope statements below describe the earlier build, not the later authorised startup changes.

**13 November 2026 · 51 focused checks passed · for Cam’s review**

The private briefing and matching agent guide are generated from one content source. The quick-read body is 268 words, with a short introduction above it. All five parts contain deeper material, examples and source notes.

## Passed

| Area | Evidence |
| --- | --- |
| Content consistency | All five sections, overview text, evidence labels, project teaching text and captions appear in both HTML and Markdown. Both carry the same source fingerprint. Rebuilding is deterministic. |
| Source and preference review | Confirmed preferences map to Cam’s approved plan or current working instructions. The A-POC application, sample responses and delivery sequence remain interpretations/examples. See `PREFERENCE_AUDIT.md`. |
| Offline opening | Opened the actual `file:///` page in an isolated, headless instance of the installed Microsoft Edge. No server was used. No HTTP(S) requests were attempted; the page’s connection policy also blocks runtime network calls. |
| Navigation and details | All five destinations, quick-read view, active navigation, heading focus, browser back/forward, direct links, individual disclosures and expand/collapse controls passed. Malformed hashes fall back to the overview. |
| Search | Case-insensitive search, folded content, result navigation, matching text, empty/no-result states, clearing, special characters and keyboard operation passed. |
| Copying | Successful clipboard API requests received the exact quick brief and builder brief. Denied and unavailable API paths opened the exact selectable fallback. Selection and focus return passed. These tests used controlled clipboard stubs and did not alter Cam’s OS clipboard. |
| Preparation checklist | Check, reset and reload behaviour passed. The completed state continues to say “no permission granted”; no persistent state or work launch occurs. |
| Keyboard and sources | Navigation by Enter, disclosures by Space, visible focus, search shortcut, Tab, Escape, dialog focus return, source filtering and full source list passed. |
| Layout | All five parts checked at 1366 × 768, 1024 × 680, 390 × 844 and 320 × 640. No horizontal page overflow. Search remains available while scrolling. |
| Enlarged reading | 200% root text size at 390 pixels and 200% zoom-equivalent reflow at a 683 × 384 CSS viewport passed. The latter simulates the available layout width, rather than operating the browser’s zoom menu. |
| Colour and motion | All tested text/accent colours against the four theme surfaces exceed 4.5:1; minimum measured ratio is **6.32:1**. Reduced-motion mode disables transitions, entry animation and smooth scrolling. Default section entry is 220 ms. |
| Progressive reading | With JavaScript disabled, all five parts, native detail panels and the selectable brief remain readable. The Markdown guide supplies all expanded material and sources. |
| Image fidelity | Exactly two project images. Both copies match the original SHA-256 hashes and dimensions: ThunderCut 1920 × 1080; Toolkit 1280 × 810. Images display in full without cropping or pixel edits. |
| Preservation | All 18 protected baseline files outside the package remain byte-for-byte unchanged. Root short Git status matches the preflight. All authored project files and copied assets are confined to the new package. |

## Visual review

On 13 November 2026 the final desktop overview, the desktop Vision & Taste section with equal project cards, the narrow overview and project layout, and the zoom-equivalent viewport were reviewed. Headings, reading order, line lengths, image contents and captions were checked. A mobile title-spacing issue and access to search while scrolling were corrected, followed by a passing final check. Enlarged text was checked again after the header adjustment.

On 26 November 2026 Cam directed that the two guide image copies and all five verification screenshots be deleted. They were removed to the Windows Recycle Bin. This report no longer links to those files; the underlying original source images remain at their recorded paths outside the guide package, and the example captions still carry the evidence limits.

## Limits and review boundary

- Cam’s creative acceptance is pending. Adoption, startup integration, installation and publication were not performed.
- Clipboard success and failure paths were tested at the browser API boundary. A native copy/paste into another Windows app was not performed; the manual selection fallback is available regardless.
- Checks used installed Edge. Other browsers and a live screen reader were not exercised. Keyboard access, labels, focus, contrast and reflow were checked directly; no broad accessibility certification is claimed.
- The page does not execute ThunderCut or Toolkit, and their original validation was not rerun. Their images and records are evidence with the limits stated in the captions and sources.
- The workspace contains pre-existing untracked work. The preservation check compares 18 named files and root short Git status; it is not an exhaustive hash audit of every unrelated workspace file. No authored changes were made outside the package.

## Evidence and maintenance

- `content-checks.json`: 25 static/content/image/preservation checks, source fingerprint and asset hashes.
- `browser-checks.json`: 26 browser checks and their results, including the clipboard testing boundary.
- `preservation-before.json`: pre-edit hashes of the protected existing files.
- `scope-checks.json`: preflight/final Git status comparison and exact write scope.
- `PREFERENCE_AUDIT.md`: statement-to-source review.

To rebuild and recheck content using the existing Python installation:

```powershell
Set-Location -LiteralPath 'C:\Users\cam2t\Documents\The Castle\PROJECTS\WORKING_WITH_CAM'
python build.py
python verification/check_content.py
```

`verification/browser-checks.cjs` uses the already installed Edge and bundled Playwright. It needs no install. If the bundled runtime moves, supply its existing Playwright path through `CAM_PLAYWRIGHT_PATH` before running the script. Reading the delivered page needs neither Python nor Playwright.

**Next action: Cam reviews the interactive menu and decides whether the content and experience are right.**
