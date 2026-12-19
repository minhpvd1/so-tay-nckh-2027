/* Persistent localStorage store — 100% offline, schema-validated, FSRS-5 enabled */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory(require("./fsrs.js"), root);
  } else {
    root.NCKHStore = factory(root.NCKHFSRS, root);
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function (FSRS, root) {
  "use strict";

  const STORAGE_KEY = "nckh2027_course_v52";
  const LEGACY_ACTIVE_MEMBER_KEY = "nckh2027_active_member";
  const LEGACY_KEY_PREFIX = "nckh2027_course_v5_";
  const LEGACY_MEMBER_IDS = new Set(["minh", "vy", "minhanh", "yennhi"]);
  const CORE_LESSONS = ["ch1", "ch2", "ch4", "ch3", "ch6", "ch11", "ch12", "ch8", "ch9", "ch10"];
  const CORE_LESSON_SET = new Set(CORE_LESSONS);
  const VALID_CHAPTERS = new Set([
    "home",
    "ch1", "ch2", "ch3", "ch4", "ch5", "ch6",
    "ch7", "ch8", "ch9", "ch10", "ch11", "ch12",
  ]);
  const VALID_LEGACY_RATINGS = new Set(["chua_nho", "con_vap", "noi_duoc"]);

  function defaultState() {
    return {
      schemaVersion: 52,
      lastChapter: "home",
      lastLesson: "ch1",
      retellDone: {},
      recallRatings: {}, // legacy { R01: 'chua_nho' | 'con_vap' | 'noi_duoc' }
      fsrsCards: {},     // { R01: FSRS-5 card }
      fsrsLog: [],       // append-only review events (capped at 500)
      checklist: {},     // { c1: true, ... }
      stageMode: "script",
      slideIndex: 0,
      visited: {},
      completedLessons: {}, // ONLY explicit completion or passed micro-check
      examAnswers: {},   // { E01: 1, ... }
      examBestScore: 0,
      examSubmitted: false,
      lensMode: "beginner", // kept for legacy migration compatibility
      fontScale: 100,       // 100 | 110 | 118
      microChecksDone: {},  // { ch1: true, ... }
      defensePracticed: {}, // { 1: true, ... }
      cs10Notes: "",        // Live meeting minutes draft in Ch.12
      inlineGlossEnabled: false,
      stickyTabsEnabled: false,
      floatingDockEnabled: true,
    };
  }

  function isPlainObject(v) {
    return Boolean(v) && typeof v === "object" && !Array.isArray(v);
  }

  function toBool(v, fallback) {
    if (v === undefined || v === null) return Boolean(fallback);
    if (typeof v === "boolean") return v;
    if (typeof v === "string") {
      const s = v.trim().toLowerCase();
      if (s === "false" || s === "0" || s === "no" || s === "") return false;
      if (s === "true" || s === "1" || s === "yes") return true;
      return Boolean(fallback);
    }
    if (typeof v === "number") return v !== 0;
    return Boolean(v);
  }

  function sanitizeBoolMap(obj) {
    if (!isPlainObject(obj)) return {};
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      if (typeof k === "string" && k.length <= 40) out[k] = toBool(v, false);
    }
    return out;
  }

  function sanitizeNumMap(obj, min, max) {
    if (!isPlainObject(obj)) return {};
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      const n = Number(v);
      if (typeof k === "string" && Number.isInteger(n) && n >= min && n <= max) {
        out[k] = n;
      }
    }
    return out;
  }

  function sanitizeFsrsCard(raw) {
    if (!isPlainObject(raw)) return null;
    const validStates = new Set(["new", "learning", "review", "relearning"]);
    const st = validStates.has(raw.state) ? raw.state : "new";
    const d = Number(raw.difficulty);
    const s = Number(raw.stability);
    const reps = Number(raw.reps);
    const lapses = Number(raw.lapses);
    const due = Number(raw.due);
    const lastRev = raw.lastReview === null || raw.lastReview === undefined ? null : Number(raw.lastReview);
    if (!Number.isFinite(d) || !Number.isFinite(s) || !Number.isFinite(due)) return null;
    return {
      state: st,
      difficulty: Math.min(10, Math.max(0, d)),
      stability: Math.max(0, s),
      reps: Number.isInteger(reps) && reps >= 0 ? reps : 0,
      lapses: Number.isInteger(lapses) && lapses >= 0 ? lapses : 0,
      lastReview: Number.isFinite(lastRev) ? lastRev : null,
      due,
      lastGrade: [1, 2, 3, 4].includes(Number(raw.lastGrade)) ? Number(raw.lastGrade) : null,
    };
  }

  function validateAndMigrate(raw) {
    if (!isPlainObject(raw)) {
      return { ok: false, error: "Tệp JSON không đúng định dạng đối tượng.", state: defaultState() };
    }
    const base = defaultState();
    base.lastChapter = VALID_CHAPTERS.has(raw.lastChapter) ? raw.lastChapter : "home";
    base.lastLesson = CORE_LESSON_SET.has(raw.lastLesson)
      ? raw.lastLesson
      : (CORE_LESSON_SET.has(raw.lastChapter) ? raw.lastChapter : "ch1");
    base.retellDone = sanitizeBoolMap(raw.retellDone);
    if (isPlainObject(raw.recallRatings)) {
      for (const [k, v] of Object.entries(raw.recallRatings)) {
        if (VALID_LEGACY_RATINGS.has(v)) base.recallRatings[k] = v;
      }
    }
    if (isPlainObject(raw.fsrsCards)) {
      for (const [k, v] of Object.entries(raw.fsrsCards)) {
        const clean = sanitizeFsrsCard(v);
        if (clean) base.fsrsCards[k] = clean;
      }
    }
    if (Array.isArray(raw.fsrsLog)) {
      base.fsrsLog = raw.fsrsLog
        .filter((ev) => isPlainObject(ev) && typeof ev.id === "string" && Number.isFinite(Number(ev.ts)) && [1, 2, 3, 4].includes(Number(ev.grade)))
        .slice(-500);
    }
    base.checklist = sanitizeBoolMap(raw.checklist);
    base.stageMode = ["script", "keywords", "exam"].includes(raw.stageMode) ? raw.stageMode : "script";
    const sIdx = Number(raw.slideIndex);
    base.slideIndex = Number.isInteger(sIdx) && sIdx >= 0 && sIdx < 20 ? sIdx : 0;
    base.visited = sanitizeBoolMap(raw.visited);
    base.completedLessons = sanitizeBoolMap(raw.completedLessons);
    base.examAnswers = sanitizeNumMap(raw.examAnswers, 0, 10);
    const best = Number(raw.examBestScore);
    base.examBestScore = Number.isFinite(best) && best >= 0 && best <= 15 ? Math.round(best) : 0;
    base.examSubmitted = toBool(raw.examSubmitted, false);
    base.lensMode = raw.lensMode === "council" ? "council" : "beginner";
    const fs = Number(raw.fontScale);
    base.fontScale = [100, 110, 118].includes(fs) ? fs : 100;
    base.microChecksDone = sanitizeBoolMap(raw.microChecksDone);
    base.defensePracticed = sanitizeBoolMap(raw.defensePracticed);
    base.cs10Notes = typeof raw.cs10Notes === "string" ? raw.cs10Notes.slice(0, 8000) : "";
    base.inlineGlossEnabled = toBool(raw.inlineGlossEnabled, false);
    base.stickyTabsEnabled = toBool(raw.stickyTabsEnabled, false);
    base.floatingDockEnabled = toBool(raw.floatingDockEnabled, true);

    return { ok: true, error: null, state: base };
  }

  function getStorage() {
    try {
      return root && root.localStorage ? root.localStorage : null;
    } catch (e) {
      return null;
    }
  }

  function load() {
    const ls = getStorage();
    if (!ls) return defaultState();
    try {
      const currentRaw = ls.getItem(STORAGE_KEY);
      if (currentRaw) {
        const parsed = JSON.parse(currentRaw);
        const res = validateAndMigrate(parsed);
        if (res.ok) return res.state;
        return defaultState();
      }
      // One-time safe migration from the single previously active legacy profile (never merge 4 profiles)
      const legacyIdRaw = ls.getItem(LEGACY_ACTIVE_MEMBER_KEY);
      const legacyId = LEGACY_MEMBER_IDS.has(legacyIdRaw) ? legacyIdRaw : "minh";
      const legacyRaw = ls.getItem(LEGACY_KEY_PREFIX + legacyId);
      if (legacyRaw) {
        const parsedLegacy = JSON.parse(legacyRaw);
        const resLegacy = validateAndMigrate(parsedLegacy);
        if (resLegacy.ok) {
          resLegacy.state.schemaVersion = 52;
          try {
            ls.setItem(STORAGE_KEY, JSON.stringify(resLegacy.state));
          } catch (e) {}
          return resLegacy.state;
        }
      }
      return defaultState();
    } catch (e) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    const ls = getStorage();
    if (!ls) return { ok: true };
    try {
      state.schemaVersion = 52;
      ls.setItem(STORAGE_KEY, JSON.stringify(state));
      return { ok: true, error: null };
    } catch (e) {
      return { ok: false, error: "Không thể lưu vào bộ nhớ trình duyệt (localStorage đầy hoặc bị khóa)." };
    }
  }

  function isCardMastered(id, nowMs) {
    const fc = state.fsrsCards[id];
    if (fc && fc.reps > 0) {
      if (fc.state === "review" && (fc.lastGrade === 3 || fc.lastGrade === 4)) {
        const r = FSRS ? FSRS.currentRetrievability(fc, nowMs) : 1;
        return r === null ? true : r >= 0.75;
      }
      return false;
    }
    return state.recallRatings[id] === "noi_duoc";
  }

  function isCardWeak(id) {
    const fc = state.fsrsCards[id];
    if (fc && fc.reps > 0) {
      return fc.lastGrade === 1 || fc.lastGrade === 2 || fc.state === "learning" || fc.state === "relearning";
    }
    const leg = state.recallRatings[id];
    return leg === "chua_nho" || leg === "con_vap";
  }

  return {
    get() { return state; },
    toggleLessonComplete(chId, forceVal) {
      if (!VALID_CHAPTERS.has(chId) || chId === "home") return { ok: false };
      const next = forceVal === undefined ? !state.completedLessons[chId] : Boolean(forceVal);
      state.completedLessons[chId] = next;
      return save();
    },
    isLessonComplete(chId) {
      return Boolean(state.completedLessons && state.completedLessons[chId]);
    },
    getCoreLessons() {
      return CORE_LESSONS.slice();
    },
    validateAndMigrate,
    setChapter(ch) {
      state.lastChapter = VALID_CHAPTERS.has(ch) ? ch : "home";
      if (CORE_LESSON_SET.has(state.lastChapter)) {
        state.lastLesson = state.lastChapter;
      }
      state.visited[state.lastChapter] = true;
      return save();
    },
    toggleRetell(idx, val) {
      state.retellDone[String(idx)] = !!val;
      return save();
    },
    rateRecall(id, rating) {
      if (!VALID_LEGACY_RATINGS.has(rating)) return { ok: false, error: "Invalid rating" };
      state.recallRatings[id] = rating;
      return save();
    },
    gradeFsrsCard(id, grade, nowMs) {
      const t = Number.isFinite(nowMs) ? nowMs : Date.now();
      const prev = state.fsrsCards[id] || (FSRS ? FSRS.newCard(t) : null);
      const res = FSRS.reviewCard(prev, grade, t);
      state.fsrsCards[id] = res.card;
      state.fsrsLog.push({ id, ...res.log });
      if (state.fsrsLog.length > 500) state.fsrsLog = state.fsrsLog.slice(-500);
      // Mirror onto legacy map for consistent summary metrics
      state.recallRatings[id] = grade === 1 ? "chua_nho" : (grade === 2 ? "con_vap" : "noi_duoc");
      const saved = save();
      return { ...res, saved };
    },
    getFsrsCard(id, nowMs) {
      return state.fsrsCards[id] || (FSRS ? FSRS.newCard(nowMs) : null);
    },
    buildSprintQueue(allCards, nowMs, limit) {
      const t = Number.isFinite(nowMs) ? nowMs : Date.now();
      const cap = limit || 10;
      const dueReview = [];
      const legacyWeak = [];
      const newUnseen = [];
      const upcoming = [];

      allCards.forEach((c) => {
        const fc = state.fsrsCards[c.id];
        if (fc && fc.reps > 0) {
          if (fc.due <= t) dueReview.push({ id: c.id, due: fc.due, weak: fc.lastGrade <= 2 });
          else upcoming.push({ id: c.id, due: fc.due });
        } else if (state.recallRatings[c.id] === "chua_nho" || state.recallRatings[c.id] === "con_vap") {
          legacyWeak.push(c.id);
        } else if (!state.recallRatings[c.id]) {
          newUnseen.push(c.id);
        } else {
          // Legacy noi_duoc without FSRS record yet: schedule behind unseen
          upcoming.push({ id: c.id, due: t + 86400000 });
        }
      });

      dueReview.sort((a, b) => (a.weak === b.weak ? a.due - b.due : a.weak ? -1 : 1));
      upcoming.sort((a, b) => a.due - b.due);

      const ordered = [
        ...dueReview.map((x) => x.id),
        ...legacyWeak,
        ...newUnseen,
      ];
      const queue = ordered.slice(0, cap);
      // If user already cleared everything due/new today, offer early-practice queue cleanly labeled
      const isEarlyPractice = queue.length === 0 && upcoming.length > 0;
      const finalQueue = isEarlyPractice ? upcoming.slice(0, cap).map((x) => x.id) : queue;
      return {
        queue: finalQueue,
        dueCount: dueReview.length + legacyWeak.length,
        newCount: newUnseen.length,
        upcomingCount: upcoming.length,
        nextDueAt: upcoming.length ? upcoming[0].due : null,
        isEarlyPractice,
      };
    },
    toggleChecklist(id, val) {
      state.checklist[id] = !!val;
      return save();
    },
    setStageMode(mode) {
      state.stageMode = ["script", "keywords", "exam"].includes(mode) ? mode : "script";
      return save();
    },
    setSlideIndex(idx) {
      state.slideIndex = Math.max(0, Number(idx) || 0);
      return save();
    },
    setExamAnswer(id, optIdx) {
      state.examAnswers[id] = optIdx;
      return save();
    },
    submitExam(score) {
      state.examSubmitted = true;
      if (score > (state.examBestScore || 0)) state.examBestScore = score;
      if (score >= 13) state.completedLessons.ch10 = true;
      return save();
    },
    resetExam() {
      state.examAnswers = {};
      state.examSubmitted = false;
      return save();
    },
    setLensMode(m) {
      state.lensMode = m === "council" ? "council" : "beginner";
      return save();
    },
    setFontScale(sc) {
      state.fontScale = [100, 110, 118].includes(sc) ? sc : 100;
      return save();
    },
    markMicroCheck(chId, ok) {
      state.microChecksDone[chId] = !!ok;
      if (ok && VALID_CHAPTERS.has(chId) && chId !== "home") {
        state.completedLessons[chId] = true;
      }
      return save();
    },
    markDefensePracticed(qaId, val) {
      state.defensePracticed[String(qaId)] = val === undefined ? true : Boolean(val);
      return save();
    },
    setCs10Notes(txt) {
      state.cs10Notes = String(txt || "").slice(0, 8000);
      return save();
    },
    setInlineGlossEnabled(val) {
      state.inlineGlossEnabled = Boolean(val);
      return save();
    },
    setStickyTabsEnabled(val) {
      state.stickyTabsEnabled = Boolean(val);
      return save();
    },
    setFloatingDockEnabled(val) {
      state.floatingDockEnabled = Boolean(val);
      return save();
    },
    getStats(totalRecall, totalChecklist, allRecallIds, nowMs) {
      const t = Number.isFinite(nowMs) ? nowMs : Date.now();
      const ids = Array.isArray(allRecallIds)
        ? allRecallIds
        : Array.from({ length: totalRecall }, (_, i) => `R${String(i + 1).padStart(2, "0")}`);
      let recallOk = 0;
      let recallWeak = 0;
      let recallDue = 0;
      ids.forEach((id) => {
        if (isCardMastered(id, t)) recallOk++;
        if (isCardWeak(id)) recallWeak++;
        const fc = state.fsrsCards[id];
        if (fc && fc.reps > 0 && fc.due <= t) recallDue++;
        else if (!fc && (state.recallRatings[id] === "chua_nho" || state.recallRatings[id] === "con_vap")) recallDue++;
      });
      const checkOk = Object.values(state.checklist).filter(Boolean).length;
      const lessonsDone = CORE_LESSONS.filter((id) => Boolean(state.completedLessons[id])).length;
      const defenseCount = Object.values(state.defensePracticed || {}).filter(Boolean).length;
      const pct = Math.round((lessonsDone / CORE_LESSONS.length) * 100);
      return {
        recallOk,
        recallWeak,
        recallDue,
        checkOk,
        chaptersDone: lessonsDone,
        lessonsDone,
        lessonsTotal: CORE_LESSONS.length,
        defenseCount,
        pct,
        examBest: state.examBestScore || 0,
      };
    },
    exportJson() {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "tien-do-khoa-hoc-nckh-2027.json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    },
    importJson(file, cb) {
      if (!file) { if (cb) cb({ ok: false, error: "Chưa chọn tệp." }); return; }
      const reader = new FileReader();
      reader.onerror = function () {
        if (cb) cb({ ok: false, error: "Lỗi đọc tệp từ ổ đĩa." });
      };
      reader.onload = function () {
        let parsed;
        try {
          parsed = JSON.parse(String(reader.result || ""));
        } catch (e) {
          if (cb) cb({ ok: false, error: "Tệp không phải JSON hợp lệ." });
          return;
        }
        const check = validateAndMigrate(parsed);
        if (!check.ok) {
          if (cb) cb({ ok: false, error: check.error });
          return;
        }
        const prev = state;
        state = check.state;
        const saved = save();
        if (!saved.ok) {
          state = prev;
          if (cb) cb({ ok: false, error: saved.error });
          return;
        }
        if (cb) cb({ ok: true, error: null });
      };
      reader.readAsText(file);
    },
    resetAll() {
      state = defaultState();
      return save();
    },
  };
});
