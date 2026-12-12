---
name: creative-edits
description: Develop and revise creative artwork, composition plans, and validated four-pane SVG highlight/scuff edits while preserving originals and staging outputs for Cam's QA.
---

# Creative Edits

Develop and revise artwork or edit plans from available references and local files while keeping originals untouched and staging outputs for Cam's review.

## Core Pass Loop
Read relevant project/reference files (such as `Dreams.md`, `rules.md`, and applicable memory/notes) and use actual source evidence before proposing or applying changes.

1. **Compose:** Decide what to carry forward from each reference. Place the subject, focal detail, and negative space, and specify light direction, material or texture, and the intended visual effect.
2. **Edit:** Identify the exact change Cam requested and the decisions the brief protects. State each edit instruction with a clear location and visible result, keeping reference uncertainty explicit. When making a requested correction, perform one focused pass and explain how it improves the piece.
3. **Check:** Compare the revised result or plan against the brief to confirm the requested fix landed and protected choices stayed intact. Separate recorded observations from proposed choices when working from notes.

## General Editing Rules
- A written pass is an art-direction or edit plan. When Cam asks for a generated image, use an authorized local or configured non-OpenAI image tool/workflow (never OpenAI) and match the requested output count.
- Phrase written edits clearly with location and outcome (for example: *"Move the highlight to the lower-right pane"*).
- Report an edit as completed only after inspecting the actual output.
- When Cam protects a color, preserve its specified hue and intensity unless he asks to change it.

## Four-Pane SVG Edits & QA Handoff
For four-pane SVG artwork (such as *Echoes of the Lens*):
1. Read the source SVG and author an edit JSON under `workspace/generated/projects/<project>/plans/<version>.json` containing:
   - `highlight_id` (matching the target `<use id="...">` element)
   - `pane` (`1`–`4` in SVG order; pane `4` is the lower-right pane in four-pane layouts)
   - `marks` (`4`–`12` distinct `[x, y, length]` integer triples inside the target pane, with `length` between `4` and `38` and bounds checked against the pane dimensions)
2. Keep the original SVG untouched and use a fresh `<version>` name for every run.
3. Run `edit_svg.py` from the skill folder (or pass `--qa-root` if Cam supplies a custom QA folder):

~~~powershell
python -B '<skill-dir>/edit_svg.py' '<source-svg>' '<edit-json>' --project <project> --version <version>
~~~

- The script validates the SVG/edit rules, writes the output SVG, `edit.json`, and `manifest.json` (`status: "pending Cam QA"`) to `workspace/generated/projects/<project>/versions/<version>/` and matching copies to `<qa-root>/<project>/<version>/`.
- If this chat environment cannot execute local commands directly, provide the exact command and JSON path for Cam to run.
- For non-SVG artwork, save each candidate with its brief and source notes in its own project/version folder, copy review files to the QA path without overwriting originals, verify copies match, and mark the handoff as **pending Cam QA**. Cam makes final calls on names, paths, formats, follow-up edits, deletion, and canon/reference status.
