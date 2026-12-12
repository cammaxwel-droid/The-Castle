---
name: creative-asset-audit
description: Audit supplied raster images and GIFs for dimensions, real transparency, exact duplicates, edge clipping or glow risks, animation timing, and consistency with supplied canon references while preserving originals.
---

# Creative Asset Audit

Inspect only the assets and canon references placed in scope. Preserve originals: do not edit, re-encode, rename, move, delete, generate, or replace assets unless separately requested.

## Deterministic Metadata Check
- Use `scripts/inspect-assets.ps1` in PowerShell where `System.Drawing.Common` or `System.Drawing` is available.
- It reports dimensions, format, actual pixel transparency, visible pixels touching each edge, exact SHA-256 duplicates, GIF frame delays, total duration, and loop count.
- Note: `scripts/inspect-assets.py` and `scripts/inspect-assets-script-as-md.md` in this folder contain PowerShell script syntax rather than Python or Markdown documentation—run `scripts/inspect-assets.ps1` with PowerShell rather than executing `.py` with Python.
- If the helper cannot decode a format, report that limitation instead of substituting a conversion.

## Visual & Reference Inspection
- Visually inspect supplied assets at a useful scale when visual tools are available.
- For animated GIFs, inspect timing metadata and as many frames as available tools expose.
- Treat visible pixels touching an edge as a review lead, not automatic proof of clipping. Confirm clipping or a cut-off glow only when pixel evidence and intended continuation or canon references support it.
- Compare against supplied canon references for silhouette, proportions, palette, shading, pattern, texture, framing, and identity details. If no canon reference is supplied or a reference cannot be opened, mark that comparison **untested**—do not search for or invent a substitute.

## Report Order
Report findings in this exact order:
1. **Confirmed problems:** objective defects backed by metadata or visible evidence, with exact paths.
2. **Subjective observations:** style, balance, polish, or canon-fit judgments that remain interpretive.
3. **Passed checks:** properties actually verified.
4. **Untested:** unavailable frames, formats, references, or checks.

Report exact byte-for-byte duplicates as confirmed, and label visually similar or near-duplicate files as observations unless deterministic comparison proves equivalence.
