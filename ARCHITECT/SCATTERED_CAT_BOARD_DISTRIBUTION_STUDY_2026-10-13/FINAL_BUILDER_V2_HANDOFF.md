# Scattered Cat — Builder V2 handoff after board-distribution review

**Date:** 2026-10-13. **Status:** Ready for Builder V2's isolated implementation and verification. Cam approved the Cat Scratch, Cat Tower, Minor and Catwalk award schedule in the latest annotated reply, then asked Architect to send the handoff after review. This handoff does not claim a finished game or certified RTP.

## Baseline and scope

Start from the accepted 1.0.9 source at `C:\Users\cam2t\Documents\The Castle\PROJECTS\SCATTERED_CAT\game-v01\builds\cat-top25-grand-review-v01\src`. Keep the accepted EXE, installed/desktop copies, and the stopped, partial `cat-top50-tower-design-review-v01` source intact. Build the revised game in a separately named review folder. Do not reuse the partial review as a verified baseline.

Preserve the 3×3 board, 1% Wild roll, existing RNG algorithm and two-draws-per-generated-cell contract. Remove yarn symbols, collection, feature and related presentation completely. Apply these **conditional rank weights after a cell fails its Wild roll**:

| Generated cell | Rank 1 | Rank 2 | Rank 3 | Rank 4 | Rank 5 |
|---|---:|---:|---:|---:|---:|
| Opening board | 26.5% | 26.5% | 26.5% | 20.5% | 0% |
| Refill | 17% | 17% | 17% | 17% | 32% |

Apply the rank threshold to the existing second draw. Do not alter the Wild draw, add rejection sampling, secretly suppress a feature, or use a different outcome stream to force the return.

## Exact awards and routes

- Keep ordinary merges at 6/14/28/56 cents per extra cat at $1 bet, scaling at $1/$2/$5/$10. Keep opening Major at 250× bet and both existing Grand routes at 25,000× bet ($250,000 at $10). Opening jackpots retain priority and replace their opening spin's ordinary merge award. Preserve Split Reality at ten free spins, 7% Rank-4 land chance per unlocked cell per spin, 8× bet per newly locked cell, and the all-18-lock Grand. Preserve All/Half Gamble and Auto feature stops.
- The **first 20** exact third-merge Rank-4→5 line IDs from `C:\Users\cam2t\Documents\The Castle\PROJECTS\SCATTERED_CAT\game-v01\audits\SCATTERED_CAT_MERGE_LINES_10M_v01.csv` continue to trigger Split Reality. The **next five**, formerly Nine Lives, trigger **Cat Scratch**. The **next 25** trigger **Catwalk**. Use the exact 3×3 masks, including participating Wilds; do not treat rotations as interchangeable or add a fallback trigger. Other line IDs retain ordinary merge payouts only. The top-25 accepted routes are also in `cat-bonus-model.js`.
- Cat Scratch presents three covered patches for one player choice. Its extra prize schedule, determined independently of timing: **0× 35%, 2× 35%, 5× 20%, 10× 9%, Minor 25× 1%**.
- Catwalk selects ranks 1–4 uniformly. On the resolved 3×3 board, pay **0.5× bet per cell matching that rank**, with Wilds matching. Show the count by three row sweeps. Zero extra pay is possible; Catwalk has no jackpot.
- Cat Tower is a **separate, disjoint** trigger: the first merge is Rank-4→5 with at least six connected cells, excluding opening jackpot spins. It replaces the yarn feature. Present three covered, equal-odds levels. The player selects a level; reveal only that level's precommitted prize, with the same distribution at all three levels: **0× 40%, 1× 30%, 3× 20%, 8× 9%, Minor 25× 1%**. The choice, reveal timing and skip controls must not change a precommitted outcome. Use existing art or clear temporary graphics without stretching or redesigning existing supplied assets.
- **Minor is the newly named 25×-bet award** from Cat Scratch and Cat Tower. The approved new schedules are extra to normal merge pay. Do not retune protected awards to meet a return target.

## Design-review evidence

The Architect study is at `C:\Users\cam2t\Documents\The Castle\ARCHITECT\SCATTERED_CAT_BOARD_DISTRIBUTION_STUDY_2026-10-13`. It reads the accepted model and injects only the conditional rank thresholds in memory. `proposed-awards.json` preserves the exact schedule as evaluated; its historical label says proposal because the file predates Cam's approval. The approval above supersedes that label without changing the evidence file or its hash.

| Run | Spins | Sampled return before Gamble | Hybrid rare-event estimate | Coverage |
|---|---:|---:|---:|---|
| Initial full run | 10,000,000 | 90.683220% | 90.643028% | All 50 routes; six opening Grands |
| Disjoint holdout, spin indices 10m–12m | 2,000,000 | 89.341067% | 90.751077% | All 50 routes; zero opening Grands |

Both hybrid estimates are below Cam's 92% preference across all four bet sizes. The holdout sampled result is lower because its two-million-spin segment saw no opening Grand (about 1.17 were expected). The hybrid uses modeled rare probabilities and observed nonrare payouts. These are **design-stage simulations, not certified RTP or a packaged-game result**. The raw records are `evidence/final-proposal-10000000.json` and `evidence/holdout-2000000.json`. The runners are `runner-v02.cjs` and `runner-v03-holdout.cjs`. Both Scratch and Tower prize weights total 10,000; holdout counts reconcile to all 50 exact routes. Accepted source/EXE preservation was rechecked: 138 hashes, zero mismatches.

## Builder verification and return gate

Produce a distinct portable Windows review EXE with its own app identity and user-data directory. Test all 512 opening masks; exact top-50 routing; opening jackpot priority; first/third-merge separation; all three Cat Tower choices; precommitment; zero/minor outcomes; payout and credit settlement; Gamble All/Half after positive ordinary and bonus wins; Spin/Space; Auto stops; and windowed/compact visual behavior. Preserve the agreed Cat artwork and layout. Do not edit Brain or Rat.

Run at least **10 million reproducible paid spins against the integrated review build**. Record seeds, exact build and source hashes, opening/refill/wild distributions, route/bonus/jackpot counts, award components and before-Gamble returns at all four bets. Report observed and separately modeled rare-event returns, with uncertainty. Check that the reviewed return remains below 92%; if integration conflicts with the study or protected rules, stop and return the evidence rather than silently modifying payout, qualification or animation rules. Return the EXE, source, verification report, missing art and known limitations to Architect and Cam for review. No production replacement or deployment is authorized by this handoff.
