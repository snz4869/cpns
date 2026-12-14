import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import path from 'node:path';

const ROOT = 'D:\\mini project\\cpns';
const FILES = [
  'data/bank.js',
  'data/materi.js',
  'figural.js',
  'scratchpad.js',
  'interactive-lab.js',
  'data/twk-1.js',
  'data/twk-2.js',
  'data/twk-3.js',
  'data/twk-4.js',
  'data/twk-5.js',
  'data/twk-6.js',
  'data/tiu-verbal.js',
  'data/tiu-numerik.js',
  'data/tiu-figural.js',
  'data/tiu-paket5.js',
  'data/tiu-paket6.js',
  'data/tiu-paket7.js',
  'data/tiu-paket8.js',
  'data/tkp-1.js',
  'data/tkp-2.js',
  'data/tkp-3.js',
  'data/tkp-4.js',
  'data/tkp-5.js',
  'data/tkp-6.js',
  'data/tkp-7.js',
  'data/bank-10k.js',
  'study-guide.js',
  'app.js'
];

const t0 = Date.now();
const sandbox = { window: {}, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);

for (const rel of FILES) {
  const full = path.join(ROOT, rel);
  assert.ok(fs.existsSync(full), `Missing file: ${rel}`);
  const code = fs.readFileSync(full, 'utf8');
  vm.runInContext(code, sandbox, { filename: rel });
}
const bootMs = Date.now() - t0;

const bank = sandbox.window.CPNS_BANK;
const materi = sandbox.window.CPNS_MATERI;
const fig = sandbox.window.FiguralRenderer;
const engine = sandbox.window.CPNSEngine;
const lab = sandbox.window.InteractiveLab;
const studyGuide = sandbox.window.CPNSStudyGuide;

assert.ok(Array.isArray(bank), 'CPNS_BANK must be an array');
assert.equal(bank.length, 10000, `Expected 10000 total questions, got ${bank.length}`);
assert.ok(sandbox.window.Scratchpad && sandbox.window.SoundFX, 'Scratchpad & SoundFX must be registered');
assert.ok(lab && lab.counts.frac >= 15 && lab.counts.baku >= 25 && lab.counts.matchSets >= 5 && lab.counts.logic >= 6 && lab.counts.tkpDuel >= 6, 'InteractiveLab datasets incomplete');
assert.ok(studyGuide && typeof studyGuide.renderMasteryBlock === 'function', 'CPNSStudyGuide must be registered');

// --- Validate ALL 10,000 Questions ---
const ids = new Set();
const prompts = new Map();
const bySubtest = { TWK: 0, TIU: 0, TKP: 0 };
const byPaket = {};
const byTopic = {};
const ansDist = { TWK: [0, 0, 0, 0, 0], TIU: [0, 0, 0, 0, 0], TKP5: [0, 0, 0, 0, 0] };
let figuralCount = 0;

for (const q of bank) {
  assert.ok(q.id && typeof q.id === 'string', 'Invalid id');
  assert.ok(!ids.has(q.id), `Duplicate id: ${q.id}`);
  ids.add(q.id);

  assert.ok(['TWK', 'TIU', 'TKP'].includes(q.subtest), `${q.id}: invalid subtest ${q.subtest}`);
  assert.ok(Number.isInteger(q.paket) && q.paket >= 1 && q.paket <= 91, `${q.id}: invalid paket ${q.paket}`);
  assert.ok(q.topic && typeof q.topic === 'string', `${q.id}: missing topic`);
  assert.ok(q.question && q.question.trim().length > 10, `${q.id}: question too short`);
  assert.ok(q.explanation && q.explanation.trim().length > 10, `${q.id}: explanation too short`);
  assert.ok(Array.isArray(q.options) && q.options.length === 5, `${q.id}: must have 5 options`);

  const optSet = new Set(q.options.map((o) => String(o).trim()));
  assert.equal(optSet.size, 5, `${q.id}: duplicate option text detected`);

  if (!q.figural) {
    const norm = q.question.trim().toLowerCase().replace(/\s+/g, ' ') + (q.table ? JSON.stringify(q.table) : '');
    assert.ok(!prompts.has(norm), `Duplicate question text between ${prompts.get(norm)} and ${q.id}`);
    prompts.set(norm, q.id);
  }

  if (q.table) {
    assert.ok(Array.isArray(q.table.headers) && q.table.headers.length >= 2, `${q.id}: invalid table headers`);
    assert.ok(Array.isArray(q.table.rows) && q.table.rows.length >= 1, `${q.id}: invalid table rows`);
    for (const row of q.table.rows) {
      assert.equal(row.length, q.table.headers.length, `${q.id}: table column mismatch`);
    }
  }

  if (q.subtest === 'TKP') {
    assert.ok(Array.isArray(q.scores) && q.scores.length === 5, `${q.id}: TKP must have 5 scores`);
    assert.deepEqual([...q.scores].sort((a, b) => a - b), [1, 2, 3, 4, 5], `${q.id}: TKP scores must be permutation of 1..5`);
    ansDist.TKP5[q.scores.indexOf(5)]++;
  } else {
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 4, `${q.id}: invalid answer index ${q.answer}`);
    ansDist[q.subtest][q.answer]++;
  }

  if (q.figural) {
    figuralCount++;
    assert.ok(['serial', 'analogi', 'odd', 'matrix'].includes(q.figural.type), `${q.id}: invalid figural type`);
    assert.ok(Array.isArray(q.figural.optionCells) && q.figural.optionCells.length === 5, `${q.id}: figural needs 5 optionCells`);
    const promptSvg = fig.renderPrompt(q.figural);
    if (q.figural.type !== 'odd') {
      assert.ok(promptSvg.includes('<svg'), `${q.id}: figural prompt did not render SVG`);
      assert.ok(!promptSvg.includes('NaN') && !promptSvg.includes('undefined'), `${q.id}: prompt SVG contains NaN/undefined`);
    }
    const renderedOpts = q.figural.optionCells.map((c) => fig.renderCell(c, 88).replace(/fh\d+/g, 'fhX'));
    for (const s of renderedOpts) {
      assert.ok(s.includes('<svg'), `${q.id}: option cell did not render SVG`);
      assert.ok(!s.includes('NaN') && !s.includes('undefined'), `${q.id}: option SVG contains NaN/undefined`);
    }
    assert.equal(new Set(renderedOpts).size, 5, `${q.id}: duplicate rendered SVG among options A-E`);
  }

  bySubtest[q.subtest]++;
  if (!byPaket[q.paket]) byPaket[q.paket] = { TWK: 0, TIU: 0, TKP: 0 };
  byPaket[q.paket][q.subtest]++;
  byTopic[`${q.subtest} · ${q.topic}`] = (byTopic[`${q.subtest} · ${q.topic}`] || 0) + 1;
}

