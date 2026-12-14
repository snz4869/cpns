// Mesin Simulasi CAT SKD CPNS — Desktop & Mobile, mengacu KepmenPANRB No. 321 Tahun 2024.
// Fitur: 10.000 Soal (90 Paket), Mini Tryout & Sprint, Bank Salah/Mastery, Bookmark & Catatan,
// Pelacakan Waktu Per Soal, Kertas Coretan, Eliminasi Opsi, Materi, Lab Interaktif & Flashcard, Grafik Tren, Ekspor/Impor.
(function () {
  const STORAGE_SESSION = 'cpns_cat_active_session_v1';
  const STORAGE_HISTORY = 'cpns_cat_history_v1';
  const STORAGE_PREFS = 'cpns_cat_prefs_v1';
  const STORAGE_MASTERY = 'cpns_cat_mastery_v1';
  const STORAGE_DAILY = 'cpns_cat_daily_v1';
  const STORAGE_FLASHCARDS = 'cpns_cat_flashcards_v1';
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];

  const IC = {
    sun: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
    bell: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>',
    bellOff: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.7 3A6 6 0 0 1 18 8a21.3 21.3 0 0 0 .6 5"/><path d="M17 17H3s3-2 3-9a4.67 4.67 0 0 1 .3-1.7"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/><path d="m2 2 20 20"/></svg>',
    volume: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
    stop: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="2"/></svg>',
    bookmark: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z"/></svg>',
    bookmarkFill: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" fill="currentColor"/></svg>',
    trash: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    flask: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2v7.5L4.5 19a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9.5V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/></svg>'
  };

  const FORMASI_RULES = {
    umum: {
      label: 'Formasi Umum',
      durationMin: 100,
      check(s) {
        return s.TWK >= 65 && s.TIU >= 80 && s.TKP >= 166;
      },
      pg: { TWK: 65, TIU: 80, TKP: 166, total: null }
    },
    cumlaude: {
      label: 'Cumlaude / Diaspora',
      durationMin: 100,
      check(s) {
        return s.total >= 311 && s.TIU >= 85;
      },
      pg: { TWK: null, TIU: 85, TKP: null, total: 311 }
    },
    khusus: {
      label: 'Disabilitas / Papua / 3T',
      durationMin: 100,
      check(s) {
        return s.total >= 286 && s.TIU >= 60;
      },
      pg: { TWK: null, TIU: 60, TKP: null, total: 286 }
    },
    netra: {
      label: 'Disabilitas Sensorik Netra',
      durationMin: 130,
      check(s) {
        return s.total >= 286 && s.TIU >= 60;
      },
      pg: { TWK: null, TIU: 60, TKP: null, total: 286 }
    }
  };

  // --- Safe Storage Helpers ---
  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Abaikan bila mode privat/kuota penuh.
    }
  }

  // --- Utilities ---
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffle(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    return [h, m, r].map((n) => String(n).padStart(2, '0')).join(':');
  }

  function formatShortSec(sec) {
    const s = Math.max(0, Math.round(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    if (m === 0) return `${r}d`;
    return `${m}m ${String(r).padStart(2, '0')}d`;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function getDateKey(dateObj) {
    const d = dateObj || new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function computeStreak(byDate, refDate) {
    if (!byDate || typeof byDate !== 'object') return 0;
    const base = refDate ? new Date(refDate) : new Date();
    base.setHours(12, 0, 0, 0);
    const todayKey = getDateKey(base);
    let cursor = new Date(base);
    if (!byDate[todayKey] || byDate[todayKey] <= 0) {
      cursor.setDate(cursor.getDate() - 1);
    }
    let streak = 0;
    while (true) {
      const key = getDateKey(cursor);
      if (byDate[key] && byDate[key] > 0) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  function computeIntegratedScore(skdScore, skbScore) {
    const skd = Math.max(0, Math.min(550, Number(skdScore) || 0));
    const skb = Math.max(0, Math.min(100, Number(skbScore) || 0));
    const skd40 = (skd / 550) * 40;
    const skb60 = skb * 0.6;
    const total = skd40 + skb60;
    let tier = 'Perlu Peningkatan';
    if (total >= 80) tier = 'Sangat Kuat (Peluang Besar Lolos)';
    else if (total >= 72) tier = 'Kompetitif (Peluang Baik)';
    else if (total >= 64) tier = 'Cukup Aman (Tergantung Pesaing)';
    return { skd40, skb60, total, tier };
  }

  // --- Pure Scoring & Time Analytics Engine (exported for automated testing) ---
  function evaluateExam(questions, answers, formasiKey, isFullCAT, timeSpentSec) {
    const scores = { TWK: 0, TIU: 0, TKP: 0, total: 0 };
    const maxScores = { TWK: 0, TIU: 0, TKP: 0, total: 0 };
    const counts = { TWK: 0, TIU: 0, TKP: 0 };
    const correctCounts = { TWK: 0, TIU: 0, TKP: 0 };
    const topicMap = {};
    const timeBySub = {
      TWK: { sec: 0, count: 0, avg: 0 },
      TIU: { sec: 0, count: 0, avg: 0 },
      TKP: { sec: 0, count: 0, avg: 0 }
    };
    const perQuestion = [];
    let trackedSecTotal = 0;

    questions.forEach((q, idx) => {
      const sub = q.subtest;
      counts[sub] = (counts[sub] || 0) + 1;
      maxScores[sub] = (maxScores[sub] || 0) + 5;
      maxScores.total += 5;

      const ans = answers[idx];
      let pts = 0;
      let isBest = false;

      if (ans !== null && ans !== undefined) {
        if (sub === 'TKP') {
          pts = Array.isArray(q.scores) ? (q.scores[ans] || 0) : 0;
          isBest = pts === 5;
        } else {
          pts = ans === q.answer ? 5 : 0;
          isBest = pts === 5;
        }
      }

      scores[sub] += pts;
      scores.total += pts;
      if (isBest) correctCounts[sub] += 1;

      const qSec = Array.isArray(timeSpentSec) ? Math.max(0, Math.round(timeSpentSec[idx] || 0)) : 0;
      trackedSecTotal += qSec;
      if (timeBySub[sub]) {
        timeBySub[sub].sec += qSec;
        timeBySub[sub].count += 1;
      }
      perQuestion.push({ idx, q, pts, isBest, sec: qSec });

      const tKey = `${sub}::${q.topic}`;
      if (!topicMap[tKey]) {
        topicMap[tKey] = { subtest: sub, topic: q.topic, earned: 0, max: 0, count: 0, best: 0 };
      }
      topicMap[tKey].earned += pts;
      topicMap[tKey].max += 5;
      topicMap[tKey].count += 1;
      if (isBest) topicMap[tKey].best += 1;
    });

    ['TWK', 'TIU', 'TKP'].forEach((sub) => {
      const b = timeBySub[sub];
      b.avg = b.count > 0 ? Math.round(b.sec / b.count) : 0;
    });

    const rule = FORMASI_RULES[formasiKey] || FORMASI_RULES.umum;
    const passed = isFullCAT ? rule.check(scores) : scores.total >= Math.round(maxScores.total * 0.7);
    const topics = Object.values(topicMap)
      .map((t) => ({ ...t, pct: t.max ? Math.round((t.earned / t.max) * 100) : 0 }))
      .sort((a, b) => a.pct - b.pct);

    let tier = null;
    if (isFullCAT) {
      if (!passed) tier = { label: 'Target berikutnya: tembus ambang batas', key: 'fail' };
      else if (scores.total >= 460) tier = { label: 'Skor elit (peluang top 3x formasi)', key: 'elite' };
      else if (scores.total >= 420) tier = { label: 'Sangat kompetitif (instansi pusat)', key: 'top' };
      else if (scores.total >= 370) tier = { label: 'Kompetitif', key: 'good' };
      else tier = { label: 'Aman ambang batas', key: 'pass' };
    }

    const slowest = perQuestion
      .filter((x) => x.sec > 0)
      .sort((a, b) => b.sec - a.sec)
      .slice(0, 5);

    const timeStats = {
      totalSec: trackedSecTotal,
      avgSec: questions.length ? Math.round(trackedSecTotal / questions.length) : 0,
      bySubtest: timeBySub,
      slowest
    };

    return { scores, maxScores, counts, correctCounts, passed, rule, topics, tier, timeStats };
  }

  function buildActivityCalendar(byDate, days, refDate) {
    const countDays = days || 84;
    const base = refDate ? new Date(refDate) : new Date();
    base.setHours(12, 0, 0, 0);
    const out = [];
    for (let i = countDays - 1; i >= 0; i--) {
      const d = new Date(base);
      d.setDate(base.getDate() - i);
      const key = getDateKey(d);
      const count = (byDate && byDate[key]) || 0;
      const level = count === 0 ? 0 : count < 15 ? 1 : count < 30 ? 2 : count < 60 ? 3 : 4;
      out.push({ key, count, level, date: d });
    }
    return out;
  }

  function compareHistoryEntries(a, b) {
    if (!a || !b) return null;
    const avgA = a.questionIds?.length ? Math.round((a.elapsedSec || 0) / a.questionIds.length) : 0;
    const avgB = b.questionIds?.length ? Math.round((b.elapsedSec || 0) / b.questionIds.length) : 0;
    return {
      total: { a: a.totalScore || 0, b: b.totalScore || 0, delta: (a.totalScore || 0) - (b.totalScore || 0) },
      TWK: { a: a.scores?.TWK || 0, b: b.scores?.TWK || 0, delta: (a.scores?.TWK || 0) - (b.scores?.TWK || 0) },
      TIU: { a: a.scores?.TIU || 0, b: b.scores?.TIU || 0, delta: (a.scores?.TIU || 0) - (b.scores?.TIU || 0) },
      TKP: { a: a.scores?.TKP || 0, b: b.scores?.TKP || 0, delta: (a.scores?.TKP || 0) - (b.scores?.TKP || 0) },
      avgSec: { a: avgA, b: avgB, delta: avgA - avgB }
    };
  }

  // Export for Node verification script
  if (typeof window !== 'undefined') {
    window.CPNSEngine = {
      evaluateExam,
      computeIntegratedScore,
      computeStreak,
      buildActivityCalendar,
      compareHistoryEntries,
      FORMASI_RULES
    };
  }

  // --- Data Registries & O(1) Precomputed Indexes (10.000 Soal) ---
  const BANK = Array.isArray(window.CPNS_BANK) ? window.CPNS_BANK : [];
  const BANK_BY_ID = new Map(BANK.map((q) => [q.id, q]));
  const BANK_BY_PAKET = new Map();
  const BANK_BY_SUBTEST = { TWK: [], TIU: [], TKP: [] };
  const TOPICS_BY_SUBTEST = { ALL: new Set(), TWK: new Set(), TIU: new Set(), TKP: new Set() };
  for (const q of BANK) {
    if (!BANK_BY_PAKET.has(q.paket)) BANK_BY_PAKET.set(q.paket, []);
    BANK_BY_PAKET.get(q.paket).push(q);
    if (BANK_BY_SUBTEST[q.subtest]) BANK_BY_SUBTEST[q.subtest].push(q);
    TOPICS_BY_SUBTEST.ALL.add(q.topic);
    if (TOPICS_BY_SUBTEST[q.subtest]) TOPICS_BY_SUBTEST[q.subtest].add(q.topic);
  }
  const ALL_PAKET_NUMS = [...BANK_BY_PAKET.keys()].sort((a, b) => a - b);
  const MATERI = window.CPNS_MATERI || { modules: [], flashcards: [] };

  // --- App State ---
  const state = {
    view: 'home',
    activeTab: 'simulasi',
    formasi: 'umum',
    drillSource: 'all',
    drillSubtest: 'ALL',
    drillTopic: 'ALL',
    materiView: 'modules',
    materiSub: 'ALL',
    materiSearch: '',
    fcIndex: 0,
    fcFlipped: false,
    fcOnlyUnmastered: false,
    fcDeck: [],
    bankLimit: 25,
    bankRevealedIds: new Set(),
    bankFiltered: [],
    chartMetric: 'total',
    session: null,
    navSubFilter: 'ALL',
    lastResult: null,
    resultEvalFilter: 'wrong',
    resultEvalSub: 'ALL',
    resultEvalLimit: 10,
    reviewFilter: 'all',
    reviewSub: 'ALL',
    timerHandle: null,
    lastTickMs: null,
    tickCounter: 0,
    confirmCallback: null,
    ttsSpeaking: false,
    blitz: null,
    blitzHandle: null,
    prefs: Object.assign(
      {
        theme: 'light',
        fontScale: 1,
        sound: true,
        shuffleQuestions: false,
        bknSkin: false,
        subtestOrder: 'TWK-TIU-TKP',
        focusGuard: false,
        dailyGoal: 30,
        targetInstansi: 'Instansi Impian Anda',
        targetDate: '',
        targetScore: 420,
        blitzBest: 0
      },
      readStore(STORAGE_PREFS, {})
    ),
    mastery: readStore(STORAGE_MASTERY, {}),
    daily: readStore(STORAGE_DAILY, { byDate: {} }),
    flashcards: readStore(STORAGE_FLASHCARDS, { knownIds: [] })
  };

  // --- Web Speech API (TTS Bahasa Indonesia untuk Aksesibilitas & Belajar Audio) ---
  function stopSpeech() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    state.ttsSpeaking = false;
    const btn = typeof document !== 'undefined' ? $('btn-tts-exam') : null;
    if (btn) {
      btn.classList.remove('speaking');
      btn.innerHTML = `${IC.volume} Baca`;
    }
  }

  function toggleSpeechForQuestion(q) {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      showToast('Browser Anda belum mendukung fitur Pembaca Suara (TTS).', 'warn');
      return;
    }
    if (state.ttsSpeaking) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const parts = [
      `${q.subtest}, topik ${q.topic}.`,
      q.question,
      ...q.options.map((opt, idx) => `Pilihan ${LETTERS[idx]}: ${opt}.`)
    ];
    const utter = new SpeechSynthesisUtterance(parts.join(' '));
    utter.lang = 'id-ID';
    utter.rate = 1.02;
    const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
    const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('id'));
    if (idVoice) utter.voice = idVoice;
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    state.ttsSpeaking = true;
    const btn = $('btn-tts-exam');
    if (btn) {
      btn.classList.add('speaking');
      btn.innerHTML = `${IC.stop} Hentikan`;
    }
    window.speechSynthesis.speak(utter);
  }

  const $ = (id) => document.getElementById(id);

  // --- Toast & Custom Confirm ---
  function showToast(msg, variant) {
    const box = $('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = `toast ${variant || ''}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s';
      setTimeout(() => el.remove(), 260);
    }, 2800);
  }

  function askConfirm(title, msg, onConfirm, isDanger) {
    $('confirm-modal-title').textContent = title;
    $('confirm-modal-msg').textContent = msg;
    const okBtn = $('btn-confirm-ok');
    okBtn.className = `btn ${isDanger ? 'btn-danger' : 'btn-primary'}`;
    state.confirmCallback = onConfirm;
    $('confirm-modal').classList.remove('hidden');
  }

  // --- Mastery & Daily Log Persistence ---
  function getMasteryRecord(qId) {
    return state.mastery[qId] || {
      attempts: 0,
      bestScore: 0,
      lastScore: null,
      inMistakeBank: false,
      bookmarked: false,
      note: '',
      totalTimeSec: 0
    };
  }

  function saveMastery() {
    writeStore(STORAGE_MASTERY, state.mastery);
  }

  function saveDaily() {
    writeStore(STORAGE_DAILY, state.daily);
  }

  function saveFlashcards() {
    writeStore(STORAGE_FLASHCARDS, state.flashcards);
  }

  function recordQuestionAttempt(q, ans, secSpent) {
    if (!q || ans === null || ans === undefined) return;
    const pts = q.subtest === 'TKP' ? (q.scores[ans] || 0) : (ans === q.answer ? 5 : 0);
    const rec = getMasteryRecord(q.id);
    rec.attempts += 1;
    rec.lastScore = pts;
    rec.bestScore = Math.max(rec.bestScore || 0, pts);
    rec.inMistakeBank = pts < 5;
    rec.totalTimeSec = (rec.totalTimeSec || 0) + Math.max(0, Math.round(secSpent || 0));
    state.mastery[q.id] = rec;
  }

  function addDailyCount(delta) {
    if (!delta || delta <= 0) return;
    if (!state.daily.byDate) state.daily.byDate = {};
    const key = getDateKey();
    state.daily.byDate[key] = (state.daily.byDate[key] || 0) + delta;
    saveDaily();
  }

  function toggleBookmark(qId) {
    const rec = getMasteryRecord(qId);
    rec.bookmarked = !rec.bookmarked;
    state.mastery[qId] = rec;
    saveMastery();
    showToast(rec.bookmarked ? 'Soal disimpan ke Bookmark' : 'Bookmark dihapus', rec.bookmarked ? 'success' : '');
    return rec.bookmarked;
  }

  function saveQuestionNote(qId, text) {
    const rec = getMasteryRecord(qId);
    rec.note = String(text || '').trim();
    state.mastery[qId] = rec;
    saveMastery();
    showToast('Catatan pribadi tersimpan', 'success');
  }

  function getMistakeIds() {
    return BANK.filter((q) => state.mastery[q.id]?.inMistakeBank).map((q) => q.id);
  }

  function getBookmarkIds() {
    return BANK.filter((q) => state.mastery[q.id]?.bookmarked).map((q) => q.id);
  }

  function getUnseenIds() {
    return BANK.filter((q) => !state.mastery[q.id]?.attempts).map((q) => q.id);
  }

  // --- Preferences & View Switching ---
  function applyPrefs() {
    document.documentElement.setAttribute('data-theme', state.prefs.theme || 'light');
    document.documentElement.style.setProperty('--font-scale', String(state.prefs.fontScale || 1));
    $('theme-icon').innerHTML = state.prefs.theme === 'dark' ? IC.sun : IC.moon;
    const soundBtn = $('btn-sound');
    if (soundBtn) {
      soundBtn.innerHTML = state.prefs.sound ? IC.bell : IC.bellOff;
      soundBtn.classList.toggle('muted-off', !state.prefs.sound);
    }
    const shuf = $('opt-shuffle-questions');
    if (shuf) shuf.checked = Boolean(state.prefs.shuffleQuestions);
    const snd = $('opt-sound-alerts');
    if (snd) snd.checked = Boolean(state.prefs.sound);
    const bknOpt = $('opt-bkn-skin');
    if (bknOpt) bknOpt.checked = Boolean(state.prefs.bknSkin);
    const fgOpt = $('opt-focus-guard');
    if (fgOpt) fgOpt.checked = Boolean(state.prefs.focusGuard);
    const ordOpt = $('opt-subtest-order');
    if (ordOpt) ordOpt.value = state.prefs.subtestOrder || 'TWK-TIU-TKP';

    document.body.classList.toggle('bkn-mode', Boolean(state.prefs.bknSkin));
    const bknBtn = $('btn-bkn-toggle');
    if (bknBtn) bknBtn.classList.toggle('active', Boolean(state.prefs.bknSkin));

    if (window.Scratchpad) window.Scratchpad.refreshTheme();
    writeStore(STORAGE_PREFS, state.prefs);
  }

  function setView(name) {
    stopSpeech();
    if (name !== 'blitz') stopBlitzTimer();
    state.view = name;
    ['home', 'exam', 'blitz', 'result', 'review'].forEach((v) => {
      $(`view-${v}`).classList.toggle('hidden', v !== name);
    });
    const inExam = name === 'exam';
    document.body.classList.toggle('in-exam', inExam);
    document.body.classList.toggle('bkn-mode', inExam && Boolean(state.prefs.bknSkin));
    $('exam-topbar-meta').classList.toggle('hidden', !inExam);
    $('exam-timer-box').classList.toggle('hidden', !inExam || !state.session?.timed);
    $('btn-bkn-toggle').classList.toggle('hidden', !inExam);
    $('btn-pause-exam').classList.toggle('hidden', !inExam);
    $('btn-scratchpad-top').classList.toggle('hidden', !inExam);
    $('btn-finish-top').classList.toggle('hidden', !inExam);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function switchTab(target) {
    state.activeTab = target;
    document.querySelectorAll('.tab').forEach((t) => {
      const on = t.getAttribute('data-tab') === target;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
    });
    ['simulasi', 'latihan', 'materi', 'bank', 'riwayat'].forEach((id) => {
      $(`tab-${id}`).classList.toggle('hidden', id !== target);
    });
    if (target === 'materi') renderMateriTab();
    if (target === 'bank') renderBankExplorer();
    if (target === 'riwayat') renderStatsAndHistory();
    if (target === 'latihan') renderDrillTab();
  }

  // --- Packet & Pool Builders ---
  function orderQuestionsByStrategy(list, doShuffleInside) {
    const seq = (state.prefs.subtestOrder || 'TWK-TIU-TKP').split('-');
    const out = [];
    for (const sub of seq) {
      const part = list.filter((q) => q.subtest === sub);
      if (doShuffleInside) out.push(...shuffle(part));
      else out.push(...part.sort((a, b) => a.id.localeCompare(b.id)));
    }
    return out;
  }

  function getPaketQuestions(paketNum) {
    const list = BANK_BY_PAKET.get(paketNum) || [];
    return orderQuestionsByStrategy(list, Boolean(state.prefs.shuffleQuestions));
  }

  function buildRandomFullCAT() {
    const pick = (sub, n) => shuffle(BANK_BY_SUBTEST[sub] || []).slice(0, n);
    const pool = [...pick('TWK', 30), ...pick('TIU', 35), ...pick('TKP', 45)];
    return orderQuestionsByStrategy(pool, true);
  }

  function getFilteredDrillPool() {
    return BANK.filter((q) => {
      const rec = state.mastery[q.id];
      if (state.drillSource === 'unseen' && rec && rec.attempts > 0) return false;
      if (state.drillSource === 'mistakes' && !(rec && rec.inMistakeBank)) return false;
      if (state.drillSource === 'bookmarks' && !(rec && rec.bookmarked)) return false;
      if (state.drillSubtest !== 'ALL' && q.subtest !== state.drillSubtest) return false;
      if (state.drillTopic !== 'ALL' && q.topic !== state.drillTopic) return false;
      return true;
    });
  }

  // --- HOME DASHBOARD RENDERING ---
  function renderHome() {
    $('stat-total').textContent = BANK.length.toLocaleString('id-ID');
    $('stat-twk').textContent = BANK_BY_SUBTEST.TWK.length.toLocaleString('id-ID');
    $('stat-tiu').textContent = BANK_BY_SUBTEST.TIU.length.toLocaleString('id-ID');
    $('stat-tkp').textContent = BANK_BY_SUBTEST.TKP.length.toLocaleString('id-ID');

    const blitzBestEl = $('blitz-best-badge');
    if (blitzBestEl) blitzBestEl.textContent = `Rekor: ${state.prefs.blitzBest || 0}`;

    renderDailyPulse();
    renderTargetCard();
    renderResumeBanner();
    renderSmartRecommendation();
    renderPaketCards();
    renderDrillTab();
    renderStatsAndHistory();
    updateFlashcardBadge();
  }

  function renderTargetCard() {
    const history = readStore(STORAGE_HISTORY, []);
    const bestFull = history
      .filter((h) => h.isFullCAT)
      .sort((a, b) => b.totalScore - a.totalScore)[0];
    const targetScore = Number(state.prefs.targetScore) || 420;
    const instansi = state.prefs.targetInstansi || 'Instansi Impian Anda';
    const bestVal = bestFull ? bestFull.totalScore : 0;
    const pct = Math.min(100, Math.round((bestVal / targetScore) * 100));

    $('target-instansi-label').textContent = `Target: ${instansi}`;
    $('target-score-meta').textContent = bestFull
      ? `Target Skor SKD: ${targetScore}/550 · Skor Terbaik Anda: ${bestVal}/550`
      : `Target Skor SKD: ${targetScore}/550 · Selesaikan 1 Tryout CAT untuk mengukur jarak target`;
    $('target-score-bar').style.width = `${pct}%`;
    $('target-pct-label').textContent = `${pct}%`;

    const badge = $('target-countdown-badge');
    if (state.prefs.targetDate) {
      const targetDt = new Date(`${state.prefs.targetDate}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const diffDays = Math.ceil((targetDt.getTime() - today.getTime()) / 86400000);
      if (diffDays > 0) badge.textContent = `H-${diffDays} menuju tes SKD`;
      else if (diffDays === 0) badge.textContent = 'Hari-H tes SKD';
      else badge.textContent = state.prefs.targetDate;
    } else {
      badge.textContent = 'Atur jadwal tes';
    }
  }

  function renderDailyPulse() {
    const todayCount = (state.daily.byDate && state.daily.byDate[getDateKey()]) || 0;
    const goal = state.prefs.dailyGoal || 30;
    const streak = computeStreak(state.daily.byDate);
    const mistakes = getMistakeIds().length;
    const bookmarks = getBookmarkIds().length;
    const mastered = BANK.filter((q) => (state.mastery[q.id]?.bestScore || 0) === 5).length;
    const masteredPct = BANK.length ? Math.round((mastered / BANK.length) * 100) : 0;

    $('stat-streak').textContent = `${streak} hari`;
    $('stat-today').textContent = todayCount;
    $('stat-daily-goal').textContent = goal;
    $('daily-goal-bar').style.width = `${Math.min(100, Math.round((todayCount / goal) * 100))}%`;
    $('stat-mistakes').textContent = `${mistakes} soal`;
    $('stat-bookmarks').textContent = `${bookmarks} soal`;
    $('stat-mastered-pct').textContent = `${masteredPct}%`;
  }

  function renderResumeBanner() {
    const saved = readStore(STORAGE_SESSION, null);
    const hasResume = saved && Array.isArray(saved.questionIds) && saved.questionIds.length > 0;
    $('resume-banner').classList.toggle('hidden', !hasResume);
    if (hasResume) {
      const answered = (saved.answers || []).filter((a) => a !== null && a !== undefined).length;
      const remTxt = saved.timed && typeof saved.remainingSec === 'number'
        ? ` · Sisa waktu ${formatClock(saved.remainingSec)}`
        : '';
      $('resume-info').textContent = `${saved.title} · ${answered}/${saved.questionIds.length} soal terjawab${remTxt}`;
    }
  }

  function renderSmartRecommendation() {
    const banner = $('smart-rec-banner');
    const mistakes = getMistakeIds();
    const topicStats = computeGlobalTopicMastery().filter((t) => t.attempted > 0);
    const weakest = topicStats.sort((a, b) => a.accuracy - b.accuracy)[0];

    if (mistakes.length >= 5) {
      banner.classList.remove('hidden');
      $('smart-rec-desc').textContent = `Anda memiliki ${mistakes.length} soal di Bank Salah (< 5 poin). Selesaikan remedial cepat untuk menaikkan skor SKD secara terukur.`;
      $('btn-smart-rec-action').textContent = 'Mulai Remedial →';
      $('btn-smart-rec-action').onclick = () => launchQuestionPool(`Remedial Bank Salah`, mistakes.map((id) => BANK_BY_ID.get(id)).filter(Boolean), 20, 'study');
    } else if (weakest && weakest.accuracy < 75) {
      banner.classList.remove('hidden');
      $('smart-rec-desc').textContent = `Topik terlemah Anda saat ini: ${weakest.subtest} · ${weakest.topic} (akurasi ${weakest.accuracy}%). Latih fokus topik ini sekarang.`;
      $('btn-smart-rec-action').textContent = `Latih ${weakest.topic} →`;
      $('btn-smart-rec-action').onclick = () => startDrill(weakest.subtest, weakest.topic, 15, 'study', 'all');
    } else {
      banner.classList.add('hidden');
    }
  }

  function renderPaketCards() {
    const history = readStore(STORAGE_HISTORY, []);
    const featuredPakets = ALL_PAKET_NUMS.filter((p) => p <= 8);
    const expansionPakets = ALL_PAKET_NUMS.filter((p) => p >= 9 && p <= 90);
    const descriptions = {
      1: 'Fokus FR SKD CPNS 2024 Gelombang I — penalaran TWK, analogi kalimat & tabel P–Q TIU, serta anti-radikalisme TKP.',
      2: 'Fokus FR SKD CPNS 2024 Gelombang II — studi kasus BerAKHLAK, deret bertingkat, figural matriks, dan pelayanan publik.',
      3: 'Kompilasi SKD 2023–2024 — pasal amandemen UUD 1945, EYD V, silogisme kontraposisi, dan jejaring kerja ASN.',
      4: 'Simulasi Prediksi HOTS — kasus birokrasi modern, soal cerita proyek terhenti, figural rotasi/pencerminan, dan TIK SPBE.',
      5: 'FR 2025 HOTS — studi kasus tata kelola digital/AI ASN, pasal kunci UUD, penalaran analitis & figural terbaru.',
      6: 'FR Penalaran & Konstitusi — sejarah Sumpah Pemuda/BPUPKI, 9 nilai KPK, pekerjaan gabungan, dan figural jam/Z-shape.',
      7: 'Birokrasi Modern & Logika — UU PDP/SPBE, checks & balances lembaga negara, perbandingan 3 variabel, dan figural matriks.',
      8: 'Grand Tryout HOTS — pembeda halus TWK, soal analitis & deret prima, 8 figural lanjutan, dan dilema etik TKP.'
    };

    const cardsHtml = featuredPakets
      .map((p) => {
        const qs = BANK_BY_PAKET.get(p) || [];
        const best = history
          .filter((h) => h.paketKey === `paket-${p}`)
          .sort((a, b) => b.totalScore - a.totalScore)[0];
        const bestBadge = best
          ? `<span class="badge ${best.passed ? 'badge-pass' : 'badge-fail'}">Terbaik: ${best.totalScore}/550</span>`
          : p >= 6
            ? `<span class="badge badge-pass">${p === 8 ? 'HOTS' : 'Baru'}</span>`
            : `<span class="badge badge-source">Kurasi utama</span>`;
        return `<div class="paket-card ${p >= 6 ? 'paket-new' : ''}">
          <div>
            <div class="paket-top">
              <h3>Paket Tryout ${p}</h3>
              ${bestBadge}
            </div>
            <p>${esc(descriptions[p] || `Paket tryout SKD CPNS lengkap (${qs.length} soal).`)}</p>
            <div class="paket-badges">
              <span class="badge badge-twk">30 TWK</span>
              <span class="badge badge-tiu">35 TIU</span>
              <span class="badge badge-tkp">45 TKP</span>
            </div>
          </div>
          <button type="button" class="btn btn-primary btn-block" data-start-paket="${p}">
            Mulai Paket ${p} (${qs.length} Soal)
          </button>
        </div>`;
      })
      .join('');

    const randomCard = `<div class="paket-card paket-random">
      <div>
        <div class="paket-top">
          <h3>Paket Acak (Random CAT)</h3>
          <span class="badge badge-topic">Dinamis 10.000 Soal</span>
        </div>
        <p>Mengacak 110 soal proporsional (30 TWK, 35 TIU, 45 TKP) dari seluruh ${BANK.length.toLocaleString('id-ID')} bank soal agar tiap latihan selalu baru.</p>
        <div class="paket-badges">
          <span class="badge badge-twk">Acak TWK</span>
          <span class="badge badge-tiu">Acak TIU</span>
          <span class="badge badge-tkp">Acak TKP</span>
        </div>
      </div>
      <button type="button" class="btn btn-primary btn-block" id="btn-start-random">
        Mulai Simulasi Acak (110 Soal)
      </button>
    </div>`;

    $('paket-grid').innerHTML = cardsHtml + randomCard;

    $('paket-grid').querySelectorAll('[data-start-paket]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const p = Number(btn.getAttribute('data-start-paket'));
        startFullCAT(`paket-${p}`, `Simulasi CAT — Paket ${p}`, getPaketQuestions(p));
      });
    });

    const randBtn = $('btn-start-random');
    if (randBtn) {
      randBtn.addEventListener('click', () => {
        startFullCAT('random', 'Simulasi CAT — Paket Acak', buildRandomFullCAT());
      });
    }

    // Expansion Pakets 9..90 Selector + Quick Pills
    const expCard = $('paket-expansion-card');
    if (expCard) {
      expCard.classList.toggle('hidden', expansionPakets.length === 0);
      if (expansionPakets.length > 0) {
        const sel = $('select-expansion-paket');
        sel.innerHTML = expansionPakets
          .map((p) => {
            const best = history.filter((h) => h.paketKey === `paket-${p}`).sort((a, b) => b.totalScore - a.totalScore)[0];
            const tag = best ? ` — Terbaik: ${best.totalScore}/550` : ' (110 Soal)';
            return `<option value="${p}">Paket Tryout ${p}${tag}</option>`;
          })
          .join('');

        const quickList = [9, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 90].filter((p) => expansionPakets.includes(p));
        const pillsEl = $('expansion-quick-pills');
        pillsEl.innerHTML = quickList
          .map((p) => {
            const done = history.some((h) => h.paketKey === `paket-${p}`);
            return `<button type="button" class="exp-pill ${done ? 'done' : ''}" data-exp-paket="${p}">Paket ${p}${done ? ' ✓' : ''}</button>`;
          })
          .join('');
        pillsEl.querySelectorAll('[data-exp-paket]').forEach((b) => {
          b.addEventListener('click', () => {
            const p = Number(b.getAttribute('data-exp-paket'));
            startFullCAT(`paket-${p}`, `Simulasi CAT — Paket ${p}`, getPaketQuestions(p));
          });
        });
      }
    }
  }

  // --- TAB 2: LATIHAN & REMEDIAL ---
  function renderDrillTab() {
    const mistakes = getMistakeIds().length;
    const bookmarks = getBookmarkIds().length;
    const unseen = getUnseenIds().length;
    $('qd-mistake-cnt').textContent = mistakes;
    $('qd-bookmark-cnt').textContent = bookmarks;
    $('qd-unseen-cnt').textContent = unseen;
    $('btn-qd-mistakes').disabled = mistakes === 0;
    $('btn-qd-bookmarks').disabled = bookmarks === 0;
    $('btn-qd-unseen').disabled = unseen === 0;

    $('drill-source-row').querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-source') === state.drillSource);
    });
    renderDrillTopics();
  }

  function renderDrillTopics() {
    const basePool = BANK.filter((q) => {
      const rec = state.mastery[q.id];
      if (state.drillSource === 'unseen' && rec && rec.attempts > 0) return false;
      if (state.drillSource === 'mistakes' && !(rec && rec.inMistakeBank)) return false;
      if (state.drillSource === 'bookmarks' && !(rec && rec.bookmarked)) return false;
      if (state.drillSubtest !== 'ALL' && q.subtest !== state.drillSubtest) return false;
      return true;
    });

    const topicCounts = {};
    basePool.forEach((q) => {
      topicCounts[q.topic] = (topicCounts[q.topic] || 0) + 1;
    });

    const topics = Object.keys(topicCounts).sort();
    if (state.drillTopic !== 'ALL' && !topicCounts[state.drillTopic]) {
      state.drillTopic = 'ALL';
    }

    const row = $('drill-topic-row');
    row.innerHTML = [
      `<button type="button" class="chip ${state.drillTopic === 'ALL' ? 'active' : ''}" data-topic="ALL">Semua Topik (${basePool.length})</button>`,
      ...topics.map(
        (t) => `<button type="button" class="chip ${state.drillTopic === t ? 'active' : ''}" data-topic="${esc(t)}">${esc(t)} (${topicCounts[t]})</button>`
      )
    ].join('');

    row.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drillTopic = btn.getAttribute('data-topic');
        renderDrillTopics();
      });
    });

    const pool = getFilteredDrillPool();
    $('drill-available-info').textContent = `Tersedia ${pool.length} soal sesuai filter Anda.`;
    $('btn-start-drill').disabled = pool.length === 0;
  }

  // --- TAB 3: MATERI & FLASHCARDS ---
  function updateFlashcardBadge() {
    const total = (MATERI.flashcards || []).length;
    const known = (state.flashcards.knownIds || []).filter((id) => (MATERI.flashcards || []).some((f) => f.id === id)).length;
    const badge = $('fc-progress-badge');
    if (badge) badge.textContent = `${known}/${total}`;
  }

  function renderMateriTab() {
    const isModules = state.materiView === 'modules';
    const isLab = state.materiView === 'lab';
    const isFc = state.materiView === 'flashcards';
    $('materi-modules-grid').classList.toggle('hidden', !isModules);
    $('materi-search-wrap').classList.toggle('hidden', !isModules);
    $('interactive-lab-panel').classList.toggle('hidden', !isLab);
    $('flashcard-panel').classList.toggle('hidden', !isFc);

    document.querySelectorAll('[data-materi-view]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-materi-view') === state.materiView);
    });

    if (isModules) renderMateriModules();
    else if (isLab) window.InteractiveLab?.render();
    else renderFlashcards();
  }

  function getLabModeForModule(mod) {
    if (!mod) return 'frac';
    if (mod.id === 'twk-bahasa') return 'baku';
    if (mod.subtest === 'TWK') return 'match';
    if (mod.id === 'tiu-logika' || mod.id === 'tiu-figural') return 'logic';
    if (mod.subtest === 'TIU') return 'frac';
    return 'tkp';
  }

  function renderMateriModules() {
    const q = state.materiSearch.trim().toLowerCase();
    const list = (MATERI.modules || []).filter((m) => {
      if (state.materiSub !== 'ALL' && m.subtest !== state.materiSub) return false;
      if (!q) return true;
      const hay = [
        m.title,
        m.summary,
        m.tips,
        ...(m.points || []).map((p) => `${p.heading} ${p.body}`),
        ...(m.table ? [m.table.headers.join(' '), ...m.table.rows.map((r) => r.join(' '))] : [])
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    const grid = $('materi-modules-grid');
    if (list.length === 0) {
      grid.innerHTML = `<div class="card"><p class="muted" style="margin:0;">Tidak ditemukan ringkasan materi yang cocok dengan kata kunci tersebut.</p></div>`;
      return;
    }

    grid.innerHTML = list
      .map((m) => {
        const ptsHtml = (m.points || [])
          .map((p) => `<li><strong>${esc(p.heading)}</strong><span>${esc(p.body)}</span></li>`)
          .join('');
        return `<article class="card materi-card" data-module-id="${esc(m.id)}">
          <div>
            <div class="materi-card-head">
              <span class="badge badge-${m.subtest.toLowerCase()}">${m.subtest}</span>
              <span class="badge badge-topic">${esc(m.badge || 'Ringkasan')}</span>
            </div>
            <h3>${esc(m.title)}</h3>
            <p class="materi-summary">${esc(m.summary)}</p>
          </div>
          <ul class="materi-points">${ptsHtml}</ul>
          ${m.table ? renderTableHtml(m.table) : ''}
          ${m.tips ? `<div class="materi-tip"><strong>Trik cepat CAT:</strong> ${esc(m.tips)}</div>` : ''}
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-open-lab="${getLabModeForModule(m)}">${IC.flask} Lab Interaktif</button>
            <button type="button" class="btn btn-secondary btn-sm" data-drill-sub-only="${m.subtest}">Latih Soal ${m.subtest} →</button>
          </div>
        </article>`;
      })
      .join('');

    grid.querySelectorAll('[data-open-lab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-open-lab');
        state.materiView = 'lab';
        renderMateriTab();
        window.InteractiveLab?.openMode(mode);
      });
    });

    grid.querySelectorAll('[data-drill-sub-only]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startDrill(btn.getAttribute('data-drill-sub-only'), 'ALL', 15, 'study', 'all');
      });
    });
  }

  function rebuildFlashcardDeck(doShuffle) {
    const knownSet = new Set(state.flashcards.knownIds || []);
    let cards = (MATERI.flashcards || []).filter((c) => {
      if (state.materiSub !== 'ALL' && c.subtest !== state.materiSub) return false;
      if (state.fcOnlyUnmastered && knownSet.has(c.id)) return false;
      return true;
    });
    if (doShuffle) cards = shuffle(cards);
    state.fcDeck = cards;
    if (state.fcIndex >= state.fcDeck.length) state.fcIndex = 0;
    state.fcFlipped = false;
  }

  function renderFlashcards(keepDeck) {
    if (!keepDeck || state.fcDeck.length === 0) rebuildFlashcardDeck(false);
    updateFlashcardBadge();

    const allInSub = (MATERI.flashcards || []).filter((c) => state.materiSub === 'ALL' || c.subtest === state.materiSub);
    const knownSet = new Set(state.flashcards.knownIds || []);
    const knownInSub = allInSub.filter((c) => knownSet.has(c.id)).length;
    const pct = allInSub.length ? Math.round((knownInSub / allInSub.length) * 100) : 0;

    $('fc-mastered-label').textContent = `${knownInSub}/${allInSub.length} dikuasai (${pct}%)`;
    $('fc-progress-fill').style.width = `${pct}%`;

    const cardEl = $('fc-card');
    if (state.fcDeck.length === 0) {
      $('fc-counter-label').textContent = 'Semua kartu sudah dikuasai';
      cardEl.classList.remove('flipped');
      $('fc-front-sub').textContent = 'Selesai';
      $('fc-front-sub').className = 'badge badge-pass';
      $('fc-front-topic').textContent = 'Tuntas';
      $('fc-front-known').classList.add('hidden');
      $('fc-front-text').textContent = 'Semua flashcard pada filter ini telah dikuasai. Matikan filter "Hanya yang belum hafal" atau klik Reset Progres untuk mengulang.';
      $('fc-back-text').textContent = 'Siap mengerjakan tryout CAT penuh.';
      return;
    }

    const card = state.fcDeck[state.fcIndex];
    const isKnown = knownSet.has(card.id);
    $('fc-counter-label').textContent = `Kartu ${state.fcIndex + 1} / ${state.fcDeck.length}`;
    cardEl.classList.toggle('flipped', state.fcFlipped);
    $('fc-front-sub').textContent = card.subtest;
    $('fc-front-sub').className = `badge badge-${card.subtest.toLowerCase()}`;
    $('fc-front-topic').textContent = card.topic;
    $('fc-back-topic').textContent = `${card.subtest} · ${card.topic}`;
    $('fc-front-known').classList.toggle('hidden', !isKnown);
    $('fc-front-text').textContent = card.front;
    $('fc-back-text').textContent = card.back;
  }

  // --- TAB 4: BANK SOAL EXPLORER ---
  function syncBankTopicOptions() {
    const sel = $('bank-filter-topic');
    if (!sel) return;
    const sub = $('bank-filter-sub').value || 'ALL';
    const prev = sel.value || 'ALL';
    const topics = [...(TOPICS_BY_SUBTEST[sub] || TOPICS_BY_SUBTEST.ALL)].sort();
    sel.innerHTML = `<option value="ALL">Semua Topik (${topics.length})</option>` +
      topics.map((t) => `<option value="${esc(t)}">${esc(t)}</option>`).join('');
    sel.value = topics.includes(prev) ? prev : 'ALL';
  }

  function renderBankExplorer() {
    const topicSel = $('bank-filter-topic');
    if (topicSel && topicSel.options.length <= 1) syncBankTopicOptions();
    const qStr = ($('bank-search').value || '').trim().toLowerCase();
    const sub = $('bank-filter-sub').value;
    const topic = topicSel ? topicSel.value : 'ALL';
    const paket = $('bank-filter-paket').value;
    const status = $('bank-filter-status').value;
    const revealAll = $('bank-reveal-toggle').checked;

    const filtered = BANK.filter((q) => {
      if (sub !== 'ALL' && q.subtest !== sub) return false;
      if (topic !== 'ALL' && q.topic !== topic) return false;
      if (paket === 'curated' && q.paket > 8) return false;
      else if (paket === 'expansion' && q.paket <= 8) return false;
      else if (paket !== 'ALL' && paket !== 'curated' && paket !== 'expansion' && String(q.paket) !== paket) return false;
      const rec = state.mastery[q.id];
      if (status === 'mistakes' && !(rec && rec.inMistakeBank)) return false;
      if (status === 'bookmarks' && !(rec && rec.bookmarked)) return false;
      if (status === 'noted' && !(rec && rec.note)) return false;
      if (status === 'mastered' && !((rec?.bestScore || 0) === 5)) return false;
      if (status === 'unseen' && rec && rec.attempts > 0) return false;
      if (!qStr) return true;
      const hay = `${q.id} ${q.topic} ${q.question} ${q.options.join(' ')} ${q.explanation} ${rec?.note || ''}`.toLowerCase();
      return hay.includes(qStr);
    });

    state.bankFiltered = filtered;
    const visible = filtered.slice(0, state.bankLimit);
    $('bank-count-info').textContent = `Menampilkan ${visible.length.toLocaleString('id-ID')} dari ${filtered.length.toLocaleString('id-ID')} soal`;
    const drillFiltBtn = $('btn-drill-bank-filtered');
    if (drillFiltBtn) drillFiltBtn.disabled = filtered.length === 0;
    $('bank-more-wrap').classList.toggle('hidden', visible.length >= filtered.length);

    const listEl = $('bank-list');
    if (visible.length === 0) {
      listEl.innerHTML = `<div class="card"><p class="muted" style="margin:0;">Tidak ada soal yang cocok dengan filter pencarian Anda.</p></div>`;
      return;
    }

    listEl.innerHTML = visible
      .map((q) => {
        const rec = getMasteryRecord(q.id);
        const showAns = revealAll || state.bankRevealedIds.has(q.id);
        const hasFig = Boolean(q.figural && window.FiguralRenderer);
        const isFigOpts = hasFig && Array.isArray(q.figural.optionCells) && q.figural.optionCells.length === 5;

        const optsHtml = q.options
          .map((optText, i) => {
            const cls = ['option-btn'];
            let pill = '';
            if (showAns) {
              if (q.subtest === 'TKP') {
                const sc = q.scores[i];
                if (sc === 5) cls.push('correct');
                pill = `<span class="opt-score-pill ${sc === 5 ? 's5' : sc === 4 ? 's4' : ''}">${sc} Poin</span>`;
              } else if (i === q.answer) {
                cls.push('correct');
                pill = `<span class="opt-score-pill s5">Kunci</span>`;
              }
            }
            const body = isFigOpts
              ? `${window.FiguralRenderer.renderCell(q.figural.optionCells[i], 76)}<span class="opt-text">${esc(optText)}</span>`
              : `<span class="opt-text">${esc(optText)}</span>`;
            return `<div class="${cls.join(' ')}" style="cursor:default;"><span class="opt-letter">${LETTERS[i]}</span>${body}${pill}</div>`;
          })
          .join('');

        const statusChip = rec.inMistakeBank
          ? `<span class="badge badge-fail">Bank Salah</span>`
          : rec.bestScore === 5
            ? `<span class="badge badge-pass">Dikuasai</span>`
            : '';

        return `<article class="card review-item">
          <div class="q-meta-bar">
            <div class="q-meta-left">
              <span class="q-number">${esc(q.id)}</span>
              <span class="badge badge-${q.subtest.toLowerCase()}">${q.subtest} · Paket ${q.paket}</span>
              <span class="badge badge-topic">${esc(q.topic)}</span>
              ${statusChip}
            </div>
            <div class="q-meta-actions">
              <button type="button" class="q-tool-btn ${rec.bookmarked ? 'bookmarked' : ''}" data-bank-bm="${esc(q.id)}">${rec.bookmarked ? `${IC.bookmarkFill} Tersimpan` : `${IC.bookmark} Bookmark`}</button>
              <button type="button" class="q-tool-btn" data-bank-reveal="${esc(q.id)}">${showAns ? 'Sembunyikan Kunci' : 'Lihat Pembahasan'}</button>
            </div>
          </div>
          <div class="q-body">${esc(q.question)}</div>
          ${renderTableHtml(q.table)}
          ${hasFig ? window.FiguralRenderer.renderPrompt(q.figural) : ''}
          <div class="options-list ${isFigOpts ? 'options-figural' : ''}">${optsHtml}</div>
          ${showAns ? (window.CPNSStudyGuide
            ? window.CPNSStudyGuide.renderMasteryBlock(q, { showDiagnosis: false, compact: true })
            : `<div class="explanation-box"><strong class="exp-head">Pembahasan</strong><div>${esc(q.explanation)}</div></div>`) : ''}
          <div class="note-box">
            <label class="note-label">Catatan Pribadi</label>
            <div class="note-row">
              <input type="text" class="text-input" data-note-input="${esc(q.id)}" value="${esc(rec.note || '')}" placeholder="Tambah catatan / pengingat untuk soal ini..." />
              <button type="button" class="btn btn-secondary btn-sm" data-save-note="${esc(q.id)}">Simpan</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    listEl.querySelectorAll('[data-bank-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBookmark(btn.getAttribute('data-bank-bm'));
        renderDailyPulse();
        renderBankExplorer();
      });
    });
    listEl.querySelectorAll('[data-bank-reveal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bank-reveal');
        if (state.bankRevealedIds.has(id)) state.bankRevealedIds.delete(id);
        else state.bankRevealedIds.add(id);
        renderBankExplorer();
      });
    });
    listEl.querySelectorAll('[data-save-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-save-note');
        const input = listEl.querySelector(`[data-note-input="${id}"]`);
        if (input) saveQuestionNote(id, input.value);
      });
    });
  }

  // --- TAB 5: STATISTIK, CHARTS, MASTERY HEATMAP & RIWAYAT ---
  function computeGlobalTopicMastery() {
    const map = {};
    BANK.forEach((q) => {
      const k = `${q.subtest}::${q.topic}`;
      if (!map[k]) {
        map[k] = { subtest: q.subtest, topic: q.topic, total: 0, attempted: 0, mastered: 0, scoreSum: 0 };
      }
      map[k].total += 1;
      const rec = state.mastery[q.id];
      if (rec && rec.attempts > 0) {
        map[k].attempted += 1;
        map[k].scoreSum += rec.lastScore ?? 0;
        if (rec.bestScore === 5) map[k].mastered += 1;
      }
    });
    return Object.values(map).map((t) => ({
      ...t,
      accuracy: t.attempted > 0 ? Math.round((t.scoreSum / (t.attempted * 5)) * 100) : 0,
      coverage: t.total > 0 ? Math.round((t.attempted / t.total) * 100) : 0
    }));
  }

  function renderActivityHeatmap() {
    const wrap = $('activity-heatmap-wrap');
    if (!wrap) return;
    const days = buildActivityCalendar(state.daily.byDate, 84);
    const activeDays = days.filter((d) => d.count > 0).length;
    const total84 = days.reduce((acc, d) => acc + d.count, 0);
    const cells = days
      .map((d) => {
        const label = d.date.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
        return `<i class="cal-cell lv${d.level}" title="${esc(label)}: ${d.count} soal"></i>`;
      })
      .join('');
    wrap.innerHTML = `<div class="cal-grid">${cells}</div>
      <div class="cal-summary">
        <span>Total 12 minggu terakhir: <strong>${total84.toLocaleString('id-ID')} soal</strong></span>
        <span>Hari aktif belajar: <strong>${activeDays} / 84 hari</strong></span>
      </div>`;
  }

  function renderProgressChart(history) {
    const wrap = $('progress-chart-wrap');
    const fullRuns = history.filter((h) => h.isFullCAT).slice(0, 12).reverse();
    if (fullRuns.length === 0) {
      wrap.innerHTML = `<p class="muted" style="margin:4px 0;">Belum ada data Tryout CAT SKD Penuh. Selesaikan minimal 1 paket tryout untuk melihat grafik perkembangan skor Anda.</p>`;
      return;
    }

    const metricCfg = {
      total: { max: 550, pg: 311, grid: [0, 150, 311, 420, 550], get: (h) => h.totalScore },
      TWK: { max: 150, pg: 65, grid: [0, 40, 65, 110, 150], get: (h) => h.scores?.TWK || 0 },
      TIU: { max: 175, pg: 80, grid: [0, 45, 80, 130, 175], get: (h) => h.scores?.TIU || 0 },
      TKP: { max: 225, pg: 166, grid: [0, 80, 166, 195, 225], get: (h) => h.scores?.TKP || 0 }
    };
    const cfg = metricCfg[state.chartMetric] || metricCfg.total;

    const W = 680;
    const H = 220;
    const padL = 44;
    const padR = 24;
    const padT = 22;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const yScale = (val) => padT + plotH - (Math.max(0, Math.min(cfg.max, val)) / cfg.max) * plotH;
    const xScale = (i) => (fullRuns.length === 1 ? padL + plotW / 2 : padL + (i / (fullRuns.length - 1)) * plotW);

    const gridLines = cfg.grid
      .map((val) => {
        const y = yScale(val).toFixed(1);
        const isPg = val === cfg.pg;
        return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="${isPg ? 'var(--success)' : 'var(--border)'}" stroke-width="${isPg ? 1.5 : 1}" ${isPg ? 'stroke-dasharray="5 4"' : ''}/>
          <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" font-size="11" font-family="var(--font-mono)" fill="${isPg ? 'var(--success)' : 'var(--muted)'}" font-weight="${isPg ? 600 : 400}">${val}</text>`;
      })
      .join('');

    const pts = fullRuns.map((h, i) => ({ x: xScale(i), y: yScale(cfg.get(h)), val: cfg.get(h), h, i }));
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
    const areaPath = pts.length > 1
      ? `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + plotH).toFixed(1)} Z`
      : '';

    const dots = pts
      .map((p) => {
        const label = p.h.paketKey.startsWith('paket-') ? `P${p.h.paketKey.split('-')[1]}` : 'Acak';
        const passMetric = p.val >= cfg.pg;
        const color = passMetric ? 'var(--success)' : 'var(--accent-ink)';
        return `<g>
          <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" fill="${color}" stroke="var(--surface)" stroke-width="2">
            <title>${esc(p.h.title)}: ${p.val}/${cfg.max} (Total ${p.h.totalScore}, TWK ${p.h.scores.TWK}, TIU ${p.h.scores.TIU}, TKP ${p.h.scores.TKP})</title>
          </circle>
          <text x="${p.x.toFixed(1)}" y="${(p.y - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" font-weight="600" fill="var(--text)">${p.val}</text>
          <text x="${p.x.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" font-family="var(--font-mono)" fill="var(--muted)">#${p.i + 1} ${label}</text>
        </g>`;
      })
      .join('');

    wrap.innerHTML = `<svg class="progress-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik tren skor Tryout CAT SKD">
      <defs>
        <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--accent-ink)" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="var(--accent-ink)" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridLines}
      ${areaPath ? `<path d="${areaPath}" fill="url(#scoreAreaGrad)"/>` : ''}
      ${pts.length > 1 ? `<path d="${linePath}" fill="none" stroke="var(--accent-ink)" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
      ${dots}
    </svg>`;
  }

  function renderCompareCard(history) {
    const card = $('compare-card');
    if (!card) return;
    if (history.length < 2) {
      card.classList.add('hidden');
      return;
    }
    card.classList.remove('hidden');
    const selA = $('compare-select-a');
    const selB = $('compare-select-b');
    const prevA = selA.value;
    const prevB = selB.value;

    const optsHtml = history
      .map((h, i) => {
        const dt = new Date(h.finishedAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
        return `<option value="${i}">#${i + 1} ${esc(h.title)} (${h.totalScore}/${h.maxScore} · ${dt})</option>`;
      })
      .join('');
    selA.innerHTML = optsHtml;
    selB.innerHTML = optsHtml;
    selA.value = prevA && Number(prevA) < history.length ? prevA : '0';
    selB.value = prevB && Number(prevB) < history.length ? prevB : '1';

    const drawDelta = () => {
      const a = history[Number(selA.value)] || history[0];
      const b = history[Number(selB.value)] || history[1];
      const cmp = compareHistoryEntries(a, b);
      if (!cmp) return;
      const fmtDelta = (d, invert) => {
        if (d === 0) return '<span class="delta-flat">Tetap (0)</span>';
        const good = invert ? d < 0 : d > 0;
        const sign = d > 0 ? '+' : '';
        return `<span class="${good ? 'delta-up' : 'delta-down'}">${good ? '▲' : '▼'} ${sign}${d}${invert ? 'd/soal' : ''}</span>`;
      };
      $('compare-result-grid').innerHTML = `
        <div class="compare-box"><span>Total Skor</span><strong>${cmp.total.a} vs ${cmp.total.b}</strong>${fmtDelta(cmp.total.delta, false)}</div>
        <div class="compare-box"><span>TWK</span><strong>${cmp.TWK.a} vs ${cmp.TWK.b}</strong>${fmtDelta(cmp.TWK.delta, false)}</div>
        <div class="compare-box"><span>TIU</span><strong>${cmp.TIU.a} vs ${cmp.TIU.b}</strong>${fmtDelta(cmp.TIU.delta, false)}</div>
        <div class="compare-box"><span>TKP</span><strong>${cmp.TKP.a} vs ${cmp.TKP.b}</strong>${fmtDelta(cmp.TKP.delta, false)}</div>
        <div class="compare-box"><span>Kecepatan</span><strong>${cmp.avgSec.a}d vs ${cmp.avgSec.b}d</strong>${fmtDelta(cmp.avgSec.delta, true)}</div>
      `;
    };
    selA.onchange = drawDelta;
    selB.onchange = drawDelta;
    drawDelta();
  }

  function renderMasteryHeatmap() {
    const order = { TWK: 1, TIU: 2, TKP: 3 };
    const topics = computeGlobalTopicMastery().sort((a, b) => {
      if (order[a.subtest] !== order[b.subtest]) return order[a.subtest] - order[b.subtest];
      return a.accuracy - b.accuracy;
    });

    const el = $('mastery-heatmap');
    el.innerHTML = topics
      .map((t) => {
        const cls = t.attempted === 0 ? '' : t.accuracy >= 80 ? 'high' : t.accuracy >= 60 ? 'mid' : 'low';
        const pctLabel = t.attempted === 0 ? 'Belum diuji' : `${t.accuracy}%`;
        return `<div class="topic-row">
          <div class="topic-row-top">
            <span>${esc(t.topic)}</span>
            <span class="badge badge-${t.subtest.toLowerCase()}">${t.subtest} · ${pctLabel}</span>
          </div>
          <div class="topic-bar"><div class="topic-bar-fill ${cls}" style="width:${t.attempted === 0 ? 0 : t.accuracy}%"></div></div>
          <div class="topic-row-foot">
            <span>Dikuasai: ${t.mastered}/${t.total} · Dikerjakan: ${t.attempted}/${t.total}</span>
            <button type="button" class="link-btn" data-hm-sub="${t.subtest}" data-hm-topic="${esc(t.topic)}">Latih →</button>
          </div>
        </div>`;
      })
      .join('');

    el.querySelectorAll('[data-hm-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startDrill(btn.getAttribute('data-hm-sub'), btn.getAttribute('data-hm-topic'), 15, 'study', 'all');
      });
    });
  }

  function renderStatsAndHistory() {
    const history = readStore(STORAGE_HISTORY, []);
    $('history-count').textContent = history.length;
    renderActivityHeatmap();
    renderProgressChart(history);
    renderCompareCard(history);
    renderMasteryHeatmap();

    const list = $('history-list');
    if (history.length === 0) {
      list.innerHTML = `<div class="card"><p class="muted" style="margin:0;">Belum ada riwayat pengerjaan. Mulai salah satu paket tryout atau latihan topik terlebih dahulu.</p></div>`;
      return;
    }

    list.innerHTML = history
      .map((h, idx) => {
        const dt = new Date(h.finishedAt).toLocaleString('id-ID', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
        const statusBadge = h.passed
          ? `<span class="badge badge-pass">${h.isFullCAT ? 'Lulus PG' : 'Tuntas'}</span>`
          : `<span class="badge badge-fail">${h.isFullCAT ? 'Belum lulus PG' : 'Perlu latihan'}</span>`;
        return `<div class="card history-card">
          <div>
            <strong>${esc(h.title)}</strong> ${statusBadge}
            <div class="muted" style="font-size:13px;margin-top:2px;">${esc(dt)} · ${esc(h.formasiLabel)} · Durasi ${formatClock(h.elapsedSec)}</div>
            <div class="history-scores">
              <span class="badge badge-source">Total: ${h.totalScore}/${h.maxScore}</span>
              ${h.counts.TWK ? `<span class="badge badge-twk">TWK: ${h.scores.TWK}</span>` : ''}
              ${h.counts.TIU ? `<span class="badge badge-tiu">TIU: ${h.scores.TIU}</span>` : ''}
              ${h.counts.TKP ? `<span class="badge badge-tkp">TKP: ${h.scores.TKP}</span>` : ''}
            </div>
          </div>
          <div class="history-actions">
            <button type="button" class="btn btn-secondary btn-sm" data-open-history="${idx}">Lihat Hasil</button>
            <button type="button" class="btn btn-ghost btn-sm" data-del-history="${idx}" title="Hapus entri ini" aria-label="Hapus riwayat">${IC.trash}</button>
          </div>
        </div>`;
      })
      .join('');

    list.querySelectorAll('[data-open-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = history[Number(btn.getAttribute('data-open-history'))];
        if (!item) return;
        const questions = item.questionIds.map((id) => BANK_BY_ID.get(id)).filter(Boolean);
        const evalRes = evaluateExam(questions, item.answers, item.formasi, item.isFullCAT, item.timeSpentSec);
        state.lastResult = {
          title: item.title,
          paketKey: item.paketKey,
          formasi: item.formasi,
          isFullCAT: item.isFullCAT,
          questions,
          answers: item.answers,
          flags: item.flags || [],
          timeSpentSec: item.timeSpentSec || new Array(questions.length).fill(0),
          elapsedSec: item.elapsedSec,
          evalRes
        };
        renderResultView();
        setView('result');
      });
    });

    list.querySelectorAll('[data-del-history]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-del-history'));
        askConfirm('Hapus Entri Riwayat?', 'Entri simulasi ini akan dihapus dari daftar riwayat perangkat Anda.', () => {
          const cur = readStore(STORAGE_HISTORY, []);
          cur.splice(idx, 1);
          writeStore(STORAGE_HISTORY, cur);
          renderHome();
          showToast('Riwayat dihapus');
        }, true);
      });
    });
  }

  // --- Export / Import JSON Progress ---
  function exportUserData() {
    const payload = {
      app: 'Simulasi-CAT-SKD-CPNS',
      version: 3,
      exportedAt: new Date().toISOString(),
      history: readStore(STORAGE_HISTORY, []),
      mastery: state.mastery,
      daily: state.daily,
      flashcards: state.flashcards,
      labStats: window.InteractiveLab?.readStats ? window.InteractiveLab.readStats() : {},
      prefs: state.prefs
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progres-cpns-${getDateKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('File backup progres berhasil diunduh.', 'success');
  }

  function importUserData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (!data || typeof data !== 'object' || (!data.history && !data.mastery)) {
          showToast('Format file backup tidak valid.', 'warn');
          return;
        }
        if (Array.isArray(data.history)) writeStore(STORAGE_HISTORY, data.history.slice(0, 40));
        if (data.mastery && typeof data.mastery === 'object') {
          state.mastery = data.mastery;
          saveMastery();
        }
        if (data.daily && typeof data.daily === 'object') {
          state.daily = data.daily;
          saveDaily();
        }
        if (data.flashcards && Array.isArray(data.flashcards.knownIds)) {
          state.flashcards = data.flashcards;
          saveFlashcards();
        }
        if (data.labStats && typeof data.labStats === 'object' && window.InteractiveLab?.writeStats) {
          window.InteractiveLab.writeStats(data.labStats);
        }
        if (data.prefs && typeof data.prefs === 'object') {
          state.prefs = Object.assign(state.prefs, data.prefs);
          applyPrefs();
        }
        renderHome();
        showToast('Progres belajar berhasil dipulihkan.', 'success');
      } catch {
        showToast('Gagal membaca file JSON backup.', 'warn');
      }
    };
    reader.readAsText(file);
  }

  // --- START SESSIONS ---
  function createSession({ paketKey, title, questions, isFullCAT, studyMode, timed, durationSec }) {
    if (!questions || questions.length === 0) {
      showToast('Tidak ada soal tersedia untuk mode ini.', 'warn');
      return;
    }
    if (window.Scratchpad) window.Scratchpad.reset();
    state.session = {
      paketKey,
      title,
      isFullCAT: Boolean(isFullCAT),
      studyMode: Boolean(studyMode),
      timed: Boolean(timed),
      formasi: state.formasi,
      questionIds: questions.map((q) => q.id),
      answers: new Array(questions.length).fill(null),
      flags: new Array(questions.length).fill(false),
      eliminated: {},
      timeSpentSec: new Array(questions.length).fill(0),
      currentIdx: 0,
      durationSec: durationSec || 0,
      remainingSec: timed ? durationSec : 0,
      elapsedSec: 0,
      paused: false,
      tabSwitches: 0,
      warn10Played: false,
      warn3Played: false,
      startedAt: Date.now()
    };
    state.navSubFilter = 'ALL';
    saveSession();
    openExamView();
  }

  function startFullCAT(paketKey, title, questions) {
    const rule = FORMASI_RULES[state.formasi] || FORMASI_RULES.umum;
    createSession({
      paketKey,
      title,
      questions,
      isFullCAT: true,
      studyMode: false,
      timed: true,
      durationSec: rule.durationMin * 60
    });
  }

  function startMiniTryout(kind) {
    if (kind === 'TWK') {
      createSession({
        paketKey: 'mini-TWK',
        title: 'Mini Tryout TWK (30 Soal)',
        questions: shuffle(BANK.filter((q) => q.subtest === 'TWK')).slice(0, 30),
        isFullCAT: false,
        studyMode: false,
        timed: true,
        durationSec: 27 * 60
      });
    } else if (kind === 'TIU') {
      createSession({
        paketKey: 'mini-TIU',
        title: 'Mini Tryout TIU (35 Soal)',
        questions: shuffle(BANK.filter((q) => q.subtest === 'TIU')).slice(0, 35),
        isFullCAT: false,
        studyMode: false,
        timed: true,
        durationSec: 32 * 60
      });
    } else if (kind === 'TKP') {
      createSession({
        paketKey: 'mini-TKP',
        title: 'Mini Tryout TKP (45 Soal)',
        questions: shuffle(BANK.filter((q) => q.subtest === 'TKP')).slice(0, 45),
        isFullCAT: false,
        studyMode: false,
        timed: true,
        durationSec: 41 * 60
      });
    } else if (kind === 'SPRINT') {
      const qs = [
        ...shuffle(BANK.filter((q) => q.subtest === 'TWK')).slice(0, 5),
        ...shuffle(BANK.filter((q) => q.subtest === 'TIU')).slice(0, 5),
        ...shuffle(BANK.filter((q) => q.subtest === 'TKP')).slice(0, 5)
      ];
      createSession({
        paketKey: 'sprint-15',
        title: 'Sprint Kilat SKD (15 Soal)',
        questions: qs,
        isFullCAT: false,
        studyMode: false,
        timed: true,
        durationSec: 12 * 60
      });
    }
  }

  function launchQuestionPool(title, pool, count, mode) {
    const picked = shuffle(pool).slice(0, Math.min(count || pool.length, pool.length));
    if (picked.length === 0) {
      showToast('Tidak ada soal pada kategori tersebut.', 'warn');
      return;
    }
    const timed = mode === 'timed';
    createSession({
      paketKey: `pool-${Date.now()}`,
      title: `${title} (${picked.length} Soal)`,
      questions: picked,
      isFullCAT: false,
      studyMode: !timed,
      timed,
      durationSec: timed ? Math.max(300, Math.round(picked.length * 55)) : 0
    });
  }

  function startDrill(subtest, topic, count, mode, sourceOverride) {
    const src = sourceOverride || state.drillSource || 'all';
    const pool = BANK.filter((q) => {
      const rec = state.mastery[q.id];
      if (src === 'unseen' && rec && rec.attempts > 0) return false;
      if (src === 'mistakes' && !(rec && rec.inMistakeBank)) return false;
      if (src === 'bookmarks' && !(rec && rec.bookmarked)) return false;
      if (subtest !== 'ALL' && q.subtest !== subtest) return false;
      if (topic !== 'ALL' && q.topic !== topic) return false;
      return true;
    });
    const labelTopic = topic === 'ALL' ? (subtest === 'ALL' ? 'Campuran' : subtest) : topic;
    launchQuestionPool(`Latihan ${labelTopic}`, pool, count, mode);
  }

  function saveSession() {
    if (state.session) writeStore(STORAGE_SESSION, state.session);
  }

  function getSessionQuestions() {
    return state.session.questionIds.map((id) => BANK_BY_ID.get(id)).filter(Boolean);
  }

  // --- EXAM RENDERING, STOPWATCH & TIMER ---
  function openExamView() {
    setView('exam');
    renderNavSubTabs();
    renderExamQuestion();
    startTimer();
  }

  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    state.lastTickMs = null;
  }

  function startTimer() {
    stopTimer();
    const s = state.session;
    if (!s) return;
    const box = $('exam-timer-box');
    box.classList.toggle('hidden', !s.timed);
    if (s.timed) {
      $('exam-timer').textContent = formatClock(s.remainingSec);
    }
    state.lastTickMs = Date.now();
    state.tickCounter = 0;

    state.timerHandle = setInterval(() => {
      const cur = state.session;
      if (!cur || state.view !== 'exam') {
        stopTimer();
        return;
      }
      if (cur.paused) {
        state.lastTickMs = Date.now();
        return;
      }
      const now = Date.now();
      const dtSec = Math.min(3, Math.max(0, (now - (state.lastTickMs || now)) / 1000));
      state.lastTickMs = now;

      cur.elapsedSec = (cur.elapsedSec || 0) + dtSec;
      if (!Array.isArray(cur.timeSpentSec)) cur.timeSpentSec = new Array(cur.questionIds.length).fill(0);
      cur.timeSpentSec[cur.currentIdx] = (cur.timeSpentSec[cur.currentIdx] || 0) + dtSec;

      const qSec = Math.floor(cur.timeSpentSec[cur.currentIdx]);
      const qWatch = $('exam-q-timer');
      if (qWatch) {
        qWatch.textContent = formatMMSS(qSec);
        qWatch.classList.toggle('slow', qSec > 60);
      }

      if (cur.timed) {
        cur.remainingSec = Math.max(0, (cur.remainingSec || 0) - dtSec);
        const rem = Math.ceil(cur.remainingSec);
        $('exam-timer').textContent = formatClock(rem);
        box.classList.toggle('warn', rem <= 600 && rem > 180);
        box.classList.toggle('danger', rem <= 180);

        if (rem <= 600 && rem > 180 && !cur.warn10Played) {
          cur.warn10Played = true;
          if (window.SoundFX) window.SoundFX.play('warn', state.prefs.sound);
          showToast('Sisa waktu tinggal 10 menit.', 'warn');
        }
        if (rem <= 180 && rem > 0 && !cur.warn3Played) {
          cur.warn3Played = true;
          if (window.SoundFX) window.SoundFX.play('danger', state.prefs.sound);
          showToast('Sisa waktu kurang dari 3 menit. Periksa soal yang masih kosong.', 'warn');
        }
        if (rem <= 0) {
          stopTimer();
          finalizeExam();
          return;
        }
      }

      state.tickCounter += 1;
      if (state.tickCounter % 5 === 0) saveSession();
    }, 1000);
  }

  function pauseExam() {
    if (!state.session || state.view !== 'exam') return;
    state.session.paused = true;
    saveSession();
    const remTxt = state.session.timed ? `Sisa waktu tersimpan: ${formatClock(state.session.remainingSec)}.` : 'Progres latihan tersimpan.';
    $('pause-modal-desc').textContent = `${remTxt} Soal disembunyikan selama jeda agar latihan tetap objektif.`;
    $('pause-modal').classList.remove('hidden');
  }

  function resumeFromPause() {
    if (!state.session) return;
    state.session.paused = false;
    state.lastTickMs = Date.now();
    saveSession();
    $('pause-modal').classList.add('hidden');
  }

  function renderTableHtml(table) {
    if (!table || !Array.isArray(table.headers)) return '';
    const thead = table.headers.map((h) => `<th>${esc(h)}</th>`).join('');
    const tbody = (table.rows || [])
      .map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
      .join('');
    return `<div class="table-wrap"><table class="data-table"><thead><tr>${thead}</tr></thead><tbody>${tbody}</tbody></table></div>`;
  }

  function renderNavSubTabs() {
    const qs = getSessionQuestions();
    const subs = ['TWK', 'TIU', 'TKP'].filter((s) => qs.some((q) => q.subtest === s));
    const buildHtml = () => {
      if (subs.length <= 1) return '';
      return [
        `<button type="button" class="nav-sub-btn ${state.navSubFilter === 'ALL' ? 'active' : ''}" data-navsub="ALL">Semua</button>`,
        ...subs.map(
          (s) => `<button type="button" class="nav-sub-btn ${state.navSubFilter === s ? 'active' : ''}" data-navsub="${s}">${s}</button>`
        )
      ].join('');
    };

    ['nav-subtest-tabs', 'drawer-subtest-tabs'].forEach((id) => {
      const el = $(id);
      el.innerHTML = buildHtml();
      el.querySelectorAll('.nav-sub-btn').forEach((b) => {
        b.addEventListener('click', () => {
          state.navSubFilter = b.getAttribute('data-navsub');
          renderNavSubTabs();
          renderNavGrids();
        });
      });
    });
  }

  function renderNavGrids() {
    const qs = getSessionQuestions();
    const s = state.session;
    let answered = 0;
    let flagged = 0;
    s.answers.forEach((a, i) => {
      if (s.flags[i]) flagged += 1;
      if (a !== null && a !== undefined) answered += 1;
    });
    const empty = qs.length - answered;
    const pct = qs.length ? Math.round((answered / qs.length) * 100) : 0;

    $('nav-progress-text').textContent = `${answered} / ${qs.length} terjawab`;
    $('nav-progress-bar').style.width = `${pct}%`;
    $('drawer-progress-text').textContent = `${answered} / ${qs.length} terjawab · ${flagged} ragu-ragu`;
    $('cnt-answered').textContent = answered;
    $('cnt-flagged').textContent = flagged;
    $('cnt-empty').textContent = empty;
    $('m-answered-badge').textContent = `${answered}/${qs.length}`;

    const buildButtons = () =>
      qs
        .map((q, idx) => {
          if (state.navSubFilter !== 'ALL' && q.subtest !== state.navSubFilter) return '';
          const cls = ['nav-num'];
          const isAns = s.answers[idx] !== null && s.answers[idx] !== undefined;
          if (isAns) cls.push('answered');
          if (s.flags[idx]) cls.push('flagged');
          if (idx === s.currentIdx) cls.push('current');
          return `<button type="button" class="${cls.join(' ')}" data-jump="${idx}" aria-label="Soal ${idx + 1}">${idx + 1}</button>`;
        })
        .join('');

    const html = buildButtons();
    ['nav-grid-desktop', 'nav-grid-mobile'].forEach((id) => {
      const grid = $(id);
      grid.innerHTML = html;
      grid.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.session.currentIdx = Number(btn.getAttribute('data-jump'));
          saveSession();
          renderExamQuestion();
          $('mobile-drawer').classList.add('hidden');
        });
      });
      const activeBtn = grid.querySelector('.nav-num.current');
      if (activeBtn && typeof activeBtn.scrollIntoView === 'function') {
        activeBtn.scrollIntoView({ block: 'nearest' });
      }
    });
  }

  function jumpToNextByPredicate(predicate, emptyMsg) {
    const s = state.session;
    if (!s) return;
    const total = s.questionIds.length;
    for (let step = 1; step <= total; step++) {
      const idx = (s.currentIdx + step) % total;
      if (predicate(idx)) {
        s.currentIdx = idx;
        saveSession();
        renderExamQuestion();
        $('mobile-drawer').classList.add('hidden');
        return;
      }
    }
    showToast(emptyMsg, 'success');
  }

  function renderExamQuestion() {
    stopSpeech();
    const s = state.session;
    const qs = getSessionQuestions();
    const q = qs[s.currentIdx];
    if (!q) return;

    const total = qs.length;
    const selected = s.answers[s.currentIdx];
    const flagged = Boolean(s.flags[s.currentIdx]);
    const rec = getMasteryRecord(q.id);
    const elimList = (s.eliminated && s.eliminated[s.currentIdx]) || [];
    const qSec = Math.floor((s.timeSpentSec && s.timeSpentSec[s.currentIdx]) || 0);

    $('exam-subtest-pill').textContent = q.subtest;
    $('exam-counter').textContent = `${s.currentIdx + 1} / ${total}`;
    const qWatch = $('exam-q-timer');
    if (qWatch) {
      qWatch.textContent = formatMMSS(qSec);
      qWatch.classList.toggle('slow', qSec > 60);
    }
    $('q-number').textContent = `Soal No. ${s.currentIdx + 1} (${q.subtest})`;
    $('q-topic').textContent = q.topic;
    $('q-source').textContent = q.source || 'SKD CPNS';
    $('q-body').textContent = q.question;
    $('q-table-container').innerHTML = renderTableHtml(q.table);

    const bmBtn = $('btn-bookmark-exam');
    bmBtn.classList.toggle('bookmarked', Boolean(rec.bookmarked));
    bmBtn.innerHTML = rec.bookmarked ? `${IC.bookmarkFill} Tersimpan` : `${IC.bookmark} Simpan`;

    const hasFigural = Boolean(q.figural && window.FiguralRenderer);
    $('q-figural-prompt').innerHTML = hasFigural ? window.FiguralRenderer.renderPrompt(q.figural) : '';

    const optsEl = $('q-options');
    const isFigOptions = hasFigural && Array.isArray(q.figural.optionCells) && q.figural.optionCells.length === 5;
    optsEl.classList.toggle('options-figural', isFigOptions);

    const revealNow = s.studyMode && selected !== null && selected !== undefined;

    optsEl.innerHTML = q.options
      .map((optText, i) => {
        const cls = ['option-btn'];
        const isElim = elimList.includes(i);
        if (selected === i) cls.push('selected');
        if (isElim) cls.push('eliminated');
        let scoreBadge = '';
        if (revealNow) {
          if (q.subtest === 'TKP') {
            const sc = q.scores[i];
            if (sc === 5) cls.push('correct');
            scoreBadge = `<span class="opt-score-pill ${sc === 5 ? 's5' : sc === 4 ? 's4' : ''}">${sc} Poin</span>`;
          } else {
            if (i === q.answer) cls.push('correct');
            else if (selected === i && i !== q.answer) cls.push('wrong');
          }
        }
        const contentHtml = isFigOptions
          ? `${window.FiguralRenderer.renderCell(q.figural.optionCells[i], 88)}<span class="opt-text">${esc(optText)}</span>`
          : `<span class="opt-text">${esc(optText)}</span>`;

        return `<div class="option-wrap">
          <button type="button" class="${cls.join(' ')}" data-opt="${i}" role="radio" aria-checked="${selected === i}">
            <span class="opt-letter">${LETTERS[i]}</span>
            ${contentHtml}
            ${scoreBadge}
          </button>
          <button type="button" class="opt-elim-btn ${isElim ? 'active' : ''}" data-elim="${i}" title="Coret / eliminasi opsi ${LETTERS[i]}" aria-label="Coret opsi ${LETTERS[i]}">✕</button>
        </div>`;
      })
      .join('');

    optsEl.querySelectorAll('[data-opt]').forEach((btn) => {
      const idx = Number(btn.getAttribute('data-opt'));
      btn.addEventListener('click', () => selectOption(idx));
      btn.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        toggleEliminate(idx);
      });
    });
    optsEl.querySelectorAll('[data-elim]').forEach((btn) => {
      btn.addEventListener('click', () => toggleEliminate(Number(btn.getAttribute('data-elim'))));
    });

    // Study feedback & note box
    const fb = $('study-feedback');
    const noteBox = $('study-note-box');
    if (revealNow) {
      if (window.CPNSStudyGuide) {
        fb.className = 'study-mastery-wrap';
        fb.innerHTML = window.CPNSStudyGuide.renderMasteryBlock(q, {
          showDiagnosis: true,
          userAns: selected,
          secSpent: qSec,
          compact: true
        });
      } else {
        let verdict = '';
        if (q.subtest === 'TKP') {
          const sc = q.scores[selected];
          const bestIdx = q.scores.indexOf(5);
          verdict = `Pilihan Anda (${LETTERS[selected]}) bernilai ${sc} poin · Nilai tertinggi (5 poin): Opsi ${LETTERS[bestIdx]}`;
        } else {
          verdict = selected === q.answer
            ? `Benar (+5 poin) — Kunci: ${LETTERS[q.answer]}`
            : `Belum tepat (0 poin) — Kunci benar: ${LETTERS[q.answer]}`;
        }
        fb.className = 'explanation-box';
        fb.innerHTML = `<strong class="exp-head">${esc(verdict)}</strong><div>${esc(q.explanation)}</div>`;
      }
      fb.classList.remove('hidden');
      noteBox.classList.remove('hidden');
      $('study-note-input').value = rec.note || '';
    } else {
      fb.classList.add('hidden');
      noteBox.classList.add('hidden');
    }

    // Buttons state
    const isFirst = s.currentIdx === 0;
    const isLast = s.currentIdx === total - 1;
    $('btn-prev').disabled = isFirst;
    $('m-btn-prev').disabled = isFirst;
    const nextLabel = state.prefs.bknSkin ? 'Simpan & Lanjutkan →' : 'Selanjutnya →';
    $('btn-next').textContent = isLast ? 'Selesai' : nextLabel;
    $('m-btn-next').textContent = isLast ? 'Selesai' : 'Next →';
    $('btn-flag').classList.toggle('active', flagged);
    $('m-btn-flag').classList.toggle('active', flagged);

    renderNavGrids();
  }

  // --- MODE KUIS KILAT 60 DETIK (BLITZ) ---
  function stopBlitzTimer() {
    if (state.blitzHandle) {
      clearInterval(state.blitzHandle);
      state.blitzHandle = null;
    }
  }

  function startBlitz() {
    stopBlitzTimer();
    const pool = shuffle(BANK.filter((q) => !q.figural && !q.table && q.question.length < 360));
    state.blitz = {
      pool,
      idx: 0,
      score: 0,
      combo: 0,
      maxCombo: 0,
      answered: 0,
      correct: 0,
      remaining: 60,
      locked: false,
      history: []
    };
    setView('blitz');
    $('blitz-q-card').classList.remove('hidden');
    $('blitz-result-card').classList.add('hidden');
    const blitzRev = $('blitz-review-section');
    if (blitzRev) { blitzRev.innerHTML = ''; blitzRev.classList.add('hidden'); }
    renderBlitzQuestion();

    state.blitzHandle = setInterval(() => {
      if (!state.blitz || state.view !== 'blitz') {
        stopBlitzTimer();
        return;
      }
      state.blitz.remaining -= 1;
      const rem = Math.max(0, state.blitz.remaining);
      const timerEl = $('blitz-timer-val');
      timerEl.textContent = `${rem}d`;
      timerEl.classList.toggle('danger', rem <= 10);
      $('blitz-time-bar').style.width = `${Math.round((rem / 60) * 100)}%`;
      if (rem <= 0) finishBlitz();
    }, 1000);
  }

  function renderBlitzQuestion() {
    const b = state.blitz;
    if (!b) return;
    if (b.idx >= b.pool.length) {
      b.pool = shuffle(b.pool);
      b.idx = 0;
    }
    const q = b.pool[b.idx];
    $('blitz-score-val').textContent = String(b.score);
    $('blitz-combo-badge').textContent = `Combo x${b.combo}`;
    $('blitz-timer-val').textContent = `${b.remaining}d`;
    $('blitz-timer-val').classList.toggle('danger', b.remaining <= 10);
    $('blitz-sub-badge').textContent = q.subtest;
    $('blitz-sub-badge').className = `badge badge-${q.subtest.toLowerCase()}`;
    $('blitz-topic-badge').textContent = q.topic;
    $('blitz-q-count').textContent = `Soal #${b.answered + 1}`;
    $('blitz-q-body').textContent = q.question;

    const optsEl = $('blitz-options');
    optsEl.innerHTML = q.options
      .map((opt, i) => `<button type="button" class="option-btn" data-blitz-opt="${i}">
        <span class="opt-letter">${LETTERS[i]}</span>
        <span class="opt-text">${esc(opt)}</span>
      </button>`)
      .join('');

    optsEl.querySelectorAll('[data-blitz-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.blitz || state.blitz.locked) return;
        state.blitz.locked = true;
        const chosen = Number(btn.getAttribute('data-blitz-opt'));
        const bestIdx = q.subtest === 'TKP' ? q.scores.indexOf(5) : q.answer;
        const isBest = chosen === bestIdx;
        state.blitz.answered += 1;
        state.blitz.history.push({ q, chosen, isBest });
        recordQuestionAttempt(q, chosen, 4);
        saveMastery();
        addDailyCount(1);

        if (isBest) {
          state.blitz.correct += 1;
          state.blitz.combo += 1;
          state.blitz.maxCombo = Math.max(state.blitz.maxCombo, state.blitz.combo);
          state.blitz.score += 5 + Math.min(5, state.blitz.combo - 1);
          btn.classList.add('correct');
        } else {
          state.blitz.combo = 0;
          btn.classList.add('wrong');
          optsEl.querySelector(`[data-blitz-opt="${bestIdx}"]`)?.classList.add('correct');
        }
        $('blitz-score-val').textContent = String(state.blitz.score);
        $('blitz-combo-badge').textContent = `Combo x${state.blitz.combo}`;

        setTimeout(() => {
          if (!state.blitz || state.view !== 'blitz') return;
          state.blitz.idx += 1;
          state.blitz.locked = false;
          renderBlitzQuestion();
        }, 420);
      });
    });
  }

  function finishBlitz() {
    stopBlitzTimer();
    const b = state.blitz;
    if (!b) return;
    $('blitz-q-card').classList.add('hidden');
    $('blitz-result-card').classList.remove('hidden');
    const isRecord = b.score > (state.prefs.blitzBest || 0);
    if (isRecord) {
      state.prefs.blitzBest = b.score;
      applyPrefs();
    }
    const acc = b.answered ? Math.round((b.correct / b.answered) * 100) : 0;
    $('blitz-res-title').textContent = isRecord ? 'Rekor baru kuis kilat' : 'Waktu habis';
    $('blitz-res-score').textContent = String(b.score);
    $('blitz-res-meta').textContent = `${b.correct}/${b.answered} jawaban sempurna (${acc}%) · Combo Tertinggi x${b.maxCombo} · Rekor Terbaik: ${state.prefs.blitzBest}`;

    // Render post-Blitz question-by-question evaluation & reusable concepts
    const revWrap = $('blitz-review-section');
    if (revWrap) {
      if (b.history && b.history.length > 0) {
        const itemsHtml = b.history
          .map((item, idx) => {
            const q = item.q;
            const optsHtml = q.options
              .map((optText, i) => {
                const cls = ['option-btn'];
                let pill = '';
                if (q.subtest === 'TKP') {
                  const sc = q.scores[i];
                  if (sc === 5) cls.push('correct');
                  else if (item.chosen === i) cls.push('selected');
                  pill = `<span class="opt-score-pill ${sc === 5 ? 's5' : sc === 4 ? 's4' : ''}">${sc} Poin${item.chosen === i ? ' · Pilihanmu' : ''}</span>`;
                } else {
                  if (i === q.answer) cls.push('correct');
                  else if (item.chosen === i && i !== q.answer) cls.push('wrong');
                  if (i === q.answer && item.chosen === i) pill = `<span class="opt-score-pill s5">Kunci · Pilihanmu</span>`;
                  else if (i === q.answer) pill = `<span class="opt-score-pill s5">Kunci Benar</span>`;
                  else if (item.chosen === i) pill = `<span class="opt-score-pill">Pilihanmu</span>`;
                }
                return `<div class="${cls.join(' ')}" style="cursor:default;"><span class="opt-letter">${LETTERS[i]}</span><span class="opt-text">${esc(optText)}</span>${pill}</div>`;
              })
              .join('');
            const masteryHtml = window.CPNSStudyGuide
              ? window.CPNSStudyGuide.renderMasteryBlock(q, { showDiagnosis: true, userAns: item.chosen, compact: true })
              : `<div class="explanation-box"><strong class="exp-head">Pembahasan</strong><div>${esc(q.explanation)}</div></div>`;
            return `<article class="card review-item" style="text-align:left;">
              <div class="q-meta-bar">
                <div class="q-meta-left">
                  <span class="q-number">Soal #${idx + 1} (${q.subtest})</span>
                  <span class="badge badge-topic">${esc(q.topic)}</span>
                  <span class="badge ${item.isBest ? 'badge-pass' : 'badge-fail'}">${item.isBest ? 'Tepat' : 'Perlu Evaluasi'}</span>
                </div>
              </div>
              <div class="q-body">${esc(q.question)}</div>
              <div class="options-list">${optsHtml}</div>
              ${masteryHtml}
            </article>`;
          })
          .join('');
        revWrap.innerHTML = `<div class="blitz-review-head">
          <h3>Evaluasi &amp; Pemahaman Materi (${b.history.length} Soal Dikerjakan)</h3>
          <p class="muted">Pelajari pembahasan dan pola umum setiap soal agar makin akurat di percobaan berikutnya.</p>
        </div><div class="review-list">${itemsHtml}</div>`;
        revWrap.classList.remove('hidden');
      } else {
        revWrap.innerHTML = '';
        revWrap.classList.add('hidden');
      }
    }

    if (window.SoundFX) window.SoundFX.play('finish', state.prefs.sound);
  }

  function selectOption(optIdx) {
    if (!state.session) return;
    state.session.answers[state.session.currentIdx] = optIdx;
    // Remove elimination mark if user explicitly chooses this option
    if (state.session.eliminated && state.session.eliminated[state.session.currentIdx]) {
      state.session.eliminated[state.session.currentIdx] = state.session.eliminated[state.session.currentIdx].filter((x) => x !== optIdx);
    }
    saveSession();
    renderExamQuestion();
  }

  function toggleEliminate(optIdx) {
    if (!state.session) return;
    if (!state.session.eliminated) state.session.eliminated = {};
    const cur = state.session.eliminated[state.session.currentIdx] || [];
    const pos = cur.indexOf(optIdx);
    if (pos >= 0) cur.splice(pos, 1);
    else cur.push(optIdx);
    state.session.eliminated[state.session.currentIdx] = cur;
    saveSession();
    renderExamQuestion();
  }

  function clearCurrentAnswer() {
    if (!state.session) return;
    state.session.answers[state.session.currentIdx] = null;
    saveSession();
    renderExamQuestion();
  }

  function toggleFlag() {
    if (!state.session) return;
    const i = state.session.currentIdx;
    state.session.flags[i] = !state.session.flags[i];
    saveSession();
    renderExamQuestion();
  }

  function moveQuestion(delta) {
    if (!state.session) return;
    const total = state.session.questionIds.length;
    const next = state.session.currentIdx + delta;
    if (next >= total) {
      openFinishModal();
      return;
    }
    if (next >= 0 && next < total) {
      state.session.currentIdx = next;
      saveSession();
      renderExamQuestion();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  function openFinishModal() {
    if (!state.session) return;
    const total = state.session.questionIds.length;
    const answered = state.session.answers.filter((a) => a !== null && a !== undefined).length;
    const flagged = state.session.flags.filter(Boolean).length;
    const empty = total - answered;

    $('finish-summary').innerHTML = `
      <div class="finish-box"><strong>${answered}</strong><span>Terjawab</span></div>
      <div class="finish-box"><strong>${flagged}</strong><span>Ragu-ragu</span></div>
      <div class="finish-box"><strong>${empty}</strong><span>Kosong</span></div>
    `;
    $('finish-modal-desc').textContent = empty > 0
      ? `Masih ada ${empty} soal yang belum dijawab. Soal kosong bernilai 0 poin.`
      : 'Semua soal telah terjawab. Siap melihat hasil, analitik waktu, dan pembahasan lengkap?';
    $('finish-modal').classList.remove('hidden');
  }

  function finalizeExam() {
    if (!state.session) return;
    stopTimer();
    $('finish-modal').classList.add('hidden');
    $('mobile-drawer').classList.add('hidden');
    $('pause-modal').classList.add('hidden');
    if (window.Scratchpad) window.Scratchpad.close();

    const s = state.session;
    const questions = getSessionQuestions();
    const timeSpentSec = Array.isArray(s.timeSpentSec)
      ? s.timeSpentSec.map((t) => Math.round(t || 0))
      : new Array(questions.length).fill(0);
    const elapsedSec = Math.max(1, Math.round(s.elapsedSec || (Date.now() - s.startedAt) / 1000));
    const evalRes = evaluateExam(questions, s.answers, s.formasi, s.isFullCAT, timeSpentSec);

    // Update lifetime Mastery & Daily study count
    let answeredCount = 0;
    questions.forEach((q, idx) => {
      const ans = s.answers[idx];
      if (ans !== null && ans !== undefined) {
        answeredCount += 1;
        recordQuestionAttempt(q, ans, timeSpentSec[idx]);
      }
    });
    saveMastery();
    addDailyCount(answeredCount);

    // Save to history (keep latest 40 entries)
    const history = readStore(STORAGE_HISTORY, []);
    history.unshift({
      title: s.title,
      paketKey: s.paketKey,
      formasi: s.formasi,
      formasiLabel: evalRes.rule.label,
      isFullCAT: s.isFullCAT,
      finishedAt: Date.now(),
      elapsedSec,
      totalScore: evalRes.scores.total,
      maxScore: evalRes.maxScores.total,
      scores: evalRes.scores,
      counts: evalRes.counts,
      passed: evalRes.passed,
      questionIds: s.questionIds,
      answers: s.answers,
      flags: s.flags,
      timeSpentSec,
      tabSwitches: s.tabSwitches || 0
    });
    writeStore(STORAGE_HISTORY, history.slice(0, 40));
    writeStore(STORAGE_SESSION, null);

    if (window.SoundFX) window.SoundFX.play('finish', state.prefs.sound);

    state.lastResult = {
      title: s.title,
      paketKey: s.paketKey,
      formasi: s.formasi,
      isFullCAT: s.isFullCAT,
      questions,
      answers: s.answers,
      flags: s.flags,
      timeSpentSec,
      tabSwitches: s.tabSwitches || 0,
      elapsedSec,
      evalRes
    };
    state.session = null;

    renderResultView();
    setView('result');
  }

  // --- RESULT & ANALYTICS VIEW ---
  function animateScoreNumber(el, target) {
    const start = performance.now();
    const dur = 520;
    const step = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function renderResultView() {
    const r = state.lastResult;
    if (!r) return;
    const { evalRes } = r;

    const statusBadge = $('result-status-badge');
    statusBadge.className = `result-status-badge ${evalRes.passed ? 'pass' : 'fail'}`;
    statusBadge.textContent = r.isFullCAT
      ? (evalRes.passed ? 'Lulus ambang batas' : 'Belum lulus ambang batas')
      : (evalRes.passed ? 'Hasil baik (≥ 70%)' : 'Perlu latihan lagi (< 70%)');

    const tierBadge = $('result-tier-badge');
    if (evalRes.tier) {
      tierBadge.textContent = evalRes.tier.label;
      tierBadge.classList.remove('hidden');
    } else {
      tierBadge.classList.add('hidden');
    }

    const focusBadge = $('result-focus-badge');
    if (focusBadge) {
      if (r.isFullCAT && state.prefs.focusGuard) {
        focusBadge.classList.remove('hidden');
        focusBadge.textContent = (r.tabSwitches || 0) === 0
          ? 'Fokus 100% (0× pindah tab)'
          : `Pindah tab: ${r.tabSwitches}×`;
      } else {
        focusBadge.classList.add('hidden');
      }
    }

    $('result-title').textContent = r.title;
    animateScoreNumber($('result-total-score'), evalRes.scores.total);
    $('result-max-score').textContent = `/ ${evalRes.maxScores.total}`;
    const avgOverall = r.questions.length ? Math.round(r.elapsedSec / r.questions.length) : 0;
    $('result-meta').textContent = `${evalRes.rule.label} · Waktu ${formatClock(r.elapsedSec)} (rata-rata ${avgOverall}d/soal) · ${r.questions.length} soal`;

    // Remedial button for wrong questions in this session
    const wrongQuestions = r.questions.filter((q, idx) => {
      const ans = r.answers[idx];
      if (ans === null || ans === undefined) return true;
      return q.subtest === 'TKP' ? (q.scores[ans] || 0) < 5 : ans !== q.answer;
    });
    const remBtn = $('btn-remedial-session');
    if (wrongQuestions.length > 0) {
      remBtn.classList.remove('hidden');
      remBtn.textContent = `Latih ${wrongQuestions.length} Soal Salah Sesi Ini`;
      remBtn.onclick = () => launchQuestionPool('Remedial Sesi', wrongQuestions, wrongQuestions.length, 'study');
    } else {
      remBtn.classList.add('hidden');
    }

    // Subtest cards with PG Marker Pin
    const subMeta = [
      { key: 'TWK', name: 'Tes Wawasan Kebangsaan' },
      { key: 'TIU', name: 'Tes Intelegensia Umum' },
      { key: 'TKP', name: 'Tes Karakteristik Pribadi' }
    ].filter((m) => evalRes.counts[m.key] > 0);

    $('subtest-result-grid').innerHTML = subMeta
      .map((m) => {
        const sc = evalRes.scores[m.key];
        const mx = evalRes.maxScores[m.key];
        const pct = mx ? Math.round((sc / mx) * 100) : 0;
        const pg = r.isFullCAT ? evalRes.rule.pg[m.key] : Math.round(mx * 0.7);
        const ok = pg === null ? true : sc >= pg;
        const pgLabel = pg === null ? 'Mengikuti kumulatif' : `Target PG: ≥ ${pg}`;
        const pgPct = pg !== null && mx ? Math.min(100, Math.round((pg / mx) * 100)) : null;
        let gapHtml = '';
        if (pg !== null) {
          const diff = sc - pg;
          if (diff >= 0) {
            gapHtml = `<div class="gap-pill pass">+${diff} poin di atas ambang batas</div>`;
          } else {
            const need = Math.abs(diff);
            const extraHint = m.key === 'TKP'
              ? `kurang ${need} poin lagi untuk tembus PG`
              : `kurang ${need} poin (${Math.ceil(need / 5)} soal benar lagi)`;
            gapHtml = `<div class="gap-pill fail">${esc(extraHint)}</div>`;
          }
        }
        return `<div class="sub-card">
          <div class="sub-card-head">
            <span class="badge badge-${m.key.toLowerCase()}">${m.key}</span>
            <span class="badge ${ok ? 'badge-pass' : 'badge-fail'}">${ok ? 'Memenuhi' : 'Belum Memenuhi'}</span>
          </div>
          <div style="font-size:0.86rem;color:var(--muted);margin-bottom:4px;">${esc(m.name)}</div>
          <div class="sub-score">${sc} <small>/ ${mx}</small></div>
          <div class="progress-track">
            <div class="progress-fill ${ok ? 'pass' : 'fail'}" style="width:${pct}%"></div>
            ${pgPct !== null ? `<div class="pg-marker" style="left:${pgPct}%" title="Batas PG: ${pg}"></div>` : ''}
          </div>
          <div class="row-between" style="font-size:0.8rem;color:var(--muted);">
            <span>${esc(pgLabel)}</span>
            <span>Skor 5: ${evalRes.correctCounts[m.key]}/${evalRes.counts[m.key]}</span>
          </div>
          ${gapHtml}
        </div>`;
      })
      .join('');

    // Time Management Analytics
    const ts = evalRes.timeStats;
    const paceLabel = avgOverall <= 54 ? 'Cepat & Ideal' : avgOverall <= 65 ? 'Cukup Baik' : 'Perlu Percepat';
    const subTimeBoxes = ['TWK', 'TIU', 'TKP']
      .filter((sub) => ts.bySubtest[sub].count > 0)
      .map((sub) => `<div class="time-box"><strong>${formatShortSec(ts.bySubtest[sub].avg)}</strong><span>Rata-rata ${sub} (${formatShortSec(ts.bySubtest[sub].sec)})</span></div>`)
      .join('');

    const slowHtml = ts.slowest.length > 0
      ? `<div style="font-weight:600;font-size:14px;margin:12px 0 8px;">Top ${ts.slowest.length} Soal Paling Menyita Waktu (klik untuk cek pembahasan)</div>
         <div class="slow-list">
           ${ts.slowest.map((item) => `<div class="slow-item clickable" data-jump-review="${item.idx}">
             <div>
               <strong>No. ${item.idx + 1} (${item.q.subtest})</strong> · ${esc(item.q.topic)}
               <span class="badge ${item.pts === 5 ? 'badge-pass' : 'badge-fail'}" style="margin-left:6px;">+${item.pts} Poin</span>
             </div>
             <span class="badge badge-warn mono">${formatShortSec(item.sec)} →</span>
           </div>`).join('')}
         </div>`
      : `<p class="muted" style="margin:0;font-size:0.86rem;">Pelacakan durasi per soal tersedia otomatis untuk setiap sesi baru.</p>`;

    $('time-analytics-body').innerHTML = `
      <div class="time-summary-grid">
        <div class="time-box"><strong>${formatShortSec(avgOverall)}/soal</strong><span>Kecepatan (${paceLabel})</span></div>
        ${subTimeBoxes}
      </div>
      ${slowHtml}
    `;

    $('time-analytics-body').querySelectorAll('[data-jump-review]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.getAttribute('data-jump-review'));
        state.reviewFilter = 'all';
        state.reviewSub = 'ALL';
        syncReviewChips();
        renderReviewView();
        setView('review');
        setTimeout(() => {
          const cards = $('review-list').querySelectorAll('.review-item');
          if (cards[idx]) cards[idx].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 60);
      });
    });

    // Integrated SKD (40%) + SKB (60%) Calculator (only for Full CAT)
    const skbCard = $('skb-calc-card');
    if (r.isFullCAT) {
      skbCard.classList.remove('hidden');
      const updateCalc = () => {
        const skbVal = Number($('skb-score-slider').value);
        const calc = computeIntegratedScore(evalRes.scores.total, skbVal);
        $('calc-skd-40').textContent = calc.skd40.toFixed(2).replace('.', ',');
        $('calc-skd-note').textContent = `${evalRes.scores.total} / 550 × 40`;
        $('calc-skb-val').textContent = String(skbVal);
        $('calc-skb-60').textContent = calc.skb60.toFixed(2).replace('.', ',');
        $('calc-final-total').textContent = calc.total.toFixed(2).replace('.', ',');
        $('calc-final-tier').textContent = calc.tier;
      };
      $('skb-score-slider').oninput = updateCalc;
      updateCalc();
    } else {
      skbCard.classList.add('hidden');
    }

    // Topic analytics
    $('topic-analytics').innerHTML = evalRes.topics
      .map((t) => {
        const cls = t.pct >= 80 ? 'high' : t.pct >= 60 ? 'mid' : 'low';
        return `<div class="topic-row">
          <div class="topic-row-top">
            <span>${esc(t.topic)}</span>
            <span class="badge badge-${t.subtest.toLowerCase()}">${t.pct}%</span>
          </div>
          <div class="topic-bar"><div class="topic-bar-fill ${cls}" style="width:${t.pct}%"></div></div>
          <div class="topic-row-foot">
            <span>Poin: ${t.earned}/${t.max} (${t.count} soal)</span>
            <button type="button" class="link-btn" data-drill-topic="${esc(t.topic)}" data-drill-sub="${t.subtest}">Latih Topik →</button>
          </div>
        </div>`;
      })
      .join('');

    $('topic-analytics').querySelectorAll('[data-drill-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startDrill(btn.getAttribute('data-drill-sub'), btn.getAttribute('data-drill-topic'), 20, 'study', 'all');
      });
    });

    // Inline Question-by-Question Evaluation right on Result View
    state.resultEvalFilter = wrongQuestions.length > 0 ? 'wrong' : 'all';
    state.resultEvalSub = 'ALL';
    state.resultEvalLimit = 10;
    syncResultEvalChips();
    renderResultEvaluation();
  }

  function syncResultEvalChips() {
    $('result-eval-filters')?.querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-reval-filter') === state.resultEvalFilter);
    });
    $('result-eval-sub-filters')?.querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-reval-sub') === state.resultEvalSub);
    });
  }

  function filterResultItems(r, filterKey, subKey) {
    return r.questions
      .map((q, idx) => ({
        q,
        idx,
        ans: r.answers[idx],
        flag: Boolean(r.flags[idx]),
        sec: (r.timeSpentSec && r.timeSpentSec[idx]) || 0
      }))
      .filter(({ q, ans, flag, sec }) => {
        if (subKey !== 'ALL' && q.subtest !== subKey) return false;
        const isEmpty = ans === null || ans === undefined;
        const isBest = !isEmpty && (q.subtest === 'TKP' ? q.scores[ans] === 5 : ans === q.answer);
        if (filterKey === 'wrong') return !isBest;
        if (filterKey === 'correct') return isBest;
        if (filterKey === 'flagged') return flag;
        if (filterKey === 'unanswered') return isEmpty;
        if (filterKey === 'bookmarked') return Boolean(state.mastery[q.id]?.bookmarked);
        if (filterKey === 'slow') return sec > 60;
        return true;
      });
  }

  function renderReviewCardsInto(listEl, items, opts) {
    const options = opts || {};
    if (!listEl) return;
    if (items.length === 0) {
      listEl.innerHTML = `<div class="card"><p class="muted" style="margin:0;">Tidak ada soal yang cocok dengan filter ini.</p></div>`;
      return;
    }

    listEl.innerHTML = items
      .map(({ q, idx, ans, flag, sec }) => {
        const rec = getMasteryRecord(q.id);
        const isEmpty = ans === null || ans === undefined;
        let pts = 0;
        if (!isEmpty) pts = q.subtest === 'TKP' ? (q.scores[ans] || 0) : (ans === q.answer ? 5 : 0);

        const statusBadge = pts === 5
          ? `<span class="badge badge-pass">+5 Poin</span>`
          : pts > 0
            ? `<span class="badge badge-topic">+${pts} Poin</span>`
            : `<span class="badge badge-fail">${isEmpty ? 'Kosong (0)' : 'Salah (0)'}</span>`;

        const hasFig = Boolean(q.figural && window.FiguralRenderer);
        const isFigOpts = hasFig && Array.isArray(q.figural.optionCells) && q.figural.optionCells.length === 5;

        const optsHtml = q.options
          .map((optText, i) => {
            const cls = ['option-btn'];
            let rightPill = '';
            if (q.subtest === 'TKP') {
              const sc = q.scores[i];
              if (sc === 5) cls.push('correct');
              else if (ans === i) cls.push('selected');
              rightPill = `<span class="opt-score-pill ${sc === 5 ? 's5' : sc === 4 ? 's4' : ''}">${sc} Poin${ans === i ? ' · Pilihanmu' : ''}</span>`;
            } else {
              if (i === q.answer) cls.push('correct');
              else if (ans === i && i !== q.answer) cls.push('wrong');
              if (i === q.answer && ans === i) rightPill = `<span class="opt-score-pill s5">Kunci · Pilihanmu</span>`;
              else if (i === q.answer) rightPill = `<span class="opt-score-pill s5">Kunci Benar</span>`;
              else if (ans === i) rightPill = `<span class="opt-score-pill">Pilihanmu</span>`;
            }
            const body = isFigOpts
              ? `${window.FiguralRenderer.renderCell(q.figural.optionCells[i], 82)}<span class="opt-text">${esc(optText)}</span>`
              : `<span class="opt-text">${esc(optText)}</span>`;
            return `<div class="${cls.join(' ')}" style="cursor:default;">
              <span class="opt-letter">${LETTERS[i]}</span>
              ${body}
              ${rightPill}
            </div>`;
          })
          .join('');

        const masteryHtml = window.CPNSStudyGuide
          ? window.CPNSStudyGuide.renderMasteryBlock(q, {
              showDiagnosis: true,
              userAns: ans,
              secSpent: sec,
              compact: Boolean(options.compact)
            })
          : `<div class="explanation-box"><strong class="exp-head">Pembahasan</strong><div>${esc(q.explanation)}</div></div>`;

        return `<article class="card review-item">
          <div class="q-meta-bar">
            <div class="q-meta-left">
              <span class="q-number">No. ${idx + 1} (${q.subtest})</span>
              <span class="badge badge-topic">${esc(q.topic)}</span>
              ${statusBadge}
              ${sec > 0 ? `<span class="badge ${sec > 60 ? 'badge-warn' : 'badge-source'} mono">${formatShortSec(sec)}</span>` : ''}
              ${flag ? '<span class="badge badge-warn">Ragu-ragu</span>' : ''}
            </div>
            <div class="q-meta-actions no-print">
              <button type="button" class="q-tool-btn ${rec.bookmarked ? 'bookmarked' : ''}" data-rev-bm="${esc(q.id)}">${rec.bookmarked ? `${IC.bookmarkFill} Tersimpan` : `${IC.bookmark} Bookmark`}</button>
              <span class="badge badge-source">${esc(q.source || 'SKD CPNS')}</span>
            </div>
          </div>
          <div class="q-body">${esc(q.question)}</div>
          ${renderTableHtml(q.table)}
          ${hasFig ? window.FiguralRenderer.renderPrompt(q.figural) : ''}
          <div class="options-list ${isFigOpts ? 'options-figural' : ''}">${optsHtml}</div>
          ${masteryHtml}
          <div class="note-box no-print">
            <label class="note-label">Catatan Pribadi</label>
            <div class="note-row">
              <input type="text" class="text-input" data-rev-note-input="${esc(q.id)}" value="${esc(rec.note || '')}" placeholder="Catat poin penting atau alasan keliru pada soal ini" />
              <button type="button" class="btn btn-secondary btn-sm" data-rev-save-note="${esc(q.id)}">Simpan</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    listEl.querySelectorAll('[data-rev-bm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggleBookmark(btn.getAttribute('data-rev-bm'));
        if (options.onRefresh) options.onRefresh();
      });
    });
    listEl.querySelectorAll('[data-rev-save-note]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-rev-save-note');
        const inp = listEl.querySelector(`[data-rev-note-input="${id}"]`);
        if (inp) saveQuestionNote(id, inp.value);
      });
    });
  }

  function renderResultEvaluation() {
    const r = state.lastResult;
    const listEl = $('result-eval-list');
    if (!r || !listEl) return;

    const allFiltered = filterResultItems(r, state.resultEvalFilter, state.resultEvalSub);
    const visible = allFiltered.slice(0, state.resultEvalLimit);
    const subEl = $('result-eval-subtitle');
    if (subEl) {
      subEl.textContent = `Menampilkan ${visible.length} dari ${allFiltered.length} soal sesuai filter — lengkap dengan diagnosis jawaban, pembahasan, dan konsep pola untuk soal sejenis.`;
    }

    renderReviewCardsInto(listEl, visible, {
      compact: true,
      onRefresh: renderResultEvaluation
    });

    const moreWrap = $('result-eval-more-wrap');
    if (moreWrap) {
      moreWrap.classList.toggle('hidden', visible.length >= allFiltered.length);
      const moreBtn = $('btn-result-eval-more');
      if (moreBtn) {
        const rem = allFiltered.length - visible.length;
        moreBtn.textContent = `Tampilkan Lebih Banyak (sisa ${rem} soal)`;
      }
    }
  }

  // --- FULL REVIEW VIEW ---
  function renderReviewView() {
    const r = state.lastResult;
    if (!r) return;

    $('review-title').textContent = `Pembahasan & Evaluasi Materi — ${r.title}`;
    $('review-subtitle').textContent = `Total Skor: ${r.evalRes.scores.total}/${r.evalRes.maxScores.total} · Durasi ${formatClock(r.elapsedSec)}`;

    const items = filterResultItems(r, state.reviewFilter, state.reviewSub);
    renderReviewCardsInto($('review-list'), items, {
      compact: false,
      onRefresh: renderReviewView
    });
  }

  function syncReviewChips() {
    $('review-status-filters').querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-filter') === state.reviewFilter);
    });
    $('review-subtest-filters').querySelectorAll('.chip').forEach((c) => {
      c.classList.toggle('active', c.getAttribute('data-sub') === state.reviewSub);
    });
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        showToast('Mode layar penuh tidak didukung pada browser ini.', 'warn');
      });
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }

  function adjustFont(delta) {
    state.prefs.fontScale = Math.max(0.88, Math.min(1.24, Number((state.prefs.fontScale + delta).toFixed(2))));
    applyPrefs();
  }

  // --- WIRE ALL EVENTS ---
  function initEvents() {
    // Theme, font, sound, fullscreen
    $('btn-theme').addEventListener('click', () => {
      state.prefs.theme = state.prefs.theme === 'dark' ? 'light' : 'dark';
      applyPrefs();
    });
    $('btn-font-inc').addEventListener('click', () => adjustFont(0.08));
    $('btn-font-dec').addEventListener('click', () => adjustFont(-0.08));
    $('m-btn-font-inc').addEventListener('click', () => adjustFont(0.08));
    $('m-btn-font-dec').addEventListener('click', () => adjustFont(-0.08));
    $('btn-sound').addEventListener('click', () => {
      state.prefs.sound = !state.prefs.sound;
      applyPrefs();
      showToast(state.prefs.sound ? 'Pengingat suara aktif' : 'Pengingat suara dimatikan');
    });
    $('btn-fullscreen').addEventListener('click', toggleFullscreen);

    // Hero primary & secondary CTAs
    $('btn-hero-start-p1')?.addEventListener('click', () => {
      startFullCAT('paket-1', 'Simulasi CAT — Paket 1', getPaketQuestions(1));
    });
    $('btn-hero-random')?.addEventListener('click', () => {
      startFullCAT('random', 'Simulasi CAT — Paket Acak', buildRandomFullCAT());
    });

    // Simulasi checkboxes & selects
    $('opt-shuffle-questions').addEventListener('change', (e) => {
      state.prefs.shuffleQuestions = e.target.checked;
      applyPrefs();
    });
    $('opt-sound-alerts').addEventListener('change', (e) => {
      state.prefs.sound = e.target.checked;
      applyPrefs();
    });
    $('opt-bkn-skin').addEventListener('change', (e) => {
      state.prefs.bknSkin = e.target.checked;
      applyPrefs();
    });
    $('opt-focus-guard').addEventListener('change', (e) => {
      state.prefs.focusGuard = e.target.checked;
      applyPrefs();
    });
    $('opt-subtest-order').addEventListener('change', (e) => {
      state.prefs.subtestOrder = e.target.value;
      applyPrefs();
      showToast(`Urutan subtes: ${e.target.value.replace(/-/g, ' → ')}`);
    });

    // Live BKN Mode toggle inside Exam Topbar
    $('btn-bkn-toggle').addEventListener('click', () => {
      state.prefs.bknSkin = !state.prefs.bknSkin;
      applyPrefs();
      if (state.view === 'exam') {
        document.body.classList.toggle('bkn-mode', Boolean(state.prefs.bknSkin));
        renderExamQuestion();
      }
      showToast(state.prefs.bknSkin ? 'Mode tampilan CAT BKN autentik aktif' : 'Mode tampilan standar aktif');
    });

    // Focus Guard (detect tab switch during timed exams)
    document.addEventListener('visibilitychange', () => {
      if (!state.prefs.focusGuard) return;
      if (state.view !== 'exam' || !state.session || !state.session.timed || state.session.paused) return;
      if (document.hidden) {
        state.session.tabSwitches = (state.session.tabSwitches || 0) + 1;
        saveSession();
      } else if (state.session.tabSwitches > 0) {
        showToast(`Pengingat Fokus: terdeteksi pindah tab (${state.session.tabSwitches}×)`, 'warn');
      }
    });

    // Target Instansi & Countdown Modal
    $('btn-edit-target').addEventListener('click', () => {
      $('inp-target-instansi').value = state.prefs.targetInstansi || '';
      $('inp-target-date').value = state.prefs.targetDate || '';
      $('inp-target-score').value = state.prefs.targetScore || 420;
      $('target-modal').classList.remove('hidden');
    });
    $('btn-close-target').addEventListener('click', () => $('target-modal').classList.add('hidden'));
    $('target-modal').addEventListener('click', (e) => {
      if (e.target === $('target-modal')) $('target-modal').classList.add('hidden');
    });
    $('btn-save-target').addEventListener('click', () => {
      state.prefs.targetInstansi = ($('inp-target-instansi').value || '').trim() || 'Instansi Impian Anda';
      state.prefs.targetDate = $('inp-target-date').value || '';
      state.prefs.targetScore = Math.max(286, Math.min(550, Number($('inp-target-score').value) || 420));
      applyPrefs();
      renderTargetCard();
      $('target-modal').classList.add('hidden');
      showToast('Target CPNS dan jadwal tes tersimpan.', 'success');
    });

    // Expansion Pakets 9..90 launch button
    $('btn-start-expansion').addEventListener('click', () => {
      const p = Number($('select-expansion-paket').value);
      if (!p) return;
      startFullCAT(`paket-${p}`, `Simulasi CAT — Paket ${p}`, getPaketQuestions(p));
    });

    // Mode Kuis Kilat 60 Detik (Blitz)
    $('btn-start-blitz').addEventListener('click', startBlitz);
    $('btn-blitz-again').addEventListener('click', startBlitz);
    $('btn-exit-blitz').addEventListener('click', () => {
      stopBlitzTimer();
      renderHome();
      setView('home');
    });
    $('btn-blitz-home').addEventListener('click', () => {
      stopBlitzTimer();
      renderHome();
      setView('home');
    });

    // Text-to-Speech (Pembaca Soal Suara)
    $('btn-tts-exam').addEventListener('click', () => {
      if (!state.session) return;
      const q = BANK_BY_ID.get(state.session.questionIds[state.session.currentIdx]);
      if (q) toggleSpeechForQuestion(q);
    });

    // Materi print button
    $('btn-print-materi').addEventListener('click', () => window.print());

    // Chart metric switcher (Total / TWK / TIU / TKP)
    $('chart-metric-tabs').querySelectorAll('[data-chart-metric]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.chartMetric = btn.getAttribute('data-chart-metric');
        $('chart-metric-tabs').querySelectorAll('[data-chart-metric]').forEach((b) => b.classList.toggle('active', b === btn));
        renderProgressChart(readStore(STORAGE_HISTORY, []));
      });
    });

    // Brand home navigation
    $('btn-home-brand').addEventListener('click', () => {
      if (state.view === 'exam') {
        pauseExam();
        return;
      }
      renderHome();
      setView('home');
    });

    // Pulse shortcuts & Goal editor
    $('btn-edit-goal').addEventListener('click', () => {
      $('goal-preset-row').querySelectorAll('.chip').forEach((c) => {
        c.classList.toggle('active', Number(c.getAttribute('data-goal')) === (state.prefs.dailyGoal || 30));
      });
      $('goal-modal').classList.remove('hidden');
    });
    $('goal-preset-row').querySelectorAll('.chip').forEach((c) => {
      c.addEventListener('click', () => {
        state.prefs.dailyGoal = Number(c.getAttribute('data-goal'));
        applyPrefs();
        renderDailyPulse();
        $('goal-modal').classList.add('hidden');
        showToast(`Target harian diubah menjadi ${state.prefs.dailyGoal} soal/hari`, 'success');
      });
    });
    $('btn-close-goal').addEventListener('click', () => $('goal-modal').classList.add('hidden'));
    $('goal-modal').addEventListener('click', (e) => {
      if (e.target === $('goal-modal')) $('goal-modal').classList.add('hidden');
    });

    $('btn-pulse-mistakes').addEventListener('click', () => {
      const ids = getMistakeIds();
      if (ids.length === 0) {
        showToast('Belum ada soal di Bank Salah.', 'success');
        return;
      }
      launchQuestionPool('Remedial Bank Salah', ids.map((id) => BANK_BY_ID.get(id)).filter(Boolean), 20, 'study');
    });
    $('btn-pulse-bookmarks').addEventListener('click', () => {
      switchTab('bank');
      $('bank-filter-status').value = 'bookmarks';
      renderBankExplorer();
    });

    // Dashboard tabs
    document.querySelectorAll('.tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.getAttribute('data-tab')));
    });

    // Formasi radio
    $('formasi-grid').querySelectorAll('input[name="formasi"]').forEach((radio) => {
      radio.addEventListener('change', () => {
        state.formasi = radio.value;
        $('formasi-grid').querySelectorAll('.formasi-option').forEach((lbl) => {
          lbl.classList.toggle('active', lbl.querySelector('input').checked);
        });
      });
    });

    // Mini tryouts
    $('mini-tryout-grid').querySelectorAll('[data-mini]').forEach((btn) => {
      btn.addEventListener('click', () => startMiniTryout(btn.getAttribute('data-mini')));
    });

    // Resume / Discard
    $('btn-resume-session').addEventListener('click', () => {
      const saved = readStore(STORAGE_SESSION, null);
      if (!saved) return;
      // Backward compatibility for legacy sessions that used wall-clock endAt
      if (saved.timed && typeof saved.remainingSec !== 'number') {
        saved.remainingSec = Math.max(60, Math.ceil(((saved.endAt || Date.now()) - Date.now()) / 1000));
      }
      saved.paused = false;
      if (!Array.isArray(saved.timeSpentSec)) saved.timeSpentSec = new Array(saved.questionIds.length).fill(0);
      if (!saved.eliminated) saved.eliminated = {};
      state.session = saved;
      state.navSubFilter = 'ALL';
      openExamView();
    });
    $('btn-discard-session').addEventListener('click', () => {
      askConfirm('Hapus Sesi Tersimpan?', 'Progres ujian yang belum selesai akan dihapus permanen.', () => {
        writeStore(STORAGE_SESSION, null);
        renderHome();
        showToast('Sesi tersimpan dihapus');
      }, true);
    });

    // Quick drills
    $('btn-qd-mistakes').addEventListener('click', () => {
      launchQuestionPool('Remedial Bank Salah', getMistakeIds().map((id) => BANK_BY_ID.get(id)).filter(Boolean), 25, 'study');
    });
    $('btn-qd-bookmarks').addEventListener('click', () => {
      launchQuestionPool('Latihan Bookmark', getBookmarkIds().map((id) => BANK_BY_ID.get(id)).filter(Boolean), 25, 'study');
    });
    $('btn-qd-unseen').addEventListener('click', () => {
      launchQuestionPool('Latihan Soal Baru', getUnseenIds().map((id) => BANK_BY_ID.get(id)).filter(Boolean), 20, 'study');
    });

    // Custom Drill controls
    $('drill-source-row').querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drillSource = btn.getAttribute('data-source');
        state.drillTopic = 'ALL';
        renderDrillTab();
      });
    });
    $('drill-subtest-row').querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.drillSubtest = btn.getAttribute('data-subtest');
        state.drillTopic = 'ALL';
        $('drill-subtest-row').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
        renderDrillTopics();
      });
    });
    $('btn-start-drill').addEventListener('click', () => {
      const count = Number($('drill-count').value);
      const mode = $('drill-mode').value;
      startDrill(state.drillSubtest, state.drillTopic, count, mode, state.drillSource);
    });

    // Materi & Flashcards controls
    document.querySelectorAll('[data-materi-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.materiView = btn.getAttribute('data-materi-view');
        document.querySelectorAll('[data-materi-view]').forEach((b) => b.classList.toggle('active', b === btn));
        renderMateriTab();
      });
    });
    $('materi-sub-filters').querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.materiSub = btn.getAttribute('data-msub');
        $('materi-sub-filters').querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === btn));
        state.fcIndex = 0;
        renderMateriTab();
      });
    });
    $('materi-search').addEventListener('input', (e) => {
      state.materiSearch = e.target.value;
      renderMateriModules();
    });

    const flipCard = () => {
      if (state.fcDeck.length === 0) return;
      state.fcFlipped = !state.fcFlipped;
      $('fc-card').classList.toggle('flipped', state.fcFlipped);
    };
    $('fc-card').addEventListener('click', flipCard);
    $('fc-card').addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipCard();
      }
    });
    $('btn-fc-prev').addEventListener('click', () => {
      if (state.fcDeck.length === 0) return;
      state.fcIndex = (state.fcIndex - 1 + state.fcDeck.length) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcards(true);
    });
    $('btn-fc-next').addEventListener('click', () => {
      if (state.fcDeck.length === 0) return;
      state.fcIndex = (state.fcIndex + 1) % state.fcDeck.length;
      state.fcFlipped = false;
      renderFlashcards(true);
    });
    $('btn-fc-know').addEventListener('click', () => {
      const card = state.fcDeck[state.fcIndex];
      if (!card) return;
      if (!state.flashcards.knownIds.includes(card.id)) {
        state.flashcards.knownIds.push(card.id);
        saveFlashcards();
      }
      state.fcFlipped = false;
      if (state.fcOnlyUnmastered) rebuildFlashcardDeck(false);
      else state.fcIndex = (state.fcIndex + 1) % Math.max(1, state.fcDeck.length);
      renderFlashcards(true);
      showToast('Ditandai sudah hafal.', 'success');
    });
    $('btn-fc-again').addEventListener('click', () => {
      const card = state.fcDeck[state.fcIndex];
      if (!card) return;
      state.flashcards.knownIds = state.flashcards.knownIds.filter((id) => id !== card.id);
      saveFlashcards();
      state.fcFlipped = false;
      state.fcIndex = (state.fcIndex + 1) % Math.max(1, state.fcDeck.length);
      renderFlashcards(true);
    });
    $('fc-only-unmastered').addEventListener('change', (e) => {
      state.fcOnlyUnmastered = e.target.checked;
      state.fcIndex = 0;
      rebuildFlashcardDeck(false);
      renderFlashcards(true);
    });
    $('btn-fc-shuffle').addEventListener('click', () => {
      state.fcIndex = 0;
      rebuildFlashcardDeck(true);
      renderFlashcards(true);
      showToast('Urutan flashcard diacak');
    });
    $('btn-fc-reset').addEventListener('click', () => {
      askConfirm('Reset Progres Flashcard?', 'Semua status hafalan flashcard akan dikembalikan ke belum hafal.', () => {
        state.flashcards.knownIds = [];
        saveFlashcards();
        state.fcIndex = 0;
        rebuildFlashcardDeck(false);
        renderFlashcards(true);
        showToast('Progres flashcard direset');
      }, true);
    });

    // Bank Soal Explorer events (debounced search across 10,000 questions!)
    let bankSearchTimer = null;
    const resetAndRenderBank = () => {
      state.bankLimit = 25;
      renderBankExplorer();
    };
    $('bank-search').addEventListener('input', () => {
      clearTimeout(bankSearchTimer);
      bankSearchTimer = setTimeout(resetAndRenderBank, 150);
    });
    $('bank-filter-sub').addEventListener('change', () => {
      syncBankTopicOptions();
      resetAndRenderBank();
    });
    $('bank-filter-topic')?.addEventListener('change', resetAndRenderBank);
    $('bank-filter-paket').addEventListener('change', resetAndRenderBank);
    $('bank-filter-status').addEventListener('change', resetAndRenderBank);
    $('bank-reveal-toggle').addEventListener('change', () => renderBankExplorer());
    $('btn-bank-more').addEventListener('click', () => {
      state.bankLimit += 25;
      renderBankExplorer();
    });
    $('btn-drill-bank-filtered').addEventListener('click', () => {
      if (!state.bankFiltered || state.bankFiltered.length === 0) {
        showToast('Tidak ada soal pada hasil filter saat ini.', 'warn');
        return;
      }
      const kw = ($('bank-search').value || '').trim();
      const title = kw ? `Latihan Filter "${kw}"` : 'Latihan Hasil Filter Bank Soal';
      launchQuestionPool(title, state.bankFiltered, Math.min(30, state.bankFiltered.length), 'study');
    });

    // Data Export / Import / Clear History
    $('btn-export-data').addEventListener('click', exportUserData);
    $('btn-import-data').addEventListener('click', () => $('import-file-input').click());
    $('import-file-input').addEventListener('change', (e) => {
      importUserData(e.target.files[0]);
      e.target.value = '';
    });
    $('btn-clear-history').addEventListener('click', () => {
      askConfirm('Bersihkan Seluruh Riwayat?', 'Semua riwayat tryout di perangkat ini akan dihapus (Bookmark dan Catatan tetap aman).', () => {
        writeStore(STORAGE_HISTORY, []);
        renderHome();
        showToast('Riwayat simulasi dibersihkan');
      }, true);
    });

    // Granular Local Progress Reset Modal
    const closeResetModal = () => $('reset-modal')?.classList.add('hidden');
    $('btn-open-reset-modal')?.addEventListener('click', () => $('reset-modal')?.classList.remove('hidden'));
    $('btn-close-reset')?.addEventListener('click', closeResetModal);
    $('reset-modal')?.addEventListener('click', (e) => {
      if (e.target === $('reset-modal')) closeResetModal();
    });

    $('btn-reset-attempts')?.addEventListener('click', () => {
      closeResetModal();
      askConfirm(
        'Reset Status Pernah Dikerjakan & Bank Salah?',
        'Seluruh 10.000 soal akan kembali menjadi Belum Dikerjakan dan Bank Salah dikosongkan. Bookmark dan Catatan Pribadi Anda tetap aman.',
        () => {
          const nextMastery = {};
          for (const [qId, rec] of Object.entries(state.mastery || {})) {
            if (rec && (rec.bookmarked || (rec.note && rec.note.trim()))) {
              nextMastery[qId] = {
                attempts: 0,
                bestScore: 0,
                lastScore: null,
                inMistakeBank: false,
                bookmarked: Boolean(rec.bookmarked),
                note: rec.note || '',
                totalTimeSec: 0
              };
            }
          }
          state.mastery = nextMastery;
          saveMastery();
          renderHome();
          if (state.activeTab === 'bank') renderBankExplorer();
          showToast('Status soal dikerjakan & Bank Salah direset (Bookmark & Catatan tetap aman).', 'success');
        },
        true
      );
    });

    $('btn-reset-activity')?.addEventListener('click', () => {
      closeResetModal();
      askConfirm(
        'Reset Riwayat, Streak & Statistik Aktivitas?',
        'Riwayat tryout, kalender 12 minggu, streak harian, rekor Kuis Kilat, dan rekor Lab Interaktif akan direset. Bookmark & Catatan tetap aman.',
        () => {
          writeStore(STORAGE_HISTORY, []);
          state.daily = { byDate: {} };
          saveDaily();
          state.prefs.blitzBest = 0;
          applyPrefs();
          if (window.InteractiveLab?.writeStats) window.InteractiveLab.writeStats({});
          renderHome();
          showToast('Riwayat, streak, dan statistik aktivitas berhasil direset.', 'success');
        },
        true
      );
    });

    $('btn-reset-all')?.addEventListener('click', () => {
      closeResetModal();
      askConfirm(
        'Reset Total Semua Data Lokal?',
        'Tindakan ini akan menghapus seluruh data di perangkat ini (status soal, Bank Salah, Bookmark, Catatan Pribadi, Riwayat, Kalender, Flashcard, Lab Interaktif, Target, dan sesi aktif) agar mulai dari nol.',
        () => {
          writeStore(STORAGE_SESSION, null);
          writeStore(STORAGE_HISTORY, []);
          state.session = null;
          state.lastResult = null;
          state.mastery = {};
          saveMastery();
          state.daily = { byDate: {} };
          saveDaily();
          state.flashcards = { knownIds: [] };
          saveFlashcards();
          if (window.InteractiveLab?.writeStats) window.InteractiveLab.writeStats({});
          state.prefs.dailyGoal = 30;
          state.prefs.targetInstansi = 'Instansi Impian Anda';
          state.prefs.targetDate = '';
          state.prefs.targetScore = 420;
          state.prefs.blitzBest = 0;
          applyPrefs();
          renderHome();
          if (state.activeTab === 'bank') renderBankExplorer();
          if (state.activeTab === 'materi') renderMateriTab();
          showToast('Seluruh data progres lokal berhasil direset ke kondisi awal.', 'success');
        },
        true
      );
    });

    // Exam Controls (Desktop + Mobile)
    $('btn-prev').addEventListener('click', () => moveQuestion(-1));
    $('btn-next').addEventListener('click', () => moveQuestion(1));
    $('btn-flag').addEventListener('click', toggleFlag);
    $('btn-clear-ans').addEventListener('click', clearCurrentAnswer);
    $('m-btn-clear-ans').addEventListener('click', () => {
      clearCurrentAnswer();
      $('mobile-drawer').classList.add('hidden');
    });

    $('btn-bookmark-exam').addEventListener('click', () => {
      if (!state.session) return;
      const qId = state.session.questionIds[state.session.currentIdx];
      toggleBookmark(qId);
      renderExamQuestion();
    });
    $('btn-save-study-note').addEventListener('click', () => {
      if (!state.session) return;
      const qId = state.session.questionIds[state.session.currentIdx];
      saveQuestionNote(qId, $('study-note-input').value);
    });

    // Scratchpad triggers
    ['btn-scratchpad-top', 'btn-scratchpad-inline', 'm-btn-pad'].forEach((id) => {
      $(id).addEventListener('click', () => window.Scratchpad?.toggle());
    });

    // Pause triggers
    $('btn-pause-exam').addEventListener('click', pauseExam);
    $('btn-resume-from-pause').addEventListener('click', resumeFromPause);
    $('btn-pause-home').addEventListener('click', () => {
      $('pause-modal').classList.add('hidden');
      stopTimer();
      saveSession();
      renderHome();
      setView('home');
      showToast('Sesi tersimpan — Anda bisa melanjutkan kapan saja.', 'success');
    });

    // Quick Jumps
    $('btn-jump-empty').addEventListener('click', () => {
      jumpToNextByPredicate((i) => state.session.answers[i] === null || state.session.answers[i] === undefined, 'Semua soal sudah terjawab.');
    });
    $('m-btn-jump-empty').addEventListener('click', () => {
      jumpToNextByPredicate((i) => state.session.answers[i] === null || state.session.answers[i] === undefined, 'Semua soal sudah terjawab.');
    });
    $('btn-jump-flag').addEventListener('click', () => {
      jumpToNextByPredicate((i) => Boolean(state.session.flags[i]), 'Tidak ada soal yang ditandai ragu-ragu.');
    });
    $('m-btn-jump-flag')?.addEventListener('click', () => {
      jumpToNextByPredicate((i) => Boolean(state.session.flags[i]), 'Tidak ada soal yang ditandai ragu-ragu.');
    });

    // Mobile bottom bar & drawer
    $('m-btn-prev').addEventListener('click', () => moveQuestion(-1));
    $('m-btn-next').addEventListener('click', () => moveQuestion(1));
    $('m-btn-flag').addEventListener('click', toggleFlag);
    $('m-btn-drawer').addEventListener('click', () => $('mobile-drawer').classList.remove('hidden'));
    $('btn-close-drawer').addEventListener('click', () => $('mobile-drawer').classList.add('hidden'));
    $('mobile-drawer').addEventListener('click', (e) => {
      if (e.target === $('mobile-drawer')) $('mobile-drawer').classList.add('hidden');
    });

    // Finish flow
    ['btn-finish-top', 'btn-finish-side', 'btn-finish-drawer'].forEach((id) => {
      $(id).addEventListener('click', openFinishModal);
    });
    $('btn-cancel-finish').addEventListener('click', () => $('finish-modal').classList.add('hidden'));
    $('btn-confirm-finish').addEventListener('click', finalizeExam);
    $('finish-modal').addEventListener('click', (e) => {
      if (e.target === $('finish-modal')) $('finish-modal').classList.add('hidden');
    });

    // Generic Confirm Modal
    $('btn-confirm-cancel').addEventListener('click', () => {
      $('confirm-modal').classList.add('hidden');
      state.confirmCallback = null;
    });
    $('btn-confirm-ok').addEventListener('click', () => {
      const cb = state.confirmCallback;
      state.confirmCallback = null;
      $('confirm-modal').classList.add('hidden');
      if (typeof cb === 'function') cb();
    });
    $('confirm-modal').addEventListener('click', (e) => {
      if (e.target === $('confirm-modal')) {
        $('confirm-modal').classList.add('hidden');
        state.confirmCallback = null;
      }
    });

    // Figural Lightbox Zoom (delegated for Exam, Review & Bank Explorer)
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest?.('[data-fig-zoom]');
      if (!trigger) return;
      if (trigger.closest('#figural-zoom-modal')) return;
      $('figural-zoom-content').innerHTML = trigger.outerHTML;
      $('figural-zoom-modal').classList.remove('hidden');
    });
    $('btn-close-fig-zoom').addEventListener('click', () => $('figural-zoom-modal').classList.add('hidden'));
    $('figural-zoom-modal').addEventListener('click', (e) => {
      if (e.target === $('figural-zoom-modal')) $('figural-zoom-modal').classList.add('hidden');
    });

    // Keyboard shortcuts (Exam, Blitz 60d, Flashcards 3D, Interactive Lab)
    document.addEventListener('keydown', (e) => {
      const tag = (e.target?.tagName || '').toLowerCase();
      const typing = tag === 'input' || tag === 'textarea' || tag === 'select';

      if (e.key === 'Escape') {
        ['finish-modal', 'mobile-drawer', 'figural-zoom-modal', 'confirm-modal', 'goal-modal', 'target-modal', 'reset-modal'].forEach((id) => {
          $(id)?.classList.add('hidden');
        });
        window.Scratchpad?.close();
        if (state.view === 'blitz') {
          stopBlitzTimer();
          renderHome();
          setView('home');
        }
        return;
      }

      if (typing) return;
      const k = e.key.toLowerCase();

      // Mode Kuis Kilat 60 Detik: A-E / 1-5 jawab cepat
      if (state.view === 'blitz' && state.blitz && !state.blitz.locked && !$('blitz-q-card').classList.contains('hidden')) {
        let idx = -1;
        if (['a', 'b', 'c', 'd', 'e'].includes(k)) idx = k.charCodeAt(0) - 97;
        else if (['1', '2', '3', '4', '5'].includes(k)) idx = Number(k) - 1;
        if (idx >= 0) {
          e.preventDefault();
          $('blitz-options')?.querySelector(`[data-blitz-opt="${idx}"]`)?.click();
        }
        return;
      }

      // Flashcards & Lab Interaktif di Tab Materi
      if (state.view === 'home' && state.activeTab === 'materi') {
        if (state.materiView === 'flashcards') {
          if (k === ' ') { e.preventDefault(); flipCard(); }
          else if (k === 'arrowleft') { e.preventDefault(); $('btn-fc-prev').click(); }
          else if (k === 'arrowright') { e.preventDefault(); $('btn-fc-next').click(); }
          else if (k === '1') { e.preventDefault(); $('btn-fc-again').click(); }
          else if (k === '2') { e.preventDefault(); $('btn-fc-know').click(); }
          return;
        }
        if (state.materiView === 'lab' && window.InteractiveLab?.handleKey) {
          if (window.InteractiveLab.handleKey(k)) e.preventDefault();
          return;
        }
      }

      if (state.view !== 'exam' || !state.session) return;
      if (!$('finish-modal').classList.contains('hidden')) return;
      if (!$('pause-modal').classList.contains('hidden')) return;
      if (window.Scratchpad?.isOpen()) {
        if (k === 'k') { e.preventDefault(); window.Scratchpad.close(); }
        return;
      }

      if (k === 'arrowright') { e.preventDefault(); moveQuestion(1); }
      else if (k === 'arrowleft') { e.preventDefault(); moveQuestion(-1); }
      else if (k === 'r') { e.preventDefault(); toggleFlag(); }
      else if (k === 's') {
        e.preventDefault();
        toggleBookmark(state.session.questionIds[state.session.currentIdx]);
        renderExamQuestion();
      }
      else if (k === 'k') { e.preventDefault(); window.Scratchpad?.toggle(); }
      else if (k === 'v') {
        e.preventDefault();
        const q = BANK_BY_ID.get(state.session.questionIds[state.session.currentIdx]);
        if (q) toggleSpeechForQuestion(q);
      }
      else if (k === 'p') { e.preventDefault(); pauseExam(); }
      else if (k === 'f') { e.preventDefault(); toggleFullscreen(); }
      else if (['a', 'b', 'c', 'd', 'e'].includes(k)) { selectOption(k.charCodeAt(0) - 97); }
      else if (['1', '2', '3', '4', '5'].includes(k)) { selectOption(Number(k) - 1); }
    });

    // Autosave session immediately before refresh/tab close & auto-expand concept details before print/PDF
    window.addEventListener('beforeunload', () => {
      if (state.session) saveSession();
    });
    window.addEventListener('beforeprint', () => {
      document.querySelectorAll('details.mastery-concept-details').forEach((d) => {
        d.setAttribute('open', 'open');
      });
    });

    // Result actions
    const openFullReview = () => {
      state.reviewFilter = 'all';
      state.reviewSub = 'ALL';
      syncReviewChips();
      renderReviewView();
      setView('review');
    };
    $('btn-open-review').addEventListener('click', openFullReview);
    $('btn-result-open-full-review')?.addEventListener('click', openFullReview);

    // Inline Result Evaluation filters & pagination
    $('result-eval-filters')?.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resultEvalFilter = btn.getAttribute('data-reval-filter');
        state.resultEvalLimit = 10;
        syncResultEvalChips();
        renderResultEvaluation();
      });
    });
    $('result-eval-sub-filters')?.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.resultEvalSub = btn.getAttribute('data-reval-sub');
        state.resultEvalLimit = 10;
        syncResultEvalChips();
        renderResultEvaluation();
      });
    });
    $('btn-result-eval-more')?.addEventListener('click', () => {
      state.resultEvalLimit += 15;
      renderResultEvaluation();
    });

    // Global delegated actions inside Mastery Explanation Blocks (Open Module / Open Lab / Drill 10 Similar Questions)
    document.addEventListener('click', (e) => {
      const modBtn = e.target.closest?.('[data-open-module]');
      if (modBtn) {
        const modId = modBtn.getAttribute('data-open-module');
        state.materiView = 'modules';
        state.materiSub = 'ALL';
        state.materiSearch = '';
        if ($('materi-search')) $('materi-search').value = '';
        $('materi-sub-filters')?.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c.getAttribute('data-msub') === 'ALL'));
        renderHome();
        setView('home');
        switchTab('materi');
        setTimeout(() => {
          const targetCard = document.querySelector(`[data-module-id="${modId}"]`);
          if (targetCard) {
            targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            targetCard.classList.add('module-highlight');
            setTimeout(() => targetCard.classList.remove('module-highlight'), 2200);
          }
        }, 80);
        return;
      }

      const labBtn = e.target.closest?.('[data-open-lab-mode]');
      if (labBtn) {
        const mode = labBtn.getAttribute('data-open-lab-mode');
        state.materiView = 'lab';
        renderHome();
        setView('home');
        switchTab('materi');
        window.InteractiveLab?.openMode(mode);
        return;
      }

      const simBtn = e.target.closest?.('[data-drill-similar-sub]');
      if (simBtn) {
        const sub = simBtn.getAttribute('data-drill-similar-sub');
        const topic = simBtn.getAttribute('data-drill-similar-topic');
        const startSimilar = () => {
          const unseenPool = BANK.filter((q) => q.subtest === sub && q.topic === topic && !state.mastery[q.id]?.attempts);
          const fullPool = BANK.filter((q) => q.subtest === sub && q.topic === topic);
          const pickedPool = unseenPool.length >= 10 ? unseenPool : fullPool;
          launchQuestionPool(`Latihan Variasi ${topic}`, pickedPool, 10, 'study');
        };
        if (state.view === 'exam' && state.session) {
          askConfirm(
            'Mulai Latihan Variasi Baru?',
            `Sesi saat ini akan diganti dengan 10 soal latihan variasi topik ${topic}.`,
            startSimilar,
            false
          );
        } else {
          startSimilar();
        }
      }
    });
    $('btn-print-result').addEventListener('click', () => window.print());
    $('btn-print-review').addEventListener('click', () => window.print());
    $('btn-retry-exam').addEventListener('click', () => {
      const r = state.lastResult;
      if (!r) return;
      if (r.paketKey && r.paketKey.startsWith('paket-')) {
        const p = Number(r.paketKey.split('-')[1]);
        startFullCAT(r.paketKey, r.title, getPaketQuestions(p));
      } else if (r.paketKey === 'random') {
        startFullCAT('random', 'Simulasi CAT — Paket Acak', buildRandomFullCAT());
      } else if (r.paketKey && r.paketKey.startsWith('mini-')) {
        startMiniTryout(r.paketKey.split('-')[1]);
      } else if (r.paketKey === 'sprint-15') {
        startMiniTryout('SPRINT');
      } else {
        launchQuestionPool(r.title.replace(/\s*\(\d+\s+Soal\)$/, ''), r.questions, r.questions.length, 'study');
      }
    });
    $('btn-back-home').addEventListener('click', () => {
      renderHome();
      setView('home');
    });

    // Review filters
    $('review-status-filters').querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewFilter = btn.getAttribute('data-filter');
        syncReviewChips();
        renderReviewView();
      });
    });
    $('review-subtest-filters').querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewSub = btn.getAttribute('data-sub');
        syncReviewChips();
        renderReviewView();
      });
    });
    $('btn-review-back-result').addEventListener('click', () => setView('result'));
    $('btn-review-home').addEventListener('click', () => {
      renderHome();
      setView('home');
    });
  }

  // --- Boot ---
  if (typeof document !== 'undefined' && $('app')) {
    applyPrefs();
    initEvents();
    renderHome();
    setView('home');
    // Register offline PWA Service Worker only on HTTP/HTTPS (never on file://)
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof location !== 'undefined' && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }
})();
