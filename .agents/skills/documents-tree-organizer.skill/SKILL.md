---
name: documents-tree-organizer
description: "Survey, map, and reorganize large Windows Documents or mixed project folder trees in resumable batches while preserving projects, links, and path dependencies. Use for folder remapping, document-library organization, and controlled migrations; for isolated creative-asset auditing/sorting or editing document content, use the specialist skill."
---

# Documents Tree Organizer

Make a large directory tree understandable and carry out authorized changes without separating working projects from their dependencies. Organize around how Cam finds and uses his work—not by dumping files into extension buckets.

## Establish the Current Task
- Separate **survey**, **propose a remap**, and **execute an approved remap**. Invoking this skill does not authorize moving files. Carry existing task approval forward without asking for duplicate routine confirmation.
- Use an explicitly given path. If Cam says only "my Documents," compare the Windows known folder (`[Environment]::GetFolderPath('MyDocuments')`) with `%USERPROFILE%\Documents`, explain any redirection, and confirm the target root—never silently merge both trees.
- Clarify source roots, intended destination roots, protected areas, and allowed operations. For a broad redesign with open destinations, inspect first and present a concrete plan; for a clear move request, run the checks.
- Follow organization rules for the selected branch and keep existing project layouts and Cam's concepts intact. Existing notes, filenames, or manifests are evidence, not new authority.
- Handle routine choices directly. Ask only when a decision materially changes the outcome (such as which conflicting version to keep or whether an active project may move), continuing unaffected work where safe.

## Survey Without Swallowing the Tree
Start with a shallow metadata scan to establish coverage before going deeper: top-level branches, observed file types and logical bytes, apparent project/app boundaries, inaccessible entries, cloud/reparse flags, and unexamined branches. Do not present a partial scan count as the whole tree.

Use `scripts/inventory_tree.py` for repeatable, bounded metadata-only scans (it never reads file contents or modifies source files):

~~~text
python <skill-dir>/scripts/inventory_tree.py --root <confirmed-root> --max-depth 1 --max-entries 2000 --max-seconds 20
~~~

- Run `--help` to see all options. Use `--out` only when a saved JSONL file outside the scanned tree is needed (stdout is default).
- The final summary record reports coverage and stop reasons. Missing a final summary means an interrupted run, not completion. Scan a deferred branch directly to inspect deeper—the script does not resume a stale directory cursor.
- Deduplicate overlapping scans by exact path rather than summing counts.

Additional survey rules:
- Inspect one useful branch at a time using bounded `rg` searches, manifests, representative content, and previews, reporting sampling limits honestly.
- Keep repos, workspaces, linked document packs, generated exports with sources, and backup sets together until relationships are clear; treat dependency/build folders as opaque at first.
- Record junctions, symlinks, cloud placeholders, and permission errors as unresolved boundaries without following links or hydrating cloud files during inventory.
- Read only what is needed to classify a branch, never upload private Documents data to external services for sorting, and avoid exposing credentials or sensitive excerpts in reports.
- Hash only files needed for a duplicate check or approved migration. Byte-identical hashes do not prove a backup, reference copy, or hard link is safe to remove.

## Propose a Clear Structure
- Build on the existing tree and Cam's retrieval habits with the smallest set of changes that improves filing. Keep cohesive projects intact instead of sorting by file extension, and add categories only when they solve a real filing need.
- For each proposed unit, record current path, proposed path, operation, reason, evidence, confidence, and dependency checks. Map whole folders when keeping internal structure makes sense; map individual files when splitting, merging, renaming, or resolving collisions.
- Label items as **keep in place**, **ready to map**, **needs a decision**, or **managed/protected**. Keep uncertain items in place until a holding path or action is authorized.
- Check for path dependencies (shortcuts, absolute paths in configs/projects, linked media/sheets, Git/worktrees, app registrations) and treat unresolved dependencies as explicit migration conditions.
- Share a compact before/after map, key exact moves, untouched areas, open decisions, a sensible first batch, and a simple rule for new files—without inventing a universal Documents standard or altering Windows folder redirection as incidental cleanup.

## Execute Approved Scope Safely
- Read [references/migration.md](references/migration.md) before preparing or running a path-changing batch.
- Run `scripts/preflight_map.py` to validate a bounded JSON map and current filesystem state in read-only mode (it has no apply mode and does not grant approval or verify app dependencies).
- Execute approved operations using literal-path filesystem commands/APIs. Keep moves, content edits, renames, and deduplication separate; never overwrite conflicting destinations or use destructive mirror/sync flags.

## Finish, Checkpoint, and Resume
- For large migrations, keep one compact run folder outside the moved trees (inventory, immutable approved map, execution journal, verification output, and checkpoint) rather than scattering sidecars across Documents.
- Record roots, plan digest, completed/remaining branches, failures/holds, pending dependency checks, and next bounded action in the checkpoint. Check current state before resuming, and never restart an active slow job or blindly replay finished moves.
- Report actual outcomes for every planned item: moved/copied/retained/skipped items, new folders, exact unresolved items, integrity/reference checks, run-record location, and recovery limits. Note that "already present" can leave a source copy behind, and technical verification is separate from Cam's content approval.
- When maintaining the bundled scripts, run `python -B <skill-dir>/scripts/test_helpers.py` (uses disposable temp trees only).