assert.equal(bySubtest.TWK, 2730, `TWK count mismatch: ${bySubtest.TWK}`);
assert.equal(bySubtest.TIU, 3185, `TIU count mismatch: ${bySubtest.TIU}`);
assert.equal(bySubtest.TKP, 4085, `TKP count mismatch: ${bySubtest.TKP}`);
assert.equal(figuralCount, 728, `Figural count mismatch: ${figuralCount}`);

for (let p = 1; p <= 90; p++) {
  assert.equal(byPaket[p].TWK, 30, `Paket ${p} TWK != 30`);
  assert.equal(byPaket[p].TIU, 35, `Paket ${p} TIU != 35`);
  assert.equal(byPaket[p].TKP, 45, `Paket ${p} TKP != 45`);
}
assert.equal(byPaket[91].TWK + byPaket[91].TIU + byPaket[91].TKP, 100, 'Bonus Paket 91 != 100');

// --- Validate Materi (15) & Flashcards (60) ---
assert.ok(materi && Array.isArray(materi.modules) && Array.isArray(materi.flashcards), 'CPNS_MATERI invalid');
assert.equal(materi.modules.length, 15, `Expected 15 materi modules, got ${materi.modules.length}`);
assert.equal(materi.flashcards.length, 60, `Expected 60 flashcards, got ${materi.flashcards.length}`);

const modIds = new Set();
const modBySub = { TWK: 0, TIU: 0, TKP: 0 };
for (const m of materi.modules) {
  assert.ok(!modIds.has(m.id), `Duplicate module id: ${m.id}`);
  modIds.add(m.id);
  modBySub[m.subtest]++;
  assert.ok(Array.isArray(m.points) && m.points.length >= 2);
  if (m.table) {
    for (const row of m.table.rows) assert.equal(row.length, m.table.headers.length, `${m.id}: table mismatch`);
  }
}
assert.deepEqual(modBySub, { TWK: 5, TIU: 5, TKP: 5 });

const fcIds = new Set();
const fcBySub = { TWK: 0, TIU: 0, TKP: 0 };
for (const f of materi.flashcards) {
  assert.ok(!fcIds.has(f.id), `Duplicate flashcard id: ${f.id}`);
  fcIds.add(f.id);
  fcBySub[f.subtest]++;
}
assert.deepEqual(fcBySub, { TWK: 20, TIU: 20, TKP: 20 });

