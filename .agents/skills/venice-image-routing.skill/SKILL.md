---
name: venice-image-routing
description: Generate uncensored images via Venice AI and save to C:\Users\cam2t\Downloads by default, other direcotores when requested, or the AUTO-PSYCHO SDK path when working on AUTO-PSYCHO.
---

# Venice Image Routing

## Rules
- Never use OpenAI models or OpenAI-compatible image routes.
- Default output directory: `C:\Users\cam2t\Downloads`
- If Cam asks to save to other directories, save to the supplies directory or request one from Cam if none has been supplied.
- If working inside an SDK: use the configured SDK output path configured for that SDK.

## Steps
1. Pick the target folder from the rules above.
2. Call `venice-media_generate` with `prompt`, `model`, and `outDir`.
3. Return only the saved file path and model used.