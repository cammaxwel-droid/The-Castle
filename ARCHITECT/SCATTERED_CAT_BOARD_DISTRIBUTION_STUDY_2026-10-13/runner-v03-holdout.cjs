'use strict';
// Design-stage Cat distribution study. Accepted game files are read, never changed.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const assert = require('node:assert/strict');

const root = __dirname;
const accepted = path.resolve(root, '../../PROJECTS/SCATTERED_CAT/game-v01/builds/cat-top25-grand-review-v01/src');
const review = path.resolve(root, '../../PROJECTS/SCATTERED_CAT/game-v01/builds/cat-top50-tower-design-review-v01');
const auditConfig = JSON.parse(fs.readFileSync(path.resolve(root, '../../PROJECTS/SCATTERED_CAT/game-v01/audits/2026-09-28-30m-v01/config.json'), 'utf8'));
const testConfig = require(path.join(review, 'src/cat-test-config.js'));
const proposedConfigPath = path.join(root, 'proposed-awards.json');
const proposedConfig = JSON.parse(fs.readFileSync(proposedConfigPath, 'utf8'));
const Pay = require(path.join(accepted, 'cat-paytable.js'));
const Bonus = require(path.join(accepted, 'cat-bonus-model.js'));
const SHA = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

const args = Object.fromEntries(process.argv.slice(2).map(a => {
  const i = a.indexOf('=');
  if (i < 1) throw Error('Use --name=value arguments');
  return [a.slice(0, i), a.slice(i + 1)];
}));
const awardConfig = args['--schedule'] === 'proposed' ? proposedConfig : testConfig;
const awardConfigPath = args['--schedule'] === 'proposed' ? proposedConfigPath : path.join(review, 'src/cat-test-config.js');
if (args['--schedule'] !== 'proposed' && args['--schedule'] !== 'builder-test') throw Error('Invalid --schedule');
function weights(name, length) {
  const arr = (args[name] || '').split(',').map(Number);
  if (arr.length !== length || arr.some(x => !Number.isFinite(x) || x < 0) || Math.abs(arr.reduce((a, b) => a + b, 0) - 1) > 1e-9) throw Error(`Invalid ${name}`);
  return arr;
}
const opening = weights('--opening', 4);
const refill = weights('--refill', 5);
const spins = Number(args['--spins']);
const startSpin = Number(args['--start']);
const tag = args['--tag'];
if (!Number.isSafeInteger(spins) || spins < 1 || spins > 10000000) throw Error('spins must be 1..10000000');
if (!Number.isSafeInteger(startSpin) || startSpin < 0 || !Number.isSafeInteger(startSpin + spins) || (startSpin * 24) % 16 !== 0) throw Error('Invalid --start');
if (!tag || !/^[a-z0-9-]+$/.test(tag)) throw Error('Invalid tag');
const output = path.join(root, 'evidence', `${tag}-${spins}.json`);
if (fs.existsSync(output)) throw Error(`Refusing to overwrite ${output}`);
assert.deepEqual(Pay.MERGE_CENTS_PER_EXTRA_CAT, [0, 6, 14, 28, 56]);
assert.equal(Bonus.RANK4_AWARD_CENTS_PER_BET, 800);
assert.equal(Bonus.GRAND_CENTS_PER_BET, 2500000);

const modelFile = path.join(accepted, 'cat-model.js');
const source = fs.readFileSync(modelFile, 'utf8');
const openingNeedle = '1+Math.floor(r*4)';
const refillNeedle = '1+Math.floor(r*5)';
assert.equal(source.split(openingNeedle).length - 1, 1);
assert.equal(source.split(refillNeedle).length - 1, 1);
const injected = source.replace(openingNeedle, 'pickOpening(r)').replace(refillNeedle, 'pickRefill(r)');
function weightedRank(draw, p) {
  let cumulative = 0;
  for (let i = 0; i < p.length - 1; i++) {
    cumulative += p[i];
    if (draw < cumulative) return i + 1;
  }
  return p.length;
}
const context = { window: null, pickOpening: draw => weightedRank(draw, opening), pickRefill: draw => weightedRank(draw, refill) };
context.window = context;
vm.createContext(context);
vm.runInContext(injected, context, { filename: modelFile });
const Cat = context.CatModel;
const walkIds = new Set('R4-M07F R4-M19F R4-M13F R4-M0BF R4-M0F7 R4-M0DF R4-M1B7 R4-M1D7 R4-M17A R4-M1F4 R4-M1F8 R4-M1D9 R4-M0FA R4-M1DA R4-M1F2 R4-M1BA R4-M179 R4-M17C R4-M137 R4-M05F R4-M1BC R4-M0F9 R4-M13B R4-M1B9 R4-M0FC'.split(' '));
assert.equal(walkIds.size, 25);

