# Scattered Cat board-distribution proposal — Cam review draft

**Status:** PROPOSED, NOT APPROVED OR IMPLEMENTED. Date: 2026-10-13 (Australia/Sydney). This is an Architect design-stage code simulation, not a certified RTP or a playable build. The accepted Cat 1.0.9 source and EXE remain untouched. Builder V2's isolated partial source remains stopped and unverified.

## Decision proposed

Keep the 3×3 board, yarn removed, all existing awards and rules, and the 50 approved exact third-merge routes. Change only the rank distribution used to fill the opening board and refill emptied cells:

| Draw | Rank 1 purple | Rank 2 orange | Rank 3 green | Rank 4 blue | Rank 5 pink/yellow |
|---|---:|---:|---:|---:|---:|
| Opening cat, conditional on no Wild | 26.5% | 26.5% | 26.5% | 20.5% | 0% |
| Refill cat, conditional on no Wild | 17% | 17% | 17% | 17% | 32% |

Keep the existing independent **1% Wild chance** at each opening/refill draw. Keep the existing two draws per generated cell and the retained RNG algorithm; apply the weighted-rank threshold to the second draw. No yarn tiles or replacement symbols are inserted. No paid-spin rejection, hidden feature gate, jackpot exclusion, award subtraction or other undisclosed adjustment is proposed.

For the money-model proposal, keep ordinary merge payouts 6/14/28/56 cents per extra cat per $1 bet, opening Major 250×, both existing Grand routes 25,000×, and Split Reality's 10 spins, 7% Rank-4 chance per unlocked cell and 8× per new lock. All extra awards remain additional to ordinary merges; opening jackpots replace ordinary merge payment as before. Keep exact line IDs 1–20 Split, 21–25 Cat Scratch, 26–50 Catwalk. Keep the disjoint first-merge Rank-4→5, six-plus-connected-cell Cat Tower, three equal-odds covered levels and player choice. Keep All/Half Gamble and Auto feature stops.

The **new** award schedule below is an Architect proposal for Cam to approve or revise. It is not an established Cat payout. Every Tower level must use the same distribution, with its hidden outcome fixed before the climb. Minor is the previously discussed provisional 25× bet.

| Cat Scratch extra result | Chance | Cat Tower selected-level result | Chance |
|---|---:|---|---:|
| $0 | 35% | $0 | 40% |
| 2× bet | 35% | 1× bet | 30% |
| 5× bet | 20% | 3× bet | 20% |
| 10× bet | 9% | 8× bet | 9% |
| Minor, 25× bet | 1% | Minor, 25× bet | 1% |

Catwalk chooses one of ranks 1–4 uniformly and pays **0.5× bet per matching cell** on the resolved 3×3 board; Wilds match the selected rank. The three row sweeps present the counted matches. Zero extra award remains possible. There is no Catwalk jackpot.

## Evidence and trade-offs

The reproducible 10,000,000-paid-spin run used the accepted Cat model and paytable, with only the proposed weighted opening/refill functions injected in memory. Yarn tiles were absent. The accepted Split code ran unchanged. All new bonus outcomes used the explicit proposed schedule and separate recorded bonus RNG stream. Gamble was excluded. The raw record is `evidence/final-proposal-10000000.json`; the source is `runner-v02.cjs` plus `proposed-awards.json`. Source/config hashes, seeds, component cents, counts, all four bets, and runtime are in the raw record. No trials were discarded. The run took 312.724 seconds.

| Component | Observed return at each bet |
|---|---:|
| Ordinary merges | 84.631340% |
| Split lock awards | 3.516240% |
| Cat Scratch | 0.040280% |
| Catwalk | 0.144140% |
| Cat Tower | 0.401220% |
| Opening Major | 0.450000% |
| Opening Grand | 1.500000% |
| Split Grand observed | 0% |
| **Total observed before Gamble** | **90.683220%** |
| **Hybrid rare-event estimate before Gamble** | **90.643028%** |

