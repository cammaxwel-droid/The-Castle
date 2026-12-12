# Scattered Cat — 100 million paid-spin baseline

Completed 20 October 2026. **Observed before-Gamble return: 107.3471%.** This sample paid out more than it wagered. No automatic payout adjustment was performed.

## Exact scope

Scattered Cat 1.0.11-review.3, current desktop package at:

`C:\Users\cam2t\Documents\The Castle\PROJECTS\SCATTERED_CAT\game-v01\builds\cat-top50-visual-review-v03\release`

This is the payout model frozen **before** today's $2.50 Catwalk increase and $250,000 session-profit stop. It is not a measurement of the modified build's session return. The six exact model files and their hashes are retained in source/ and PARAMETERS.json.

100,000,000 paid rounds; the same rounds compared under three policies, not 300 million independent paid spins. Each round independently selects one supported bet ($1, $2, $5, $10) with equal probability. One Gamble maximum on an eligible settled win; no repeated Gamble. Scratch/Tower always choose position 0; all positions use the same probability distribution. Features, merges, opening jackpots, and zero awards are included.

No funded bankroll, cash-outs, session restart, profit stop, or return-conditioned reseeding is simulated. This isolates the current game payout model. Gambling return below uses final proceeds divided by paid-spin stakes; it does not count re-risked winnings as additional paid-spin turnover.

## Results

| Policy | Paid-spin stakes / cost | Final awards | Player net profit | Observed return | Largest final award |
|---|---:|---:|---:|---:|---:|
| No Gamble | $449,994,829.00 | $483,056,534.94 | $33,061,705.94 | 107.3471% | $250,000.00 |
| One Half / Red | $449,994,829.00 | $482,487,489.27 | $32,492,660.27 | 107.2207% | $375,000.00 |
| One All / Red | $449,994,829.00 | $481,918,443.60 | $31,923,614.60 | 107.0942% | $500,000.00 |

## Cost, losses and wins shown separately

A loss below means stake minus final award on a losing round; a profitable-round gain means final award minus stake on a profitable round. These are separate from gross awards, which include returned stakes. Overall net loss is negative in this sample: players collectively gained.

| Policy | Total losses on losing rounds | Total gains on profitable rounds | Mean cost / paid spin | Mean gross award / paid spin | Mean award when positive | Mean loss on a losing round | Mean net player profit / paid spin |
|---|---:|---:|---:|---:|---:|---:|---:|
| No Gamble | $201,644,812.96 | $234,706,518.90 | $4.4999 | $4.8306 | $6.9792 | $3.3556 | $0.3306 |
| One Half / Red | $224,095,331.98 | $256,587,992.25 | $4.4999 | $4.8249 | $6.9710 | $3.2560 | $0.3249 |
| One All / Red | $307,232,508.12 | $339,156,122.72 | $4.4999 | $4.8192 | $13.9239 | $4.3281 | $0.3192 |

## Return by bet

| Bet | Paid rounds | No Gamble | Half | All |
|---|---:|---:|---:|---:|
| $1 | 25,002,933 | 107.6402% | 107.6266% | 107.6130% |
| $2 | 24,997,088 | 107.1112% | 107.3748% | 107.6383% |
| $5 | 25,000,414 | 107.6912% | 107.3430% | 106.9948% |
| $10 | 24,999,565 | 107.1929% | 107.0881% | 106.9832% |

## Features and payout sources

- catScratch: 5,289,396 triggers.
- catwalk: 5,479,397 triggers.
- catTower: 217,608 triggers.
- mini: 572,847 awards.
- minor: 108,334 awards.
- major: 1,641 awards.
- grand: 57 awards.

| Component | Gross award | Contribution to paid-spin return |
|---|---:|---:|
| merges | $380,901,850.44 | 84.6458 percentage points |
| scratch | $73,801,751.00 | 16.4006 percentage points |
| catwalk | $18,731,698.50 | 4.1626 percentage points |
| tower | $1,632,235.00 | 0.3627 percentage points |
| major | $1,889,000.00 | 0.4198 percentage points |
| openingGrand | $6,100,000.00 | 1.3556 percentage points |

## $60 million concern and the session stop

No single round in any policy paid $60 million. Largest final awards were $250,000 without Gamble, $375,000 with Half and $500,000 with All. Both Gamble comparisons had 26 outcomes exceeding the Grand for their bet. The large aggregate totals above combine 100 million rounds; they are not one person's balance.

The approved app rule stops **further** spins and gambles once settled net profit reaches $250,000, regardless of bet. It honours the final award in full. Consequently it is not a hard $250,000 ceiling: an award may cross it. It is also not a per-person or cross-launch control. The baseline simulation did not apply this new rule; its largest Gamble awards are baseline findings, not observed restricted-session outcomes.

## Effect of the approved Catwalk uplift

4,189,702 Catwalk rounds had matches; 1,289,695 had none. Adding exactly $2.50 to each matching round in this same uncapped baseline sample adds $10,474,255.00, or 2.3276 percentage points. The resulting arithmetic projection is 109.6748% before Gamble. This is a deterministic sample adjustment, not a second 100-million-spin run or a session-stop simulation. Half/All uplift outcomes were not separately rerun.

## Evidence and limits

- Completed in 1089.891 seconds (18.16 minutes), one worker; 60-minute runtime cap, checkpoints every million rounds.
- PARAMETERS.json retains the exact AES-256-CTR input-stream key/IV, word order, source hashes, bets, policies and runtime. The game still uses its own exact seeded model; this stream only provides reproducible inputs.
- RESULTS.json retains totals, accounting, per-bet breakdowns, component counts, maxima and reproducible extreme outcomes. PROGRESS.json confirms completion. The runner is ../../checkpoints/cat-layout-20261020/simulate.cjs.
- Accounting passed: component totals equal base awards; net outcome equals profitable gains minus losing-round losses; all round counts reconcile; accumulated cents remain safe integers.
- This is one sampled seed stream. Rare-event estimates have sampling uncertainty; no confidence interval or theoretical RTP proof is claimed. No outcome was cancelled, seed selected for a preferred return, or odds changed to target 92%.
- Code simulation is not a legal certification, visual test, or proof of long-term solvency. Current results warrant a separate Cam-approved mathematical review before any real-money deployment; no further retuning is authorised by this report.