const key = Buffer.from(auditConfig.outcomeKeyHex, 'hex');
function batch(first, count, bonus) {
  const iv = Buffer.alloc(16);
  iv.writeBigUInt64BE(BigInt(first * 24 / 16), 8);
  if (bonus) iv.writeBigUInt64BE(1n, 0);
  return crypto.createCipheriv('aes-256-ctr', key, iv).update(Buffer.alloc(count * 24));
}
function award(draw, table) {
  let cumulative = 0;
  for (const prize of table) {
    cumulative += prize.weight;
    if (draw < cumulative / awardConfig.probabilityTotal) return prize;
  }
  throw Error('Prize weights did not cover draw');
}
const componentNames = ['merges', 'splitLocks', 'scratch', 'catwalk', 'tower', 'major', 'openingGrand', 'splitGrand'];
const components = Object.fromEntries(componentNames.map(n => [n, 0]));
const tally = { paidSpins: 0, openingMajor: 0, openingGrand: 0, split: 0, scratch: 0, catwalk: 0, tower: 0, splitGrand: 0, positiveScratch: 0, positiveCatwalk: 0, positiveTower: 0, minorScratch: 0, minorTower: 0, zeroPayoutSpins: 0, wildOpeningCells: 0, openingRanks: [0, 0, 0, 0, 0, 0], mergeEvents: 0, routeIds: {} };
const nonRareBlocks = [];
let block = 0, blockSpins = 0;
const started = Date.now();
for (let first = startSpin; first < startSpin + spins; first += 50000) {
  const count = Math.min(50000, startSpin + spins - first);
  const bytes = batch(first, count, false);
  const bonusBytes = batch(first, count, true);
  for (let k = 0; k < count; k++) {
    const at = k * 24;
    const plan = Cat.spin(bytes.readUInt32LE(at + 16), { wildProbability: .01, pipePresent: false, specialTiles: [] }, true);
    assert(plan.initial.every(n => n >= 0) && plan.final.every(n => n >= 0));
    for (const rank of plan.initial) { tally.openingRanks[rank]++; if (rank === 0) tally.wildOpeningCells++; }
    const jackpot = Cat.jackpotForOpening(plan.initial);
    const route = Bonus.qualify(plan, jackpot);
    const last = plan.events.at(-1);
    const id = last ? `R4-M${last.group.reduce((m, i) => m | (1 << i), 0).toString(16).toUpperCase().padStart(3, '0')}` : null;
    const walk = !jackpot && last?.step === 3 && last.from === 4 && last.to === 5 && walkIds.has(id);
    const tower = !jackpot && plan.events[0]?.step === 1 && plan.events[0].from === 4 && plan.events[0].to === 5 && plan.events[0].group.length >= 6;
    assert(!(tower && (route || walk)) && !(route && walk));
    if (route || walk) tally.routeIds[id] = (tally.routeIds[id] || 0) + 1;
    const spinCents = Object.fromEntries(componentNames.map(n => [n, 0]));
    spinCents.merges = jackpot ? 0 : plan.events.reduce((s, e) => s + Pay.mergeCents(e.from, e.group.length, 1), 0);
    if (jackpot?.kind === 'major') { tally.openingMajor++; spinCents.major = 25000; }
    if (jackpot?.kind === 'grand') { tally.openingGrand++; spinCents.openingGrand = 2500000; }
    if (route?.kind === 'split') {
      tally.split++;
      const result = Bonus.split(bonusBytes.readUInt32LE(at), 10, 1);
      spinCents.splitLocks = result.bonusCents;
      spinCents.splitGrand = result.grandCents;
      tally.splitGrand += Number(result.grand);
    }
    if (route?.kind === 'nineLives') {
      tally.scratch++;
      const prize = award(bonusBytes.readUInt32LE(at + 4) / 4294967296, awardConfig.scratch.prizeTable);
      spinCents.scratch = prize.centsPerBet;
      tally.positiveScratch += Number(prize.centsPerBet > 0);
      tally.minorScratch += Number(prize.tier === 'minor');
    }
    if (walk) {
      tally.catwalk++;
      const target = 1 + Math.floor(bonusBytes.readUInt32LE(at + 8) / 4294967296 * 4);
      spinCents.catwalk = plan.final.filter(rank => rank === target || rank === 0).length * awardConfig.catwalk.centsPerMatchPerBet;
      tally.positiveCatwalk += Number(spinCents.catwalk > 0);
    }
    if (tower) {
      tally.tower++;
      // Three independently precommitted equal-odds levels; fixed level 1 play policy.
      const prize = award(bonusBytes.readUInt32LE(at + 12) / 4294967296, awardConfig.tower.prizeTable);
      spinCents.tower = prize.centsPerBet;
      tally.positiveTower += Number(prize.centsPerBet > 0);
      tally.minorTower += Number(prize.tier === 'minor');
    }
    const spinTotal = Object.values(spinCents).reduce((a, b) => a + b, 0);
    tally.zeroPayoutSpins += Number(spinTotal === 0);
    tally.paidSpins++; tally.mergeEvents += plan.merges;
    for (const name of componentNames) components[name] += spinCents[name];
    block += spinTotal - spinCents.major - spinCents.openingGrand - spinCents.splitGrand;
    blockSpins++;
    if (blockSpins === 100000) { nonRareBlocks.push(block / blockSpins); block = 0; blockSpins = 0; }
  }
  if ((first + count - startSpin) % 1000000 === 0) console.log(`${tag}: ${(first + count - startSpin).toLocaleString()} / ${spins.toLocaleString()}`);
}
if (blockSpins) nonRareBlocks.push(block / blockSpins);
const pGrand = (.99 * opening[3]) ** 9;
const pMajor = opening.slice(0, 3).reduce((s, p) => s + (.99 * p) ** 9, 0);
const pSplitGrandGivenSplit = (1 - .93 ** 10) ** 18;
const pSplitObserved = tally.split / spins;
const modeledRare = { major: spins * pMajor * 25000, openingGrand: spins * pGrand * 2500000, splitGrand: spins * pSplitObserved * pSplitGrandGivenSplit * 2500000 };
const sampledCents = Object.values(components).reduce((a, b) => a + b, 0);
const sampledNonrare = components.merges + components.splitLocks + components.scratch + components.catwalk + components.tower;
const modeledCents = sampledNonrare + Object.values(modeledRare).reduce((a, b) => a + b, 0);
const mean = nonRareBlocks.reduce((a, b) => a + b, 0) / nonRareBlocks.length;
const nonRareApprox95HalfWidth = nonRareBlocks.length > 1 ? 1.96 * Math.sqrt(nonRareBlocks.reduce((s, x) => s + (x - mean) ** 2, 0) / (nonRareBlocks.length - 1) / nonRareBlocks.length) : null;
const returns = Object.fromEntries([1, 2, 5, 10].map(bet => [`$${bet}`, { wagerCents: spins * 100 * bet, sampledPayoutCents: sampledCents * bet, sampledReturnPercent: sampledCents / spins, hybridPayoutCents: modeledCents * bet, hybridReturnPercent: modeledCents / spins }]));
const report = { status: 'DESIGN_STAGE_SIMULATION_NOT_CERTIFIED', scenario: tag, source: { accepted, awardConfig: awardConfigPath, script: __filename, sha256: { model: SHA(modelFile), paytable: SHA(path.join(accepted, 'cat-paytable.js')), bonus: SHA(path.join(accepted, 'cat-bonus-model.js')), awardConfig: SHA(awardConfigPath), runner: SHA(__filename) } }, paidSpins: spins, runtimeSeconds: (Date.now() - started) / 1000, distribution: { opening, refill, wildProbability: .01, pipePresent: false, yarn: false }, rng: { type: 'retained AES-256-CTR outcome stream and separate bonus-IV namespace; accepted mulberry32 Cat and Split generators', outcomeKeyHex: auditConfig.outcomeKeyHex, firstPaidSpinIndex: startSpin, bytesPerSpin: 24, catSeedByteOffset: 16, bonusIvHighUint64: 1, splitSeedOffset: 0, scratchDrawOffset: 4, catwalkTargetOffset: 8, towerSelectedLevelDrawOffset: 12 }, awardSchedule: awardConfig, policy: 'All payouts before Gamble. Tower simulation selects level 1; each selectable level must use the same independent prize distribution. New awards are additional to ordinary merges. Jackpot opening replaces ordinary merge award. No changes to accepted source.', tally, componentsCentsAtBet1: components, componentReturnPercent: Object.fromEntries(componentNames.map(n => [n, components[n] / spins])), returns, rareModel: { pOpeningGrand: pGrand, pOpeningMajor: pMajor, pAll18GivenSplit: pSplitGrandGivenSplit, pSplitObserved, pSplitGrandPerPaidSpin: pSplitObserved * pSplitGrandGivenSplit, expectedOpeningGrandHits: spins * pGrand, expectedMajorHits: spins * pMajor, expectedSplitGrandHits: spins * pSplitObserved * pSplitGrandGivenSplit, modeledRareCentsAtBet1: modeledRare }, nonRare100kBlockReturns: nonRareBlocks, nonRareApprox95HalfWidth, limitations: 'Hybrid estimate combines observed nonrare return and idealized opening-jackpot probabilities plus observed Split frequency. It is not a certified exact RTP. The block half-width covers sampled nonrare outcomes only and excludes uncertainty in rare outcomes and Split frequency. Cam approved the new award weights; the board distribution remains an Architect design-stage proposal pending integrated build verification. No browser or packaged visual testing.' };
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(JSON.stringify({ output, paidSpins: spins, runtimeSeconds: report.runtimeSeconds, tally, components: report.componentReturnPercent, returns, rareModel: report.rareModel, nonRareApprox95HalfWidth }, null, 2));