Every award scales with bet: $1/$2/$5/$10 all yield the same percent. The hybrid substitutes idealized opening Major and Grand probabilities from the opening rank weights, and the all-18-locked Split formula multiplied by the observed Split rate. It is not a certified exact result. The nonrare 100,000-spin-block approximate 95% half-width is ±0.1102 percentage points and does **not** cover rare-event/model uncertainty. The simulated design is about 1.36 percentage points below Cam's 92% preference by the hybrid estimate; a packaged implementation needs its own rerun.

| Event | Observed count in 10m | About one per paid spins |
|---|---:|---:|
| Split Reality | 4,725 | 2,116 |
| Cat Scratch | 1,377 | 7,262 |
| Catwalk | 19,912 | 502 |
| Cat Tower | 21,817 | 458 |
| New Minor from Scratch | 16 | 625,000 |
| New Minor from Tower | 208 | 48,077 |
| Opening Major | 180 | 55,556 |
| Opening Grand | 6 | 1,666,667 observed |
| Split Grand | 0 | about 314 million, formula-based with observed Split rate |

All 50 selected exact line IDs occurred. The 26,014 third-merge line-trigger instances equal 4,725 + 1,377 + 19,912; Tower is disjoint. The modeled opening Grand probability is about one in 1.71 million paid spins; 5.84 hits were expected in this sample and six were observed. Expected Split Grands were only 0.032, so zero observations are unsurprising. With no yarn, the proposed frequencies differ from historical Cat 1.0.9; combined bonus/Tower entries are about one per 209 spins rather than the historical roughly one per 166. That lower feature pace and the higher Rank-5 refill share are trade-offs for keeping the approved payouts while reducing return.

The initial no-yarn/uniform-board pilot was 108.292% by hybrid estimate **before any new awards**. The proposed distribution lowers ordinary merge frequency/value, Split triggers, and the opening Grand probability without disabling any approved route. Several smaller 250,000-spin candidates are retained in `evidence/` as design exploration, not final results. The prior accepted Cat 1.0.9 audit's 90.518% hybrid estimate is historical context, not proof of this variant.

## Reproduction and limits

From this folder, run:

```powershell
node .\runner-v02.cjs --schedule=proposed --opening=0.265,0.265,0.265,0.205 --refill=0.17,0.17,0.17,0.17,0.32 --spins=10000000 --tag=your-new-unique-tag
```

The runner refuses to overwrite a prior record. It reads accepted 1.0.9 logic and the isolated Builder test configuration; it does not edit or launch either game. It uses the recorded AES-256-CTR outcome key and separate bonus-IV namespace, then the accepted Cat/Split PRNGs. This design-stage script models one fixed Tower level; equal prize distributions make that sufficient for a return estimate, while the eventual UI and all three precommitted levels still require Builder runtime tests. It does not test visual presentation, app settlement, keyboard controls, Gamble, or the packaged EXE. The independent-uniform rare-event formulas are not exhaustive enumeration of the seeded PRNG.

## Revised Builder V2 handoff — draft for Cam approval, NOT SENT

Continue only after Cam approves the distribution and proposed new awards above. Work from the accepted 1.0.9 source in a separately named review build; preserve the accepted EXE, installed/desktop game, and the stopped partial review source as evidence. Implement the exact opening/refill rank weights while retaining the existing 1% Wild roll, RNG draw count and all protected awards/features. Remove yarn entirely. Integrate the 50 exact line routes and disjoint Tower trigger, with the approved Cat Scratch, Catwalk and Tower visuals using existing art/placeholders. Keep the named Minor and implement its Cam-approved amount/schedule. Do not silently change the existing paytable, Split rules, Major/Grand, Gamble or Auto behavior.

Package a distinct portable Windows review EXE with its own app identity and user-data directory. Test all 512 masks, opening jackpot priority, first/third trigger exclusion, all three Tower choices, precommitted award behavior, result settlement, Gamble All/Half after a positive bonus, Space/Spin, Auto pauses, and desktop/compact layouts. Run at least 10 million reproducible paid spins against the **integrated review build**, disclose seeds and exact award components at all four bets, and use a separately labelled rare-event treatment. If measured or estimated return conflicts with Cam's under-92% design preference, stop and return the evidence; do not retune protected payouts or silently alter trigger qualification. Return source/build paths, verification, missing art, and limits for Architect/Cam review. This is an isolated review build, not production or deployment approval.