// --- Validate Scoring Engine (KepmenPANRB 321/2024) + Analytics + Calendar + Compare ---
for (const testPaket of [8, 90]) {
  const pkt = bank.filter((q) => q.paket === testPaket);
  assert.equal(pkt.length, 110);

  const perfectAns = pkt.map((q) => (q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer));
  const sampleTimes = pkt.map((_, i) => (i === 5 ? 140 : i === 12 ? 95 : 30));
  const resPerfect = engine.evaluateExam(pkt, perfectAns, 'umum', true, sampleTimes);
  assert.equal(resPerfect.scores.TWK, 150);
  assert.equal(resPerfect.scores.TIU, 175);
  assert.equal(resPerfect.scores.TKP, 225);
  assert.equal(resPerfect.scores.total, 550);
  assert.equal(resPerfect.passed, true);
  assert.equal(resPerfect.tier.key, 'elite');
  assert.equal(resPerfect.timeStats.slowest[0].idx, 5);

  const resEmpty = engine.evaluateExam(pkt, pkt.map(() => null), 'umum', true);
  assert.equal(resEmpty.scores.total, 0);
  assert.equal(resEmpty.passed, false);

  // Exact Umum PG boundary: TWK=65, TIU=80, TKP=166
  let twkOk = 0, tiuOk = 0, tkpSum = 0;
  const boundAns = pkt.map((q) => {
    if (q.subtest === 'TWK') return ++twkOk <= 13 ? q.answer : (q.answer + 1) % 5;
    if (q.subtest === 'TIU') return ++tiuOk <= 16 ? q.answer : (q.answer + 1) % 5;
    if (tkpSum + 5 <= 166) { tkpSum += 5; return q.scores.indexOf(5); }
    if (tkpSum < 166) { const need = 166 - tkpSum; tkpSum += need; return q.scores.indexOf(need); }
    return null;
  });
  const resBound = engine.evaluateExam(pkt, boundAns, 'umum', true);
  assert.equal(resBound.scores.TWK, 65);
  assert.equal(resBound.scores.TIU, 80);
  assert.equal(resBound.scores.TKP, 166);
  assert.equal(resBound.passed, true);
}

// Integrated score, Streak, Activity Calendar, Compare History
const integ = engine.computeIntegratedScore(440, 80);
assert.ok(Math.abs(integ.total - 80) < 1e-6);

assert.equal(
  engine.computeStreak({ '2026-12-14': 20, '2026-12-13': 15, '2026-12-12': 10 }, new Date('2026-12-14T12:00:00')),
  3
);
const cal = engine.buildActivityCalendar({ '2026-12-14': 65, '2026-12-13': 10 }, 84, new Date('2026-12-14T12:00:00'));
assert.equal(cal.length, 84);
assert.equal(cal[83].level, 4);
assert.equal(cal[82].level, 1);

const cmp = engine.compareHistoryEntries(
  { totalScore: 420, scores: { TWK: 110, TIU: 130, TKP: 180 }, elapsedSec: 4400, questionIds: new Array(110) },
  { totalScore: 380, scores: { TWK: 100, TIU: 115, TKP: 165 }, elapsedSec: 5500, questionIds: new Array(110) }
);
assert.equal(cmp.total.delta, 40);
assert.equal(cmp.TWK.delta, 10);
assert.equal(cmp.TIU.delta, 15);
assert.equal(cmp.TKP.delta, 15);
assert.equal(cmp.avgSec.delta, -10);

// --- Validate StudyGuide Coverage across ALL 22 Topics, 15/15 Modules & Zero Boilerplate TKP ---
const topicChecked = new Set();
const reachedModules = new Set();
for (const q of bank) {
  const g = studyGuide.getGuide(q);
  if (g.moduleId) reachedModules.add(g.moduleId);
  if (g.extraModule?.id) reachedModules.add(g.extraModule.id);
  if (q.subtest === 'TKP') {
    assert.ok(!q.explanation.includes('cenderung normatif/pasif'), `${q.id}: generic boilerplate TKP explanation detected`);
  }
  const k = `${q.subtest}::${q.topic}`;
  if (topicChecked.has(k)) continue;
  topicChecked.add(k);
  assert.ok(g.coreConcept && g.coreConcept.length > 40, `StudyGuide coreConcept missing for ${k}`);
  assert.ok(Array.isArray(g.howToSolve) && g.howToSolve.length >= 3, `StudyGuide howToSolve incomplete for ${k}`);
  assert.ok(g.trap && g.trap.length > 20, `StudyGuide trap missing for ${k}`);
  assert.ok(modIds.has(g.moduleId), `StudyGuide moduleId "${g.moduleId}" for ${k} not found in CPNS_MATERI.modules`);
  const htmlWrong = studyGuide.renderMasteryBlock(q, {
    showDiagnosis: true,
    userAns: q.subtest === 'TKP' ? q.scores.indexOf(4) : (q.answer + 1) % 5,
    secSpent: 75,
    compact: true
  });
  assert.ok(htmlWrong.includes('Pembahasan Soal Ini') && htmlWrong.includes('Konsep &amp; Pola Umum'), `renderMasteryBlock missing sections for ${k}`);
  assert.ok(htmlWrong.includes('75 detik'), `Slow-time coaching tip missing for ${k}`);
}
assert.equal(topicChecked.size, 22, `Expected 22 topics covered by StudyGuide, got ${topicChecked.size}`);
assert.equal(reachedModules.size, 15, `Expected all 15/15 modules linked via StudyGuide, got ${reachedModules.size}`);

console.log(`ALL CHECKS PASSED in ${bootMs}ms! (10.000 Soal · 90 Paket + Bonus · 728 Figural · 15/15 Materi Terhubung · 60 Flashcards · 5 Lab Interaktif · 22 Topik Bedah Materi)`);
console.log('Subtests:', bySubtest);
console.log('Answer Distribution (A-E):', ansDist);
console.log('Topics (22):', byTopic);
