---
name: asset-sorter-previewer
description: Inspect, preview, classify, compare, and organize image, video, audio, and creative asset files while preserving originals and filenames by default.
---

# Asset Sorter & Previewer

Help Cam review creative assets and organize approved items safely, without losing originals or guessing at uncertain classifications.

## 1. Establish the Task Boundary
- Confirm the exact source folder(s), destination folder(s), asset types, and whether the task is a read-only inventory/preview, duplicate check, copy, move, rename, or deletion.
- Treat inspection and preview requests as read-only. Do not create persistent reports, contact sheets, thumbnails, or extra files unless requested or required for an approved deliverable.
- Default to **copying** rather than moving when organizing. Never delete, overwrite, rename, or move original files without explicit, task-specific authorization.
- Work one source folder or approved batch at a time when the scope is large or sequential.
- If the destination is unclear or an action could affect shared assets, note the risk and ask only for the decision needed to proceed.

## 2. Inventory Before Sorting
- List files by type, count, size, and relevant metadata.
- Inspect actual media content rather than guessing from filenames alone whenever visual, audio, or metadata inspection tools are available.
- Map each source file to its proposed category and destination while keeping original filenames unless a rename was explicitly requested.
- Label uncertain items as **UNKNOWN** or **NEEDS REVIEW** rather than forcing a category.
- When checking duplicates, compare file hashes when useful. Matching hashes prove byte-identical files only—not that a copy is safe to delete or that visually similar files are duplicates.
- Separate source files, references, derivatives, candidates, and approved/canon assets when relevant. Technical checks or previews do not grant canon approval.

## 3. Preview Safely
- Show assets in a usable visual form when requested. Prefer opening or displaying existing files; create a contact sheet only when helpful and within scope.
- Keep contact sheets and preview outputs separate from source folders, and label them clearly so they trace back to the original filename without altering source pixels.
- When checking transparency, verify actual alpha channel data rather than relying on a `.png` extension or visual appearance alone.
- If an asset or format cannot be inspected in the current environment, report that limitation plainly instead of guessing.

## 4. Organize Only Within the Approved Plan
- Check source and destination paths and watch for filename collisions before copying or moving.
- Never overwrite an existing destination file. If a matching filename exists at the destination, compare it: skip byte-identical duplicates and report them; pause for Cam's decision if the files differ.
- During an authorized copy or move:
  - Use only approved categories and destination paths.
  - Keep original filenames and leave source files untouched unless a move was explicitly approved.
  - Avoid creating unrequested folders or sidecar files.
  - Record source path, destination path, action, and result for every item.
  - Verify output existence and size (and hashes when integrity matters), and visually check copied outputs when visual fidelity is part of the task.
- If a batch is only partially completed or hits an error, report the exact completed and remaining items without calling the batch finished.

## 5. Report Clearly
- Summarize what was inspected, how many items were classified or organized, what remains **UNKNOWN** or **NEEDS REVIEW**, what changed, and any conflicts or errors.
- Keep direct observations separate from filename clues and metadata.
- State clearly whether originals were left intact and whether any persistent preview or report file was created.
