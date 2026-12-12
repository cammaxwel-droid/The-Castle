---
name: agent-self-reflect
description: Run a bounded local two-pass drafting and critique loop over a supplied prompt, brief, or text draft for peer review and iterative revision.
---

# Agent Self-Reflect

Run a bounded, structured self-review and revision pass on a prompt, brief, or text draft so weaknesses are caught before finalizing.

## When to Use
- Use when Cam asks for Author-to-Author review, agent self-reflection, critique-and-revise passes, or tightening a draft before sending or executing it.
- Do not use to silently overwrite project files, send external messages, or expand task scope beyond what Cam asked to review.

## Bounded Review Loop
1. **Capture the target:** Identify the exact draft, brief, or prompt to review, along with Cam's goal, constraints, and what must stay unchanged.
2. **Pass 1 — Draft / Baseline:** Produce or isolate the current draft without inventing unrequested features or extra tasks.
3. **Pass 2 — Critique:** Check the draft for clarity, gaps, contradictions, scope drift, tone mismatches, and unverified claims. Separate confirmed facts from assumptions or open questions.
4. **Revise (bounded):** Apply targeted improvements that address the specific critique findings. Keep changes clean and traceable; stop once the agreed revision cap is reached or Cam is satisfied.

## Model & Tool Neutrality
- Do not hardcode a specific commercial model vendor or CLI UI into the review rules. Work with whatever model and tools are active in the session or local scripts.
- Keep `SKILL.md` concise; consult `references/local-operation.md` or `assets/session.json` only when local script/session behavior is directly needed.
- Respect Cam's approval boundaries: treat a reviewed or revised draft as a proposal unless Cam explicitly authorizes applying or executing it.

## Output Format
- Present the **Critique Findings** clearly (grouped by severity or issue type).
- Present the **Revised Draft** cleanly so it is easy to read and copy.
- Note any **Open Questions** or **Assumptions** that could change the result.
