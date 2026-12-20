/* Khóa học NCKH 2027 · v6.5 — Rút gọn nhãn Thuật ngữ (CS8b 19/12 Synced) */
(function () {
  "use strict";

  const B = window.NCKH_BUNDLE;
  const C = window.NCKH_CURRICULUM;
  const S = window.NCKHStore;
  const D = window.NCKHDiagrams;
  const L = window.NCKHLabs;
  const F = window.NCKHFSRS;
  const esc = D.esc;
  const fmtNum = L.fmtNum;

  const ALL_QA = [
    ...B.qa.map((x) => ({
      ...x,
      level: (x.level === "Bẫy chết người" ? "Điểm dễ nhầm" : x.level) || (x.id <= 4 || x.id === 19 || x.id === 20 ? "Cơ bản" : (x.id === 15 || x.id === 16 || x.id === 17 ? "Điểm dễ nhầm" : "Chuyên sâu")),
    })),
    ...C.qa_extra,
  ];
  const ALL_RECALL = [...B.recall, ...C.recall_extra];
  const ALL_RECALL_IDS = ALL_RECALL.map((c) => c.id);

  const TRACKS = [
    {
      label: "BẮT ĐẦU",
      items: [
        { id: "home", num: "⌂", label: "Trang chủ · Lộ trình 5 chặng" },
      ],
    },
    {
      label: "LỘ TRÌNH HỌC (TỪ 0 → BẢO VỆ)",
      items: [
        { id: "ch1", num: "01", label: "Bài 1 · Nhóm mình nghiên cứu gì?" },
        { id: "ch2", num: "02", label: "Bài 2 · Bảng hỏi & 28 câu hỏi" },
        { id: "ch4", num: "03", label: "Bài 3 · Mô hình & 4 giả thuyết" },
        { id: "ch3", num: "04", label: "Bài 4 · Chọn mẫu 8 ngành" },
        { id: "ch6", num: "05", label: "Bài 5 · Hiểu SPSS từng bước" },
        { id: "ch11", num: "06", label: "Bài 6 · Lộ trình 12 tháng" },
        { id: "ch12", num: "07", label: "Bài 7 · Dự toán 15tr & Lịch 22/12" },
      ],
    },
    {
      label: "LUYỆN TẬP & DIỄN TẬP",
      items: [
        { id: "ch8", num: "08", label: "Bài 8 · Tập nói 8 phút (14 Slide)" },
        { id: "ch9", num: "09", label: "Bài 9 · Luyện hỏi đáp (35 câu)" },
        { id: "ch10", num: "10", label: "Bài 10 · Thẻ nhớ & Thi thử 15 câu" },
      ],
    },
    {
      label: "THƯ VIỆN TRA CỨU",
      items: [
        { id: "ch5", num: "T1", label: "Toàn văn thuyết minh 26 trang" },
        { id: "ch7", num: "T2", label: `34 Nguồn & Từ điển ${C.glossary.length} từ` },
      ],
    },
  ];
  const CHAPTERS = TRACKS.flatMap((t) => t.items);
  const CORE_ORDER = ["ch1", "ch2", "ch4", "ch3", "ch6", "ch11", "ch12", "ch8", "ch9", "ch10"];
  const LESSON_META = {
    ch1: { num: "01", stage: "Chặng 1", kicker: "Chặng 1 · Đề tài và cách nghiên cứu", mins: "", goal: "Sau bài này, bạn có thể trình bày đề tài trong 45 giây: nghiên cứu gì, khảo sát ai, phân tích thế nào và bàn giao gì." },
    ch2: { num: "02", stage: "Chặng 2", kicker: "Chặng 2 · Bảng hỏi & 28 câu hỏi đo lường", mins: "10 phút", goal: "Hiểu vì sao cần 28 câu hỏi (16 GenAI-LLs + 12 CAAS-SF) và cách tránh hỏi lan man hay sai đối tượng." },
    ch4: { num: "03", stage: "Chặng 2", kicker: "Chặng 2 · Mô hình & 4 giả thuyết H1–H4", mins: "10 phút", goal: "Nhìn sơ đồ mô hình và giải thích được 4 giả thuyết H1–H4 cùng biến kiểm soát GPA hệ 4." },
    ch3: { num: "04", stage: "Chặng 3", kicker: "Chặng 3 · Chọn mẫu phân tầng 8 ngành", mins: "12 phút", goal: "Phân biệt khung mẫu 1.639 SV, mẫu thử n = 30 và chỉ tiêu ≥ 160 phiếu hợp lệ theo phân tầng Hamilton." },
    ch6: { num: "05", stage: "Chặng 3", kicker: "Chặng 3 · Hiểu SPSS từng bước (mô phỏng)", mins: "15 phút", goal: "Đọc hiểu đúng thứ tự 3 bước SPSS: Cronbach's Alpha → EFA (PAF + Promax) → Hồi quy OLS 2 khối." },
    ch11: { num: "06", stage: "Chặng 4", kicker: "Chặng 4 · Lộ trình 12 tháng sau xét duyệt", mins: "10 phút", goal: "Nắm rõ 12 tháng nhóm mình làm gì theo từng quý và cách chuẩn bị chạy SPSS thật sau khi ký hợp đồng." },
    ch12: { num: "07", stage: "Chặng 4", kicker: "Chặng 4 · Dự toán 15 triệu & Lịch họp 22/12", mins: "8 phút", goal: "Nắm chắc lịch họp 09:00 sáng 22/12/2026, cách giải trình tên đề tài lệch QĐ 2835 và dự toán 15.000.000 đ (Mẫu 3b)." },
    ch8: { num: "08", stage: "Chặng 5", kicker: "Chặng 5 · Diễn tập 14 slide trong 7:40 (+ 0:20 đệm)", mins: "15 phút", goal: "Trình bày mượt đủ 14 slide theo đúng mốc 7 phút 40 giây (+ 20 giây đệm)." },
    ch9: { num: "09", stage: "Chặng 5", kicker: "Chặng 5 · Luyện phản biện 35 câu hỏi", mins: "20 phút", goal: "Phản xạ 30 giây theo công thức: Trả lời thẳng → Dẫn căn cứ → Nêu giới hạn trung thực cho cả 7 Thầy Cô." },
    ch10: { num: "10", stage: "Chặng 5", kicker: "Chặng 5 · Ôn thẻ ghi nhớ & Thi thử 15 câu", mins: "15 phút", goal: "Kiểm tra trí nhớ dài hạn bằng 30 thẻ ghi nhớ và đạt mốc ≥ 13/15 câu ở bài thi thử." },
  };
  const STAGES = [
    { num: 1, title: "Chặng 1 · Hiểu nhóm mình đang nghiên cứu gì", goal: "Học xong bạn tự kể được đề tài trong 45 giây mà không cần đọc giấy.", lessons: ["ch1"] },
    { num: 2, title: "Chặng 2 · Hiểu bảng hỏi & mô hình H1–H4", goal: "Nhìn sơ đồ là giải thích được nhóm đo cái gì, vì sao hỏi như vậy.", lessons: ["ch2", "ch4"] },
    { num: 3, title: "Chặng 3 · Hiểu cách chọn mẫu & chạy SPSS", goal: "Phân biệt đúng mẫu thử / mẫu chính và đọc được 3 bước SPSS.", lessons: ["ch3", "ch6"] },
    { num: 4, title: "Chặng 4 · Bảo vệ tính khả thi & lịch họp", goal: "Nắm chắc tiến độ 12 tháng, dự toán 15 triệu và kịch bản sáng 22/12.", lessons: ["ch11", "ch12"] },
    { num: 5, title: "Chặng 5 · Diễn tập thực tế trước Hội đồng", goal: "Chạy đủ 14 slide trong 7:40, luyện trả lời miệng 35 câu và thi thử 15 câu.", lessons: ["ch8", "ch9", "ch10"] },
  ];

  /* ---------- Build Inline Glossary Matcher (longest-match, boundary-safe) ---------- */
  const GLOSS_LOOKUP = new Map();
  const GLOSS_KEYS = [];
  (function initGlossaryIndex() {
    const skipShort = new Set(["N", "α", "β", "3b", "Item"]);
    C.glossary.forEach((g) => {
      if (g.abbr && !skipShort.has(g.abbr) && g.abbr.length >= 2) {
        GLOSS_LOOKUP.set(g.abbr, g);
        GLOSS_KEYS.push(g.abbr);
      }
      if (g.term && g.term.length >= 5) {
        GLOSS_LOOKUP.set(g.term.toLowerCase(), g);
        GLOSS_KEYS.push(g.term);
      }
    });
    // Sort longest first so "Principal Axis Factoring" matches before "PAF" or "OLS"
    GLOSS_KEYS.sort((a, b) => b.length - a.length);
  })();

  function escapeRe(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  const GLOSS_RE = GLOSS_KEYS.length
    ? new RegExp(`(?<![\\p{L}\\p{N}_])(${GLOSS_KEYS.map(escapeRe).join("|")})(?![\\p{L}\\p{N}_])`, "gu")
    : null;

  function resolveGloss(key) {
    if (!key) return null;
    return GLOSS_LOOKUP.get(key) || GLOSS_LOOKUP.get(key.toLowerCase()) ||
      C.glossary.find((g) => g.abbr === key || g.term.toLowerCase() === key.toLowerCase()) || null;
  }

  function annotateText(raw, highlightQuery) {
    const text = String(raw || "");
    const enabled = S.get().inlineGlossEnabled === true;
    const q = (highlightQuery || "").trim();

    function applyHighlight(safeStr) {
      if (!q || q.length < 2) return safeStr;
      const re = new RegExp(`(${escapeRe(q)})`, "gi");
      return safeStr.replace(re, '<mark class="search-mark">$1</mark>');
    }

    if (!enabled || !GLOSS_RE) {
      return applyHighlight(esc(text));
    }

    // Match on plain text first, then escape segments cleanly
    let out = "";
    let last = 0;
    let m;
    GLOSS_RE.lastIndex = 0;
    let capCount = 0;
    while ((m = GLOSS_RE.exec(text)) !== null) {
      const idx = m.index;
      const matched = m[0];
      const g = resolveGloss(matched);
      if (!g) continue;
      out += applyHighlight(esc(text.slice(last, idx)));
      const key = g.abbr || g.term;
      out += `<button type="button" class="inline-term" data-gloss="${esc(key)}" aria-expanded="false">${applyHighlight(esc(matched))}</button>`;
      last = idx + matched.length;
      capCount++;
      if (capCount > 45) break; // guard huge paragraphs from excessive buttons
    }
    out += applyHighlight(esc(text.slice(last)));
    return out;
  }

  function proseText(raw, highlightQuery) {
    return annotateText(raw, highlightQuery)
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");
  }

  function sourceJumpButtonsHtml(refs) {
    if (!refs || !refs.length) return "";
    return `<div class="book-source-row no-print">${refs.map((r) => `<button type="button" class="source-jump-btn" data-open-cs8b="${esc(r.section_id)}">📖 ${esc(r.label)}</button>`).join("")}</div>`;
  }

  function bindSourceJumps(container) {
    container.querySelectorAll("[data-open-cs8b]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const secId = btn.getAttribute("data-open-cs8b");
        ch5Tab = "reader";
        ch5Search = "";
        goChapter("ch5", { preserveScroll: true });
        const target = document.getElementById(`reader_${secId}`);
        if (target) {
          target.scrollIntoView({ behavior: "instant", block: "start" });
          updateReadBar();
        } else {
          window.scrollTo({ top: 0, behavior: "instant" });
          updateReadBar();
        }
      });
    });
  }

  /* ---------- Ephemeral UI State ---------- */
  const navStack = [];
  const scrollMemo = {};
  let currentRouteId = null;
  let suppressHistoryPush = false;
  let ch1Tab = "visual";
  let ch1KpiOpen = null;
  let ch1TimeOpen = "t1";
  let ch1SpssOpen = "s1";
  let ch1StoryPick = "NA";
  let ch1TitlePick = "rel";
  let ch1TitleDiffOpen = false;
  let ch1GapPick = "g1";
  let ch1VarPick = "NA";
  let ch1SpeakSelfTest = false;
  let activeOnionId = "philosophy";
  let activeModelId = "NA";
  let customHamiltonN = 160;
  let hamiltonStep = 3;
  let ch5Tab = "reader";
  let ch5Search = "";
  let ch7Tab = "glossary";
  let ch7Search = "";
  let ch7Cat = "Tất cả";

  let alphaSliders = [0.85, 0.80, 0.78, 0.82];
  let olsBeta = 0.85;
  let olsNoise = 0.35;
  let olsCollin = 0.15;
  let olsShowBlock2 = true;
  let activeSpssStage = "s1";
  let activeEfaId = "good";
  let efaThreshold = 0.5;
  let activeDecoderId = "dec_alpha";
  let activeDecoderCell = "a_tot";
  let microPicked = {};

  let activeSeat = 1;
  let qaFilterTopic = "Tất cả";
  let qaFilterLevel = "Tất cả";
  let mockDefenseQaId = null;

  let ch10Tab = "recall";
  let sprintState = null; // { queue: [...ids], idx: 0, done: 0, reQueued: Set, isEarlyPractice }
  let recallShowHint = false;
  let recallShowAns = false;
  let examFilterWrongOnly = false;
  let budgetMode = "mau3b";

  // Timers & rAF handles
  let retellTimer = null, retellSec = 45;
  let stageTimer = null, stageElapsed = 0, stageRunning = false;
  let qaTimer = null, qaSec = 30;
  let alphaRaf = null, olsRaf = null;
  let lastTriggerEl = null;

  function stopTimers() {
    if (retellTimer) { clearInterval(retellTimer); retellTimer = null; }
    if (stageTimer) { clearInterval(stageTimer); stageTimer = null; stageRunning = false; }
    if (qaTimer) { clearInterval(qaTimer); qaTimer = null; }
  }

  function fmtMMSS(sec) {
    const s = Math.max(0, Math.round(sec));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  }

  function lvlBadge(lvl) {
    const cls = lvl === "Cơ bản" ? "lvl-basic" : (lvl === "Bẫy chết người" ? "lvl-trap" : "lvl-deep");
    const label = lvl === "Bẫy chết người" ? "Điểm dễ nhầm" : lvl;
    return `<span class="lvl-badge ${cls}">${esc(label)}</span>`;
  }

  function workedCaseHtml(wc) {
    if (!wc) return "";
    return `
      <details class="acc-item" style="margin-top:12px;">
        <summary>
          <span><strong style="color:var(--forest);">Ví dụ thực tế:</strong> ${esc(wc.title)}</span>
          <span class="mono-anchor">${esc(wc.anchor)}</span>
        </summary>
        <div class="acc-body">
          <div class="paper-block accent-amber" style="margin-top:10px;">
            <strong>Tình huống:</strong> ${annotateText(wc.prompt)}
          </div>
          <div class="plain-box">
            <strong>Cách xử lý từng bước:</strong><br/>
            ${annotateText(wc.worked_answer).replace(/\n/g, "<br/>")}
          </div>
          <div class="apply-box">
            <strong>Trả lời mẫu (30 giây):</strong> <em>"${annotateText(wc.defense_30s)}"</em>
          </div>
          <details class="academic-details">
            <summary>Xem bẫy dễ mắc ▾</summary>
            <p style="margin:0;">${annotateText(wc.likely_mistake)}</p>
          </details>
        </div>
      </details>`;
  }

  function lessonKickerHtml(chId) {
    const meta = LESSON_META[chId];
    if (!meta) return "";
    return `<div class="chapter-kicker"><span class="big-num">${esc(meta.num)}</span><span>${esc(meta.kicker)}</span></div>`;
  }

  function lessonGoalBoxHtml(chId) {
    const meta = LESSON_META[chId];
    if (!meta) return "";
    const goalLabel = chId === "ch1" ? "Bài 1" : meta.stage;
    return `
      <div class="lesson-goal-box">
        <div><strong>Mục tiêu ${esc(goalLabel)}:</strong> ${esc(meta.goal)}</div>
        ${meta.mins ? `<span class="mono-anchor">⏱ ~${esc(meta.mins)}</span>` : ""}
      </div>`;
  }

  function locationLabel(chId, snap) {
    if (!chId || chId === "home") return "Trang chủ";
    if (chId === "ch1") {
      const t = (snap && snap.ch1Tab) || ch1Tab;
      return t === "book" ? "Bài 1 · Chi tiết" : "Bài 1 · Tổng quan";
    }
    if (chId === "ch5") return "Toàn văn 26 trang";
    if (chId === "ch7") return "34 Nguồn & Từ điển";
    const meta = LESSON_META[chId];
    if (meta) {
      const item = CHAPTERS.find((c) => c.id === chId);
      const raw = item ? item.label : chId;
      return raw.split("·")[0].trim();
    }
    const found = CHAPTERS.find((c) => c.id === chId);
    return found ? found.label : chId;
  }

  function memoKeyFor(chId, snap) {
    if (chId === "ch1") return `ch1:${(snap && snap.ch1Tab) || ch1Tab}`;
    if (chId === "ch5") return `ch5:${(snap && snap.ch5Tab) || ch5Tab}`;
    return chId || "home";
  }

  function captureSnapshot() {
    const chId = currentRouteId || S.get().lastChapter || "home";
    const y = Math.round(window.scrollY || 0);
    const snap = { chId, ch1Tab, ch5Tab, ch7Tab, ch10Tab, scrollY: y, label: "" };
    snap.label = locationLabel(chId, snap);
    return snap;
  }

  function pushNavSnapshot() {
    if (!currentRouteId) return;
    const snap = captureSnapshot();
    scrollMemo[memoKeyFor(snap.chId, snap)] = snap.scrollY;
    const top = navStack[navStack.length - 1];
    if (top && top.chId === snap.chId && top.ch1Tab === snap.ch1Tab && top.ch5Tab === snap.ch5Tab && Math.abs(top.scrollY - snap.scrollY) <= 120) {
      top.scrollY = snap.scrollY;
      return;
    }
    navStack.push(snap);
    if (navStack.length > 25) navStack.shift();
  }

  function refreshUtilityAndDock() {
    const uo = document.getElementById("utilityOutlet");
    if (uo) {
      uo.innerHTML = utilityBarHtml();
      bindUtilityBar(uo);
    }
    renderReturnDock();
  }

  let lastDockSig = "";
  function renderReturnDock() {
    const dock = document.getElementById("uxReturnDock");
    if (!dock) return;
    const enabled = S.get().floatingDockEnabled !== false;
    const top = enabled && navStack.length ? navStack[navStack.length - 1] : null;
    const showTop = enabled && (window.scrollY || 0) > 380;
    const sig = !enabled ? "off" : (!top && !showTop ? "empty" : `${top ? top.label : ""}|${showTop ? 1 : 0}`);
    if (sig === lastDockSig) return;
    lastDockSig = sig;
    if (!enabled || (!top && !showTop)) {
      if (dock.contains(document.activeElement) && document.activeElement.blur) {
        document.activeElement.blur();
      }
      dock.innerHTML = "";
      dock.classList.remove("visible");
      return;
    }
    dock.innerHTML = `
      ${top ? `<button type="button" class="dock-btn dock-back" id="dockBackBtn" title="Quay lại vị trí trước (Alt+←)">← Quay lại: ${esc(top.label)}</button>` : ""}
      ${showTop ? `<button type="button" class="dock-btn dock-top" id="dockTopBtn" title="Lên đầu trang" aria-label="Lên đầu trang">↑ Đầu trang</button>` : ""}
    `;
    dock.classList.add("visible");
    const backBtn = document.getElementById("dockBackBtn");
    if (backBtn) backBtn.addEventListener("click", goBack);
    const topBtn = document.getElementById("dockTopBtn");
    if (topBtn) topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function goBack() {
    if (!navStack.length) {
      goChapter("home");
      return;
    }
    const prev = navStack.pop();
    ch1Tab = prev.ch1Tab || ch1Tab;
    ch5Tab = prev.ch5Tab || ch5Tab;
    ch7Tab = prev.ch7Tab || ch7Tab;
    ch10Tab = prev.ch10Tab || ch10Tab;
    suppressHistoryPush = true;
    goChapter(prev.chId, { preserveScroll: true, skipHistory: true });
    suppressHistoryPush = false;
    requestAnimationFrame(() => {
      window.scrollTo({ top: prev.scrollY || 0, behavior: "instant" });
      updateReadBar();
    });
  }

  function renderLessonCompleteBar(chId) {
    if (!LESSON_META[chId]) return "";
    const done = S.isLessonComplete(chId);
    const idx = CORE_ORDER.indexOf(chId);
    const prevId = idx > 0 ? CORE_ORDER[idx - 1] : null;
    const prevItem = prevId ? CHAPTERS.find((c) => c.id === prevId) : null;
    const nextId = idx >= 0 && idx < CORE_ORDER.length - 1 ? CORE_ORDER[idx + 1] : null;
    const nextItem = nextId ? CHAPTERS.find((c) => c.id === nextId) : null;
    return `
      <div class="lesson-complete-bar no-print">
        <div class="lesson-complete-nav">
          ${prevItem ? `<button type="button" class="btn" data-ch="${prevItem.id}">← Bài trước</button>` : ""}
          <button type="button" class="btn ${done ? "active-tab" : "btn-primary"}" id="toggleLessonDoneBtn">
            ${done ? "Đã hoàn thành bài này ✓" : "Đánh dấu đã hoàn thành bài này"}
          </button>
        </div>
        ${nextItem
          ? `<button type="button" class="btn" data-ch="${nextItem.id}">Tiếp: ${esc(nextItem.label)} →</button>`
          : `<button type="button" class="btn" data-ch="home">Về Trang chủ xem tiến độ →</button>`}
      </div>`;
  }

  /* ---------- Rail & Chrome ---------- */
  function renderRail() {
    const cur = S.get().lastChapter;
    const stats = S.getStats(ALL_RECALL.length, B.checklist_default.length, ALL_RECALL_IDS);
    const list = document.getElementById("chapterList");
    list.innerHTML = TRACKS.map((tr) => `
      <li class="track-head">${esc(tr.label)}</li>
      ${tr.items.map((c) => {
        const isDone = LESSON_META[c.id] && S.isLessonComplete(c.id);
        return `
          <li>
            <button type="button" class="chapter-btn ${c.id === cur ? "active" : ""}" data-ch="${c.id}" aria-current="${c.id === cur ? "page" : "false"}">
              <span class="chapter-num">${isDone ? "✓" : c.num}</span>
              <span class="chapter-label">${esc(c.label)}</span>
            </button>
          </li>`;
      }).join("")}
    `).join("");

    document.getElementById("railProgress").innerHTML = `
      <div class="rail-progress-title">
        <span>Tiến độ khóa học</span>
        <span class="tabular">${stats.lessonsDone}/${stats.lessonsTotal} bài (${stats.pct}%)</span>
      </div>
      <div class="meter" role="progressbar" aria-valuenow="${stats.pct}" aria-valuemin="0" aria-valuemax="100"><span style="width:${stats.pct}%"></span></div>
      <div class="rail-meta tabular">
        Thi thử cao nhất: <strong>${stats.examBest}/15</strong><br/>
        Câu phản biện đã nói: <strong>${stats.defenseCount}/${ALL_QA.length}</strong><br/>
        Thẻ nhớ vững: <strong>${stats.recallOk}/${ALL_RECALL.length}</strong>
      </div>
      <button type="button" class="rail-backup-btn" id="openBackupBtn">Sao lưu / Khôi phục tiến độ</button>
    `;

    list.querySelectorAll("[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        goChapter(btn.getAttribute("data-ch"));
        closeMobileNav();
      });
    });
    const backupBtn = document.getElementById("openBackupBtn");
    if (backupBtn) backupBtn.addEventListener("click", openBackupModal);
  }

  function pagerHtml(chId) {
    if (chId === "home") return "";
    const i = CORE_ORDER.indexOf(chId);
    if (i === -1) {
      return `
        <div class="chapter-pager no-print">
          <button type="button" class="btn" data-ch="home">← Về Trang chủ</button>
          <span></span>
        </div>`;
    }
    const prev = i > 0 ? CHAPTERS.find((c) => c.id === CORE_ORDER[i - 1]) : null;
    const next = i < CORE_ORDER.length - 1 ? CHAPTERS.find((c) => c.id === CORE_ORDER[i + 1]) : null;
    return `
      <div class="chapter-pager no-print">
        ${prev ? `<button type="button" class="btn" data-ch="${prev.id}">← ${esc(prev.label)}</button>` : `<button type="button" class="btn" data-ch="home">← Trang chủ</button>`}
        ${next ? `<button type="button" class="btn btn-primary" data-ch="${next.id}">Tiếp: ${esc(next.label)} →</button>` : `<button type="button" class="btn btn-primary" data-ch="home">Hoàn tất · Về Trang chủ →</button>`}
      </div>
    `;
  }

  function bindPager(container) {
    container.querySelectorAll("[data-ch]").forEach((btn) => {
      btn.addEventListener("click", () => goChapter(btn.getAttribute("data-ch")));
    });
  }

  function utilityBarHtml() {
    const st = S.get();
    const cur = st.lastChapter || "home";
    const backTarget = navStack.length ? navStack[navStack.length - 1] : null;
    return `
      <div class="utility-bar no-print">
        <div class="utility-group">
          ${backTarget ? `<button type="button" class="btn btn-sm btn-back-top" id="utilBackBtn" title="Quay lại vị trí vừa xem (Alt+←)">← Quay lại: ${esc(backTarget.label)}</button>` : ""}
          ${cur !== "home" ? `<button type="button" class="btn btn-sm" data-ch="home">⌂ Trang chủ</button>` : (!backTarget ? `<span style="font-size:0.8rem;font-weight:700;color:var(--forest);">Khóa học trọn bộ 5 chặng · 10 bài</span>` : "")}
        </div>
        <div class="utility-group">
          <button type="button" class="btn btn-sm btn-primary" id="openDossierBtn">Hồ sơ bảo vệ</button>
          <button type="button" class="btn btn-sm" id="openSettingsBtn" aria-label="Mở cài đặt hiển thị và tiện ích" title="Cài đặt hiển thị &amp; tiện ích">⚙ Cài đặt</button>
        </div>
      </div>`;
  }

  function glossStripHtml(abbrs) {
    const found = abbrs.map((ab) => C.glossary.find((g) => g.abbr === ab || g.term === ab)).filter(Boolean);
    if (!found.length) return "";
    return `<div class="gloss-strip no-print"><span style="color:var(--ink-soft);font-weight:700;">Thuật ngữ:</span>${found.map((g) => `<button type="button" class="gloss-chip" data-gloss="${esc(g.abbr || g.term)}" aria-expanded="false">${esc(g.abbr || g.term)}</button>`).join("")}</div>`;
  }

  function microCheckHtml(chId) {
    const mc = C.micro_checks && C.micro_checks[chId];
    if (!mc) return "";
    const picked = microPicked[chId];
    const answered = picked !== undefined;
    return `
      <div class="paper-block accent-amber no-print" style="margin-top:24px;" aria-live="polite">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="mono-anchor warn">Kiểm tra hiểu ngay cuối bài</span>
          ${S.get().microChecksDone?.[chId] ? `<span class="lvl-badge lvl-basic">Đã trả lời đúng ✓</span>` : ""}
        </div>
        <div style="font-weight:700;margin-bottom:10px;">${esc(mc.q)}</div>
        ${mc.opts.map((op, i) => {
          let cls = "";
          if (answered) {
            if (i === mc.ans) cls = "correct";
            else if (i === picked && i !== mc.ans) cls = "wrong";
          }
          return `<button type="button" class="exam-opt ${cls}" style="width:100%;text-align:left;" data-mc-ch="${chId}" data-mc-i="${i}">${esc(op)}</button>`;
        }).join("")}
        ${answered ? `<div style="font-size:0.88rem;margin-top:8px;color:${picked === mc.ans ? "var(--forest)" : "var(--terra)"};font-weight:600;">${esc(mc.explain)}</div>` : ""}
      </div>`;
  }

  function applyPrefs() {
    const st = S.get();
    const fsc = st.fontScale || 100;
    document.documentElement.style.fontSize = `${(16 * fsc) / 100}px`;
    document.body.classList.toggle("sticky-tabs-on", Boolean(st.stickyTabsEnabled));
    document.body.classList.toggle("dock-hidden", st.floatingDockEnabled === false);
  }

  /* Preserves nearest visible heading/card anchor across fontScale or full re-render */
  function withAnchorPreserved(fn) {
    const sel = "#chapterContent h1, #chapterContent h2, #chapterContent h3, #chapterContent .paper-block, #chapterContent .reader-section";
    const isVisible = (node) => Boolean(node && node.offsetParent !== null && node.getBoundingClientRect().height > 0);
    const prevScrollY = window.scrollY || 0;
    const candidates = Array.from(document.querySelectorAll(sel)).filter(isVisible);
    let anchor = null;
    let anchorId = "";
    let anchorIdx = -1;
    let offset = 0;
    for (let i = 0; i < candidates.length; i++) {
      const node = candidates[i];
      const top = node.getBoundingClientRect().top;
      if (top >= -20) {
        anchor = node;
        anchorId = node.id || "";
        anchorIdx = i;
        offset = top;
        break;
      }
    }
    fn();
    let target = anchor && document.body.contains(anchor) && isVisible(anchor) ? anchor : null;
    if (!target && anchorId) {
      const byId = document.getElementById(anchorId);
      if (isVisible(byId)) target = byId;
    }
    if (!target && anchorIdx >= 0) {
      const nextCandidates = Array.from(document.querySelectorAll(sel)).filter(isVisible);
      if (nextCandidates[anchorIdx]) target = nextCandidates[anchorIdx];
    }
    if (target) {
      const delta = target.getBoundingClientRect().top - offset;
      if (Math.abs(delta) > 2) window.scrollBy({ top: delta, behavior: "instant" });
    } else if (Math.abs((window.scrollY || 0) - prevScrollY) > 2) {
      window.scrollTo({ top: prevScrollY, behavior: "instant" });
    }
  }

  function refreshUtilityAndPrefs(preserveScroll) {
    const uo = document.getElementById("utilityOutlet");
    if (uo) {
      uo.innerHTML = utilityBarHtml();
      bindUtilityBar(uo);
    }
    applyPrefs();
    if (!preserveScroll) return;
  }

  function bindUtilityBar(container) {
    bindPager(container);
    const backBtn = container.querySelector("#utilBackBtn");
    if (backBtn) backBtn.addEventListener("click", goBack);
    const oc = container.querySelector("#openDossierBtn");
    if (oc) oc.addEventListener("click", openDossier);
    const os = container.querySelector("#openSettingsBtn");
    if (os) os.addEventListener("click", openSettings);
  }

  let settingsReturnFocus = null;
  let settingsReturnId = null;
  function syncSettingsDrawerDom() {
    const body = document.getElementById("settingsBody");
    if (!body) return;
    const st = S.get();
    const stickyOn = Boolean(st.stickyTabsEnabled);
    const dockOn = st.floatingDockEnabled !== false;
    const glossOn = st.inlineGlossEnabled === true;
    const fsc = st.fontScale || 100;
    const tSticky = document.getElementById("setToggleSticky");
    const tDock = document.getElementById("setToggleDock");
    const tGloss = document.getElementById("setToggleGloss");
    if (tSticky) tSticky.setAttribute("aria-checked", String(stickyOn));
    if (tDock) tDock.setAttribute("aria-checked", String(dockOn));
    if (tGloss) tGloss.setAttribute("aria-checked", String(glossOn));
    body.querySelectorAll("[data-set-font]").forEach((btn) => {
      btn.classList.toggle("active-tab", Number(btn.getAttribute("data-set-font")) === fsc);
    });
  }

  function renderSettingsDrawer() {
    const body = document.getElementById("settingsBody");
    if (!body) return;
    const st = S.get();
    const stickyOn = Boolean(st.stickyTabsEnabled);
    const dockOn = st.floatingDockEnabled !== false;
    const glossOn = st.inlineGlossEnabled === true;
    const fsc = st.fontScale || 100;
    body.innerHTML = `
      <div class="set-group">
        <div class="set-group-title">Hiển thị khi đọc</div>
        <button type="button" class="set-toggle-row" id="setToggleSticky" role="switch" aria-checked="${stickyOn}">
          <span class="set-toggle-label">
            <strong>Ghim thanh chuyển Tab Bài 1</strong>
            <span>Mặc định tắt để tránh chồng 2 thanh khi cuộn trên màn hình nhỏ.</span>
          </span>
          <span class="set-switch" aria-hidden="true"></span>
        </button>
        <button type="button" class="set-toggle-row" id="setToggleDock" role="switch" aria-checked="${dockOn}">
          <span class="set-toggle-label">
            <strong>Thanh quay lại nổi góc dưới</strong>
            <span>Hiện nút ← Quay lại &amp; ↑ Đầu trang ở góc dưới bên phải.</span>
          </span>
          <span class="set-switch" aria-hidden="true"></span>
        </button>
        <button type="button" class="set-toggle-row" id="setToggleGloss" role="switch" aria-checked="${glossOn}">
          <span class="set-toggle-label">
            <strong>Gạch chân tra nghĩa từ khó</strong>
            <span>Bấm trực tiếp vào thuật ngữ để xem giải thích ngắn tại chỗ.</span>
          </span>
          <span class="set-switch" aria-hidden="true"></span>
        </button>
      </div>
      <div class="set-group">
        <div class="set-group-title">Cỡ chữ đọc bài</div>
        <div class="set-font-row">
          ${[100, 110, 118].map((sz) => `<button type="button" class="btn btn-sm ${fsc === sz ? "active-tab" : ""}" data-set-font="${sz}">${sz}%</button>`).join("")}
        </div>
      </div>
      <div class="set-group">
        <div class="set-group-title">Tiện ích nhanh</div>
        <div class="set-action-list">
          <button type="button" class="btn btn-sm" id="setOpenDossier">📂 Mở hồ sơ bảo vệ &amp; tra cứu</button>
          <button type="button" class="btn btn-sm" id="setOpenSearch">🔍 Tìm nhanh toàn khóa (Ctrl+K)</button>
          <button type="button" class="btn btn-sm" id="setOpenBackup">💾 Sao lưu / Khôi phục tiến độ (.json)</button>
        </div>
      </div>`;

    document.getElementById("setToggleSticky").addEventListener("click", () => {
      S.setStickyTabsEnabled(!Boolean(S.get().stickyTabsEnabled));
      applyPrefs();
      syncSettingsDrawerDom();
    });
    document.getElementById("setToggleDock").addEventListener("click", () => {
      S.setFloatingDockEnabled(S.get().floatingDockEnabled === false);
      applyPrefs();
      renderReturnDock();
      syncSettingsDrawerDom();
    });
    document.getElementById("setToggleGloss").addEventListener("click", () => {
      withAnchorPreserved(() => {
        S.setInlineGlossEnabled(!(S.get().inlineGlossEnabled === true));
        applyPrefs();
        goChapter(S.get().lastChapter || "home", { preserveScroll: true, skipHistory: true });
      });
      syncSettingsDrawerDom();
    });
    body.querySelectorAll("[data-set-font]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sc = Number(btn.getAttribute("data-set-font"));
        withAnchorPreserved(() => {
          S.setFontScale(sc);
          applyPrefs();
        });
        syncSettingsDrawerDom();
      });
    });
    document.getElementById("setOpenDossier").addEventListener("click", () => { closeSettings(); openDossier(); });
    document.getElementById("setOpenSearch").addEventListener("click", () => { closeSettings(); openSearch(); });
    document.getElementById("setOpenBackup").addEventListener("click", () => { closeSettings(); openBackupModal(); });
  }

  function openSettings() {
    settingsReturnFocus = document.activeElement;
    settingsReturnId = settingsReturnFocus && settingsReturnFocus.id ? settingsReturnFocus.id : null;
    closeMobileNav();
    renderSettingsDrawer();
    const bd = document.getElementById("settingsBackdrop");
    const dr = document.getElementById("settingsDrawer");
    if (bd) { bd.classList.add("open"); bd.setAttribute("aria-hidden", "false"); }
    if (dr) { dr.classList.add("open"); dr.setAttribute("aria-hidden", "false"); }
    const cb = document.getElementById("closeSettingsBtn");
    if (cb) cb.focus();
  }

  function closeSettings() {
    const bd = document.getElementById("settingsBackdrop");
    const dr = document.getElementById("settingsDrawer");
    if (!dr || !dr.classList.contains("open")) return;
    dr.classList.remove("open");
    dr.setAttribute("aria-hidden", "true");
    if (bd) { bd.classList.remove("open"); bd.setAttribute("aria-hidden", "true"); }
    let target = settingsReturnFocus && document.body.contains(settingsReturnFocus)
      ? settingsReturnFocus
      : (settingsReturnId ? document.getElementById(settingsReturnId) : null);
    if (!target || target.offsetParent === null) {
      const mBtn = document.getElementById("mobileSettingsBtn");
      const dBtn = document.getElementById("openSettingsBtn");
      target = (mBtn && mBtn.offsetParent !== null) ? mBtn : (dBtn && dBtn.offsetParent !== null ? dBtn : (mBtn || dBtn));
    }
    if (target && typeof target.focus === "function") target.focus();
  }

  function bindMicroCheck(chId) {
    const mco = document.getElementById("microCheckOutlet");
    if (!mco) return;
    mco.innerHTML = microCheckHtml(chId);
    mco.querySelectorAll("[data-mc-ch]").forEach((b) => b.addEventListener("click", () => {
      const ch = b.getAttribute("data-mc-ch");
      const i = Number(b.getAttribute("data-mc-i"));
      microPicked[ch] = i;
      if (i === C.micro_checks[ch].ans) {
        S.markMicroCheck(ch, true);
        renderRail();
      }
      bindMicroCheck(ch);
      const lcb = document.getElementById("lessonCompleteOutlet");
      if (lcb) {
        lcb.innerHTML = renderLessonCompleteBar(ch);
        bindLessonComplete(ch);
      }
    }));
  }

  function bindLessonComplete(chId) {
    const lcb = document.getElementById("lessonCompleteOutlet");
    if (!lcb) return;
    bindPager(lcb);
    const btn = document.getElementById("toggleLessonDoneBtn");
    if (btn) btn.addEventListener("click", () => {
      S.toggleLessonComplete(chId);
      renderRail();
      lcb.innerHTML = renderLessonCompleteBar(chId);
      bindLessonComplete(chId);
    });
  }

  /* ---------- Floating KPI Detail Modal ---------- */
  let lastKpiTriggerEl = null;
  function closeKpiPopover(restoreFocus) {
    const bd = document.getElementById("kpiBackdrop");
    const pop = document.getElementById("kpiPopover");
    if (!pop) return;
    const wasOpen = pop.classList.contains("open") || (bd && bd.classList.contains("open"));
    if (bd) {
      bd.classList.remove("open");
      bd.setAttribute("aria-hidden", "true");
    }
    pop.classList.remove("open");
    pop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    ch1KpiOpen = null;
    document.querySelectorAll("[data-kpi-pick]").forEach((el) => {
      el.classList.remove("is-open");
      el.setAttribute("aria-expanded", "false");
    });
    if (wasOpen && restoreFocus && lastKpiTriggerEl && document.body.contains(lastKpiTriggerEl)) {
      lastKpiTriggerEl.focus();
    }
    lastKpiTriggerEl = null;
  }

  (function bindKpiBackdropGuard() {
    const bd = document.getElementById("kpiBackdrop");
    const pop = document.getElementById("kpiPopover");
    if (bd) {
      bd.addEventListener("click", (e) => {
        if (e.target === bd) closeKpiPopover(true);
      });
    }
    if (pop) {
      pop.addEventListener("click", (e) => e.stopPropagation());
    }
  })();

  /* ---------- Anchored Inline Glossary Popover ---------- */
  function closeGloss(restoreFocus) {
    const pop = document.getElementById("glossPopover");
    if (!pop || !pop.classList.contains("open")) return;
    pop.classList.remove("open");
    pop.setAttribute("aria-hidden", "true");
    document.querySelectorAll('[data-gloss][aria-expanded="true"]').forEach((el) => el.setAttribute("aria-expanded", "false"));
    if (restoreFocus && lastTriggerEl && document.body.contains(lastTriggerEl)) {
      lastTriggerEl.focus();
    }
    lastTriggerEl = null;
  }

  function showGloss(key, triggerEl) {
    const g = resolveGloss(key);
    if (!g) return;
    const pop = document.getElementById("glossPopover");
    if (lastTriggerEl && lastTriggerEl !== triggerEl) {
      lastTriggerEl.setAttribute("aria-expanded", "false");
    }
    lastTriggerEl = triggerEl || null;
    if (triggerEl) triggerEl.setAttribute("aria-expanded", "true");

    pop.innerHTML = `
      <div class="gloss-head">
        <div class="gloss-head-info">
          ${g.cat ? `<span class="mono-anchor">${esc(g.cat)}</span>` : ""}
          <strong class="gloss-title">${esc(g.term)}${g.abbr ? ` (${esc(g.abbr)})` : ""}</strong>
        </div>
        <button type="button" class="btn btn-sm" id="closeGlossBtn" aria-label="Đóng giải thích">✕</button>
      </div>
      <div class="gloss-plain">
        <div class="gloss-label">Hiểu bản chất</div>
        <p>${esc(g.plain)}</p>
      </div>
      ${g.example ? `
      <div class="gloss-example-box">
        <div class="gloss-label">Ví dụ thực tế</div>
        <p>${esc(g.example)}</p>
      </div>` : ""}
      <div class="gloss-meta-box">
        <p><strong>Chuẩn học thuật:</strong> ${esc(g.academic)}</p>
        <p><strong>Trong bài nhóm mình:</strong> ${esc(g.ours)}</p>
      </div>
      ${g.watch ? `
      <div class="gloss-watch-box">
        <div class="gloss-label">Tránh nhầm</div>
        <p>${esc(g.watch)}</p>
      </div>` : ""}
      <div class="gloss-foot">
        <button type="button" class="btn btn-sm" id="jumpGlossCh7">Mở trong Từ điển Bài T2 →</button>
      </div>
    `;
    pop.classList.add("open");
    pop.setAttribute("aria-hidden", "false");

    // Smart anchored positioning using real rendered size; viewport-safe clamped
    if (triggerEl && window.innerWidth > 680) {
      const rect = triggerEl.getBoundingClientRect();
      const popW = pop.offsetWidth || Math.min(460, window.innerWidth - 24);
      const popH = pop.offsetHeight || 320;
      let left = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.left));
      let top = rect.bottom + 8;
      if (top + popH > window.innerHeight - 12) {
        top = Math.max(12, rect.top - popH - 8);
      }
      if (top + popH > window.innerHeight - 12) {
        top = Math.max(12, window.innerHeight - popH - 12);
      }
      pop.style.left = `${Math.round(left)}px`;
      pop.style.top = `${Math.round(top)}px`;
      pop.style.right = "auto";
      pop.style.bottom = "auto";
    } else {
      pop.style.left = "";
      pop.style.top = "";
      pop.style.right = "12px";
      pop.style.bottom = "12px";
    }

    document.getElementById("closeGlossBtn").addEventListener("click", () => closeGloss(true));
    document.getElementById("jumpGlossCh7").addEventListener("click", () => {
      closeGloss(false);
      ch7Tab = "glossary";
      ch7Cat = "Tất cả";
      ch7Search = g.abbr || g.term;
      goChapter("ch7");
    });
  }

  // Event delegation on #mainStage for ALL inline glossary triggers!
  document.getElementById("mainStage").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gloss]");
    if (!btn) return;
    e.stopPropagation();
    const key = btn.getAttribute("data-gloss");
    if (btn.getAttribute("aria-expanded") === "true") closeGloss(true);
    else showGloss(key, btn);
  });

  document.addEventListener("click", (e) => {
    const pop = document.getElementById("glossPopover");
    if (pop && pop.classList.contains("open") && !pop.contains(e.target) && !e.target.closest("[data-gloss]")) {
      closeGloss(false);
    }
  });

  /* ---------- Defense Dossier & Reference (Single Source of Truth from B & C) ---------- */
  let dossierReturnFocus = null;
  let dossierSearchTerm = "";
  let dossierPrintBound = false;

  function stripAccents(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function formatInt(n) {
    return Math.round(Number(n || 0)).toLocaleString("vi-VN");
  }

  function formatVnd(n) {
    return formatInt(n) + " đ";
  }

  function fallbackCopyBox(container, text) {
    let box = container.querySelector(".dossier-copy-fallback");
    if (!box) {
      box = document.createElement("textarea");
      box.className = "dossier-copy-fallback";
      box.readOnly = true;
      box.rows = 5;
      container.appendChild(box);
    }
    box.value = text;
    box.hidden = false;
    box.focus();
    box.select();
  }

  function copyDossierText(text, btn, sectionEl) {
    const markOk = () => {
      const old = btn.textContent;
      btn.textContent = "Đã sao chép ✓";
      btn.disabled = true;
      setTimeout(() => {
        btn.textContent = old;
        btn.disabled = false;
      }, 1500);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(markOk).catch(() => {
        if (sectionEl) fallbackCopyBox(sectionEl, text);
      });
    } else if (sectionEl) {
      fallbackCopyBox(sectionEl, text);
    }
  }

  function buildDossierModel() {
    const c = B.council || {};
    const sampling = B.sampling || [];
    const totalClasses = sampling.reduce((a, m) => a + Number(m.classes_total || 0), 0);
    const totalPop = sampling.reduce((a, m) => a + Number(m.population || 0), 0);
    const totalMain = sampling.reduce((a, m) => a + Number(m.classes_main || 0), 0);
    const totalBackup = sampling.reduce((a, m) => a + Number(m.classes_backup || 0), 0);
    const totalQuota = sampling.reduce((a, m) => a + Number(m.quota || 0), 0);

    const budget = B.budget || { items: [], total: 15000000 };
    const slides = B.slides || [];
    const members = c.members || [];
    const compares = c.compare_councils || [];
    const chkItems = B.checklist_default || [];
    const chkState = (S.get && S.get().checklist) || {};

    const lastSlideEnd = slides.length ? slides[slides.length - 1].end_sec : 460;
    const speakMMSS = fmtMMSS(lastSlideEnd);
    const bufMMSS = fmtMMSS(Math.max(0, 480 - lastSlideEnd));

    const chkGroups = [];
    chkItems.forEach((it) => {
      const gName = it.group || "Chuẩn bị";
      let g = chkGroups.find((x) => x.group === gName);
      if (!g) {
        g = { group: gName, items: [] };
        chkGroups.push(g);
      }
      g.items.push(it);
    });

    const sections = [
      {
        id: "dos-1",
        num: "01",
        nav: "Trước giờ G",
        title: "01 · Trước giờ G",
        html: () => `
          <div class="dossier-banner">
            <div class="dossier-banner-main">
              <strong>09:00 · 22/12/2026 · Hội đồng 1</strong>
              <span>QĐ ${esc(c.qd_number || "2835/QĐ-ĐHTN")} (${esc(c.qd_date || "18/12/2026")}) · Hạn hoàn thành xét duyệt: ${esc(c.deadline_complete || "Trước ngày 28/12/2026")}</span>
            </div>
            <span class="mono-anchor">${esc(c.our_position || "Hội đồng 1 · STT 9")}</span>
          </div>
          <div class="dossier-kpi-grid tabular">
            <div class="dossier-kpi">
              <div class="dossier-kpi-val">${formatInt(totalPop)} SV</div>
              <div class="dossier-kpi-lbl">${totalClasses} lớp · ${sampling.length} ngành K23–K25 (trước sàng lọc)</div>
            </div>
            <div class="dossier-kpi">
              <div class="dossier-kpi-val">${totalQuota} suất</div>
              <div class="dossier-kpi-lbl">Phân tầng Hamilton · Mục tiêu ≥ ${totalQuota} phiếu hợp lệ</div>
            </div>
            <div class="dossier-kpi">
              <div class="dossier-kpi-val">${formatVnd(budget.total)}</div>
              <div class="dossier-kpi-lbl">Dự toán Mẫu 3b · 100% nguồn Trường</div>
            </div>
            <div class="dossier-kpi">
              <div class="dossier-kpi-val">${slides.length} slide</div>
              <div class="dossier-kpi-lbl">${speakMMSS} trình bày + ${bufMMSS} đệm (tối đa 8:00)</div>
            </div>
          </div>
          <h4 class="dossier-subh">Checklist chuẩn bị (đồng bộ trực tiếp với Bài 7)</h4>
          <div class="dossier-chk-groups">
            ${chkGroups.map((g) => `
              <div class="dossier-chk-group">
                <div class="dossier-chk-title">${esc(g.group)}</div>
                ${g.items.map((it) => {
                  const done = Boolean(chkState[it.id]);
                  return `<label class="dossier-chk-row ${done ? "done" : ""}">
                    <input type="checkbox" data-dos-chk="${esc(it.id)}" ${done ? "checked" : ""}/>
                    <span>${esc(it.text)}</span>
                  </label>`;
                }).join("")}
              </div>
            `).join("")}
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch12">Mở Bài 7 · Dự toán &amp; Lịch 22/12</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch8">Mở Bài 8 · Tập nói 8 phút</button>
          </div>
        `,
        plainText: [
          "01 · TRƯỚC GIỜ G",
          `09:00 · 22/12/2026 · Hội đồng 1 (QĐ ${c.qd_number || "2835/QĐ-ĐHTN"} · ${c.deadline_complete || "Trước 28/12/2026"})`,
          `KPI: ${formatInt(totalPop)} SV / ${totalClasses} lớp / ${sampling.length} ngành | ${totalQuota} suất (mục tiêu ≥ ${totalQuota} phiếu hợp lệ) | ${formatVnd(budget.total)} | ${slides.length} slide (${speakMMSS} + ${bufMMSS} đệm)`,
          ...chkGroups.flatMap((g) => [`[${g.group}]`, ...g.items.map((it) => `- ${chkState[it.id] ? "[x]" : "[ ]"} ${it.text}`)]),
        ].join("\n"),
      },
      {
        id: "dos-2",
        num: "02",
        nav: "Đề tài & mẫu",
        title: "02 · Đề tài, thang đo & mẫu",
        html: () => `
          <div class="dossier-flow" aria-label="Sơ đồ mô hình nghiên cứu">
            <div class="dossier-flow-box">
              <strong>GenAI-LLs (16 mục)</strong>
              <span>NA · PLS · AL · CT (4 biến độc lập, mỗi biến 4 mục)</span>
            </div>
            <div class="dossier-flow-arrow" aria-hidden="true">→</div>
            <div class="dossier-flow-box accent">
              <strong>CAAS-SF (12 mục)</strong>
              <span>CA · Khả năng thích ứng nghề nghiệp</span>
            </div>
          </div>
          <p class="dossier-note"><strong>Giới hạn diễn giải:</strong> Khảo sát cắt ngang tại 1 thời điểm và tự báo cáo; mô hình kiểm tra mối liên hệ thống kê, không kết luận quan hệ nhân quả tuyệt đối.</p>
          <h4 class="dossier-subh">Bảng phân tầng Hamilton ${sampling.length} ngành (tách biệt với mục tiêu ≥ ${totalQuota} phiếu hợp lệ)</h4>
          <div class="table-wrap">
            <table class="ed-table dossier-table tabular">
              <thead>
                <tr>
                  <th>Ngành</th>
                  <th class="num">Số lớp</th>
                  <th class="num">Khung SV</th>
                  <th class="num">Chính / Dự phòng</th>
                  <th class="num">Suất phân bổ</th>
                </tr>
              </thead>
              <tbody>
                ${sampling.map((m) => `
                  <tr>
                    <td data-label="Ngành"><strong>${esc(m.major)}</strong> <span class="dossier-code">${esc(m.code)}</span></td>
                    <td class="num" data-label="Số lớp">${m.classes_total}</td>
                    <td class="num" data-label="Khung SV">${formatInt(m.population)}</td>
                    <td class="num" data-label="Chính / Dự phòng">${m.classes_main} / ${m.classes_backup}</td>
                    <td class="num" data-label="Suất phân bổ"><strong>${m.quota}</strong></td>
                  </tr>
                `).join("")}
                <tr class="dossier-total-row">
                  <td data-label="Tổng cộng"><strong>Tổng ${sampling.length} ngành</strong></td>
                  <td class="num" data-label="Số lớp"><strong>${totalClasses}</strong></td>
                  <td class="num" data-label="Khung SV"><strong>${formatInt(totalPop)}</strong></td>
                  <td class="num" data-label="Chính / Dự phòng"><strong>${totalMain} / ${totalBackup}</strong></td>
                  <td class="num" data-label="Suất phân bổ"><strong>${totalQuota} suất</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="dossier-callout">
            <span class="dossier-callout-tag">Thử nghiệm riêng</span>
            <p><strong>Khảo sát thử nghiệm n = 30 sinh viên</strong> (phỏng vấn nhận thức trước 01/03/2027) để rà độ rõ nghĩa câu chữ. <strong>Không gộp vào mẫu chính, không chạy EFA.</strong></p>
          </div>
          <div class="dossier-callout warn">
            <span class="dossier-callout-tag">Ranh giới bắt buộc</span>
            <p><strong>Không có câu lọc đầu phiếu.</strong> Câu 30 chỉ hỏi tần suất sử dụng trong 30 ngày gần nhất, <strong>không thay tiêu chí chọn người "đã từng dùng GenAI trong học tập"</strong>.</p>
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch2">Bài 2 · 28 câu hỏi</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch4">Bài 3 · Mô hình H1–H4</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch3">Bài 4 · Chọn mẫu 8 ngành</button>
          </div>
        `,
        plainText: [
          "02 · ĐỀ TÀI, THANG ĐO & MẪU",
          "Mô hình: NA · PLS · AL · CT (16 mục GenAI-LLs) → CA (12 mục CAAS-SF). Kiểm tra mối liên hệ thống kê, không suy diễn nhân quả.",
          `Khung chọn mẫu: ${formatInt(totalPop)} SV / ${totalClasses} lớp / ${sampling.length} ngành (${totalMain} lớp chính + ${totalBackup} lớp dự phòng). Phân bổ Hamilton: ${totalQuota} suất (mục tiêu ≥ ${totalQuota} phiếu hợp lệ).`,
          ...sampling.map((m) => `- ${m.major} (${m.code}): ${m.classes_total} lớp, ${formatInt(m.population)} SV, ${m.classes_main}/${m.classes_backup} lớp chính/dự phòng, ${m.quota} suất`),
          "Thử nghiệm n = 30: phỏng vấn nhận thức trước 01/03/2027 — không gộp vào mẫu chính, không chạy EFA.",
          "Ranh giới bắt buộc: Không có câu lọc đầu phiếu; Câu 30 chỉ hỏi tần suất 30 ngày, không thay tiêu chí đã từng dùng GenAI trong học tập.",
        ].join("\n"),
      },
      {
        id: "dos-3",
        num: "03",
        nav: "SPSS 26.0",
        title: "03 · Quy trình SPSS 26.0",
        html: () => `
          <ol class="dossier-steps">
            <li>
              <div class="dossier-step-num">1</div>
              <div class="dossier-step-body">
                <strong>Cronbach's Alpha (kiểm tra độ tin cậy)</strong>
                <p>Mốc tham chiếu <strong>α ≥ 0,70</strong> cho từng nhân tố. Rà hệ số tương quan biến – tổng để cân nhắc loại mục làm giảm độ tin cậy (nếu có căn cứ nội dung).</p>
              </div>
            </li>
            <li>
              <div class="dossier-step-num">2</div>
              <div class="dossier-step-body">
                <strong>EFA · Phép trích PAF + phép xoay Promax</strong>
                <p>Chạy <strong>tách riêng 2 thang đo</strong>: <code>GenAI-LLs (16 mục)</code> riêng và <code>CAAS-SF (12 mục)</code> riêng để giữ đúng cấu trúc lý thuyết.</p>
              </div>
            </li>
            <li>
              <div class="dossier-step-num">3</div>
              <div class="dossier-step-body">
                <strong>Hồi quy OLS 2 khối &amp; kiểm tra phần dư</strong>
                <p><strong>Khối 1 (biến kiểm soát):</strong> Giới tính · Khóa · Biến giả ngành · GPA hệ 4.<br/><strong>Khối 2 (thêm 4 biến chính):</strong> NA · PLS · AL · CT.<br/>Kiểm tra phần dư bằng biểu đồ <code>SCATTERPLOT(*ZRESID,*ZPRED)</code>.</p>
              </div>
            </li>
          </ol>
          <div class="dossier-callout warn">
            <span class="dossier-callout-tag">Lưu ý thống kê</span>
            <p><strong>Không dùng Durbin-Watson (DW) làm kiểm định chính; không báo p-value mặc định</strong> do chọn mẫu thuận tiện trong từng lớp. Khi giải trình tập trung vào hệ số <strong>B</strong>, <strong>Beta (β)</strong>, <strong>ΔR²</strong> và giới hạn diễn giải của khảo sát cắt ngang.</p>
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch6">Mở Bài 5 · Hiểu SPSS từng bước</button>
          </div>
        `,
        plainText: [
          "03 · QUY TRÌNH SPSS 26.0",
          "Bước 1: Cronbach's Alpha (α ≥ 0,70).",
          "Bước 2: EFA (PAF + Promax) chạy tách riêng 2 thang: GenAI-LLs (16 mục) và CAAS-SF (12 mục).",
          "Bước 3: Hồi quy OLS 2 khối — Khối 1 (Giới tính, Khóa, Biến giả ngành, GPA hệ 4); Khối 2 (thêm NA, PLS, AL, CT). Kiểm tra phần dư bằng SCATTERPLOT(*ZRESID,*ZPRED).",
          "Lưu ý thống kê: Không dùng DW làm kiểm định chính; không báo p-value mặc định do mẫu thuận tiện. Tập trung vào B, Beta (β), ΔR² và giới hạn diễn giải.",
        ].join("\n"),
      },
      {
        id: "dos-4",
        num: "04",
        nav: "Hội đồng 1",
        title: "04 · Hội đồng & phản biện",
        html: () => `
          <h4 class="dossier-subh">07 Thầy Cô Hội đồng 1 (QĐ ${esc(c.qd_number || "2835/QĐ-ĐHTN")} · ${esc(c.qd_date || "18/12/2026")})</h4>
          <div class="dossier-member-grid">
            ${members.map((m) => `
              <div class="dossier-member-card">
                <div class="dossier-member-top">
                  <span class="mono-anchor">Ghế ${m.seat} · ${esc(m.role)}</span>
                  <button type="button" class="btn btn-sm no-print" data-dos-seat="${m.seat}">Luyện ghế ${m.seat}</button>
                </div>
                <div class="dossier-member-name">${esc(m.name)}</div>
                <div class="dossier-member-unit">${esc(m.unit)}</div>
                <p class="dossier-member-focus"><strong>Trọng tâm luyện:</strong> ${esc(m.focus_topic)}</p>
              </div>
            `).join("")}
          </div>
          <h4 class="dossier-subh">Ma trận phân biệt 3 Hội đồng (QĐ 2835)</h4>
          <div class="table-wrap">
            <table class="ed-table dossier-table">
              <thead>
                <tr>
                  <th>Hội đồng</th>
                  <th>Chủ nhiệm / GVHD</th>
                  <th>Đề tài trên QĐ</th>
                  <th>Điểm khác biệt chính</th>
                </tr>
              </thead>
              <tbody>
                ${compares.map((row) => `
                  <tr>
                    <td data-label="Hội đồng"><strong>${esc(row.council)}</strong></td>
                    <td data-label="Chủ nhiệm / GVHD">${esc(String(row.lead || "").replace(/^sv\./i, "SV.")).replace(/\n/g, "<br/>")}</td>
                    <td data-label="Đề tài trên QĐ">${esc(row.topic_qd)}</td>
                    <td data-label="Khác biệt chính">${esc(row.difference)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="dossier-callout">
            <span class="dossier-callout-tag">Đối chiếu tên đề tài</span>
            <p><strong>Tên trên QĐ 2835:</strong> ${esc(c.name_qd || "")}</p>
            <p><strong>Tên trong CS8b:</strong> ${esc(c.name_cs8b || "")}</p>
            <ul class="dossier-list">
              ${(c.name_diffs || []).map((d) => `<li>${esc(d)}</li>`).join("")}
            </ul>
            <p style="margin-top:8px;"><strong>Câu phát biểu xin ghi nhận vào Biên bản CS10:</strong> “${esc(c.say_at_meeting || "")}”</p>
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch9">Mở Bài 9 · Luyện hỏi đáp (35 câu)</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch12">Mở Bài 7 · Lịch 22/12</button>
          </div>
        `,
        plainText: [
          "04 · HỘI ĐỒNG & PHẢN BIỆN",
          `07 Thầy Cô Hội đồng 1 (QĐ ${c.qd_number || "2835/QĐ-ĐHTN"}):`,
          ...members.map((m) => `- Ghế ${m.seat} (${m.role}): ${m.name} — ${m.unit}. Trọng tâm luyện: ${m.focus_topic}`),
          "Phân biệt 3 Hội đồng:",
          ...compares.map((r) => `- ${r.council} (${r.lead.replace(/\n/g, "; ")}): ${r.difference}`),
          `Tên QĐ: ${c.name_qd || ""}`,
          `Tên CS8b: ${c.name_cs8b || ""}`,
          `Câu xin ghi nhận vào CS10: ${c.say_at_meeting || ""}`,
        ].join("\n"),
      },
      {
        id: "dos-5",
        num: "05",
        nav: "Dự toán & nộp",
        title: "05 · Dự toán & bàn giao",
        html: () => `
          <div class="table-wrap">
            <table class="ed-table dossier-table tabular">
              <thead>
                <tr>
                  <th>Khoản</th>
                  <th>Nội dung chi</th>
                  <th class="num">Số chốt Mẫu 3b</th>
                  <th class="num">Bản nộp trước điều chỉnh</th>
                  <th>Ghi chú</th>
                </tr>
              </thead>
              <tbody>
                ${(budget.items || []).map((it) => `
                  <tr>
                    <td data-label="Khoản"><strong>${esc(it.code)}</strong></td>
                    <td data-label="Nội dung chi">${esc(it.name)}</td>
                    <td class="num" data-label="Số chốt Mẫu 3b"><strong>${formatVnd(it.mau3b)}</strong></td>
                    <td class="num" data-label="Bản nộp cũ">${it.submitted !== it.mau3b ? esc(formatVnd(it.submitted)) : "—"}</td>
                    <td data-label="Ghi chú">${esc(it.note)}</td>
                  </tr>
                `).join("")}
                <tr class="dossier-total-row">
                  <td data-label="Tổng"><strong>TỔNG</strong></td>
                  <td data-label="Nguồn">${esc(budget.source || "100% nguồn Trường ĐHTN")}</td>
                  <td class="num" data-label="Số chốt Mẫu 3b"><strong>${formatVnd(budget.total)}</strong></td>
                  <td class="num" data-label="Bản nộp cũ">${formatVnd(budget.total)}</td>
                  <td data-label="Ghi chú">K09 = 5% (750.000 đ) · K07 = 1,5% ≤ 2% (225.000 đ)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="dossier-note"><strong>Hồ sơ File 4:</strong> ${esc(budget.file4_note || "")}</p>
          <h4 class="dossier-subh">02 báo cáo &amp; đầu mối bàn giao</h4>
          <div class="dossier-deliver-grid">
            <div class="dossier-deliver-card">
              <span class="mono-anchor">Báo cáo 01</span>
              <strong>Báo cáo tổng kết</strong>
              <p>Nộp <strong>Nhà trường</strong> (không bàn giao thông tin định danh người trả lời).</p>
            </div>
            <div class="dossier-deliver-card">
              <span class="mono-anchor">Báo cáo 02</span>
              <strong>Báo cáo khuyến nghị</strong>
              <p>Bàn giao <strong>Khoa Kinh tế</strong>, gửi <strong>Phòng CTSV và Nhà trường</strong> tham khảo; <strong>Bộ môn QTKD</strong> tham khảo kết quả tổng hợp phục vụ giảng dạy.</p>
            </div>
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch12">Mở Bài 7 · Dự toán 15tr</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch5">Mở Toàn văn thuyết minh 26 trang</button>
          </div>
        `,
        plainText: [
          "05 · DỰ TOÁN & BÀN GIAO",
          ...(budget.items || []).map((it) => `- ${it.code} ${it.name}: chốt Mẫu 3b ${formatVnd(it.mau3b)}${it.submitted !== it.mau3b ? ` (bản nộp cũ: ${formatVnd(it.submitted)})` : ""}`),
          `Tổng: ${formatVnd(budget.total)} (${budget.source || "100% nguồn Trường ĐHTN"})`,
          `File 4: ${budget.file4_note || ""}`,
          "Báo cáo tổng kết → Nhà trường (không bàn giao định danh người trả lời).",
          "Báo cáo khuyến nghị → Khoa Kinh tế, gửi Phòng CTSV và Nhà trường tham khảo; Bộ môn QTKD tham khảo kết quả tổng hợp phục vụ giảng dạy.",
        ].join("\n"),
      },
      {
        id: "dos-6",
        num: "06",
        nav: "Slide & lộ trình",
        title: "06 · Diễn tập & lộ trình",
        html: () => `
          <h4 class="dossier-subh">Timeline ${slides.length} slide (${speakMMSS} trình bày + ${bufMMSS} đệm)</h4>
          <div class="dossier-slide-list">
            ${slides.map((s, idx) => `
              <button type="button" class="dossier-slide-row" data-dos-slide="${idx}">
                <span class="dossier-slide-time tabular">${esc(s.time_label)}</span>
                <span class="dossier-slide-code">${esc(s.code)}</span>
                <span class="dossier-slide-title">${esc(s.title)}</span>
              </button>
            `).join("")}
          </div>
          <div class="dossier-callout" style="margin-top:14px;">
            <span class="dossier-callout-tag">Tách bạch 2 mốc năm</span>
            <p><strong>22/12/2026:</strong> Bảo vệ đề cương trước Hội đồng 1 xét duyệt (chưa phải nghiệm thu kết quả).</p>
            <p style="margin-top:6px;"><strong>Năm 2027 (sau ký Hợp đồng CS12):</strong> T1–T2 thử nghiệm n = 30 và khóa phiếu → T3–T4 khảo sát chính thức 8 ngành → T6–T8 xử lý SPSS → T9 Hội thảo khoa học (K04) → T9–T10 hoàn thiện 2 báo cáo → T11–T12 nghiệm thu cơ sở (K08).</p>
          </div>
          <div class="dossier-jump-row no-print">
            <button type="button" class="btn btn-sm" data-dos-go="ch8">Mở Bài 8 · Tập nói 8 phút</button>
            <button type="button" class="btn btn-sm" data-dos-go="ch11">Mở Bài 6 · Lộ trình 12 tháng</button>
          </div>
        `,
        plainText: [
          "06 · DIỄN TẬP & LỘ TRÌNH",
          `Timeline ${slides.length} slide (${speakMMSS} trình bày + ${bufMMSS} đệm):`,
          ...slides.map((s) => `- ${s.time_label} · ${s.code}: ${s.title}`),
          "22/12/2026: Bảo vệ đề cương (Hội đồng 1).",
          "2027: T1–T2 thử n=30 → T3–T4 khảo sát 8 ngành → T6–T8 SPSS → T9 Hội thảo (K04) → T9–T10 viết 2 báo cáo → T11–T12 nghiệm thu cơ sở (K08).",
        ].join("\n"),
      },
    ];

    return { sections, meta: { totalPop, totalClasses, totalQuota, speakMMSS, bufMMSS } };
  }

  function renderDossierContent(mount, model, interactive) {
    if (!interactive) {
      mount.innerHTML = `
        <div class="dossier-print-head">
          <h1>Hồ sơ bảo vệ &amp; tra cứu · NCKH SV 2027</h1>
          <p>Khoa Kinh tế, Trường Đại học Tây Nguyên · CS8b chốt 19/12/2026 · Hội đồng 1 (09:00 · 22/12/2026)</p>
        </div>
        ${model.sections.map((sec) => `
          <section class="dossier-sec" id="print-${sec.id}">
            <div class="dossier-sec-head">
              <h3>${esc(sec.title)}</h3>
            </div>
            ${sec.html()}
          </section>
        `).join("")}
      `;
      return;
    }

    mount.innerHTML = `
      <div class="dossier-shell">
        <aside class="dossier-sidebar no-print" aria-label="Mục lục hồ sơ">
          <div class="dossier-search-wrap">
            <label for="dossierSearchInput" class="sr-only">Tìm trong hồ sơ</label>
            <input type="search" class="search-input" id="dossierSearchInput" placeholder="Tìm: Câu 30, K09, PAF…" value="${esc(dossierSearchTerm)}" autocomplete="off"/>
          </div>
          <nav class="dossier-toc" id="dossierToc">
            ${model.sections.map((sec, idx) => `
              <button type="button" class="dossier-toc-btn ${idx === 0 ? "active" : ""}" data-dos-jump="${sec.id}">
                <span class="dossier-toc-num">${sec.num}</span>
                <span>${esc(sec.nav)}</span>
              </button>
            `).join("")}
          </nav>
        </aside>
        <div class="dossier-main" id="dossierMain">
          <div class="dossier-mobile-bar no-print">
            <label for="dossierJumpSelect" class="sr-only">Chuyển đến mục</label>
            <select id="dossierJumpSelect" class="dossier-jump-select">
              <option value="">Đến mục…</option>
              ${model.sections.map((sec) => `<option value="${sec.id}">${esc(sec.title)}</option>`).join("")}
            </select>
            <input type="search" class="search-input" id="dossierSearchMobile" placeholder="Tìm (Câu 30, K09, PAF…)" value="${esc(dossierSearchTerm)}" autocomplete="off"/>
          </div>
          <div class="dossier-search-hits no-print" id="dossierSearchHits" hidden></div>
          ${model.sections.map((sec) => `
            <section class="dossier-sec" id="${sec.id}" tabindex="-1">
              <div class="dossier-sec-head">
                <h3>${esc(sec.title)}</h3>
                <button type="button" class="btn btn-sm no-print" data-dos-copy="${sec.id}">Sao chép mục này</button>
              </div>
              ${sec.html()}
            </section>
          `).join("")}
        </div>
      </div>
    `;

    const mainEl = mount.querySelector("#dossierMain");
    const hitsEl = mount.querySelector("#dossierSearchHits");
    const tocBtns = Array.from(mount.querySelectorAll("[data-dos-jump]"));
    const jumpSel = mount.querySelector("#dossierJumpSelect");
    const deskSearch = mount.querySelector("#dossierSearchInput");
    const mobSearch = mount.querySelector("#dossierSearchMobile");

    function setActiveToc(secId) {
      tocBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-dos-jump") === secId));
    }

    function jumpToSection(secId, highlight) {
      const target = mount.querySelector(`#${secId}`);
      if (!target) return;
      setActiveToc(secId);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (highlight) {
        target.classList.remove("flash");
        void target.offsetWidth;
        target.classList.add("flash");
        setTimeout(() => target.classList.remove("flash"), 1600);
      }
    }

    function updateSearch(raw) {
      dossierSearchTerm = raw;
      if (deskSearch && deskSearch.value !== raw) deskSearch.value = raw;
      if (mobSearch && mobSearch.value !== raw) mobSearch.value = raw;
      const q = stripAccents(raw.trim());
      if (!q) {
        hitsEl.hidden = true;
        hitsEl.innerHTML = "";
        return;
      }
      const matches = [];
      model.sections.forEach((sec) => {
        const lines = sec.plainText.split("\n");
        lines.forEach((line) => {
          if (stripAccents(line).includes(q)) {
            matches.push({ id: sec.id, title: sec.title, snippet: line });
          }
        });
      });
      hitsEl.hidden = false;
      hitsEl.innerHTML = matches.length
        ? `<div class="dossier-hits-head">Tìm thấy <strong>${matches.length}</strong> dòng khớp — bấm để nhảy tới mục</div>` +
          matches.slice(0, 14).map((m) => `
            <button type="button" class="dossier-hit-btn" data-dos-hit="${m.id}">
              <strong>${esc(m.title)}</strong>
              <span>${esc(m.snippet)}</span>
            </button>
          `).join("")
        : `<div class="dossier-hits-head">Không thấy dòng nào khớp “${esc(raw)}”.</div>`;
      hitsEl.querySelectorAll("[data-dos-hit]").forEach((btn) => {
        btn.addEventListener("click", () => jumpToSection(btn.getAttribute("data-dos-hit"), true));
      });
    }

    tocBtns.forEach((b) => b.addEventListener("click", () => jumpToSection(b.getAttribute("data-dos-jump"), false)));
    if (jumpSel) {
      jumpSel.addEventListener("change", () => {
        if (jumpSel.value) {
          jumpToSection(jumpSel.value, true);
          jumpSel.value = "";
        }
      });
    }
    if (deskSearch) deskSearch.addEventListener("input", (e) => updateSearch(e.target.value));
    if (mobSearch) mobSearch.addEventListener("input", (e) => updateSearch(e.target.value));
    if (dossierSearchTerm) updateSearch(dossierSearchTerm);

    mount.querySelectorAll("[data-dos-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-dos-copy");
        const sec = model.sections.find((s) => s.id === sid);
        const secEl = mount.querySelector(`#${sid}`);
        if (sec) copyDossierText(sec.plainText, btn, secEl);
      });
    });

    mount.querySelectorAll("[data-dos-chk]").forEach((cb) => {
      cb.addEventListener("change", () => {
        S.toggleChecklist(cb.getAttribute("data-dos-chk"), cb.checked);
        const row = cb.closest(".dossier-chk-row");
        if (row) row.classList.toggle("done", cb.checked);
        renderRail();
      });
    });

    mount.querySelectorAll("[data-dos-go]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = btn.getAttribute("data-dos-go");
        closeDossier();
        goChapter(ch);
      });
    });

    mount.querySelectorAll("[data-dos-seat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSeat = Number(btn.getAttribute("data-dos-seat")) || 1;
        closeDossier();
        goChapter("ch9");
      });
    });

    mount.querySelectorAll("[data-dos-slide]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-dos-slide")) || 0;
        S.setSlideIndex(idx);
        closeDossier();
        goChapter("ch8");
      });
    });

    if (mainEl) {
      mainEl.addEventListener("scroll", () => {
        const topEdge = mainEl.getBoundingClientRect().top + 80;
        let current = model.sections[0].id;
        model.sections.forEach((sec) => {
          const el = mount.querySelector(`#${sec.id}`);
          if (el && el.getBoundingClientRect().top <= topEdge) current = sec.id;
        });
        setActiveToc(current);
      }, { passive: true });
    }
  }

  function openDossier() {
    dossierReturnFocus = document.activeElement;
    const mount = document.getElementById("dossierMount");
    if (mount) {
      const model = buildDossierModel();
      renderDossierContent(mount, model, true);
    }
    const bd = document.getElementById("dossierBackdrop");
    if (!bd) return;
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");
    const pb = document.getElementById("printDossierBtn");
    if (pb) pb.focus();
  }

  function closeDossier() {
    const bd = document.getElementById("dossierBackdrop");
    if (!bd || !bd.classList.contains("open")) return;
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    if (dossierReturnFocus && document.body.contains(dossierReturnFocus)) {
      dossierReturnFocus.focus();
    }
  }

  function printDossier() {
    const printEl = document.getElementById("dossierPrint");
    if (!printEl) return;
    const model = buildDossierModel();
    renderDossierContent(printEl, model, false);
    document.body.classList.add("printing-dossier");
    if (!dossierPrintBound) {
      dossierPrintBound = true;
      window.addEventListener("afterprint", () => {
        document.body.classList.remove("printing-dossier");
        const p = document.getElementById("dossierPrint");
        if (p) p.innerHTML = "";
      });
    }
    window.print();
  }

  /* ---------- Chapter Router (mounts stable shell ONCE per chapter transition) ---------- */
  function goChapter(chId, opts) {
    stopTimers();
    closeGloss(false);
    closeKpiPopover(false);
    if (!CHAPTERS.some((c) => c.id === chId)) chId = "home";
    const skipHist = Boolean(opts && opts.skipHistory) || suppressHistoryPush;
    if (!skipHist && currentRouteId && (currentRouteId !== chId || (opts && opts.forcePush))) {
      pushNavSnapshot();
      try {
        window.history.pushState({ nckhNav: true, chId }, "", `#${chId}`);
      } catch (_) {}
    }
    currentRouteId = chId;
    S.setChapter(chId);
    applyPrefs();
    renderRail();

    const st = document.getElementById("mainStage");
    st.innerHTML = `
      <div class="chapter-inner ${chId === "ch8" ? "wide-stage" : ""}" id="chapterInner" ${chId === "ch8" ? 'style="max-width:96ch;"' : ""}>
        <div id="utilityOutlet">${utilityBarHtml()}</div>
        <div id="chapterContent"></div>
        <div id="microCheckOutlet"></div>
        <div id="lessonCompleteOutlet">${chId !== "home" ? renderLessonCompleteBar(chId) : ""}</div>
        <div id="pagerOutlet">${chId !== "home" && !LESSON_META[chId] ? pagerHtml(chId) : ""}</div>
      </div>`;

    bindUtilityBar(document.getElementById("utilityOutlet"));
    const contentEl = document.getElementById("chapterContent");
    const fn = {
      home: renderHome,
      ch1: renderCh1, ch2: renderCh2, ch3: renderCh3, ch4: renderCh4,
      ch5: renderCh5, ch6: renderCh6, ch7: renderCh7, ch8: renderCh8,
      ch9: renderCh9, ch10: renderCh10, ch11: renderCh11, ch12: renderCh12,
    }[chId] || renderHome;
    fn(contentEl);

    if (chId !== "home") {
      bindMicroCheck(chId);
      bindLessonComplete(chId);
      bindPager(document.getElementById("pagerOutlet"));
    }
    if (!opts || !opts.preserveScroll) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    updateReadBar();
    renderReturnDock();
  }

  /* ================= HOME: UNIFIED FULL-MASTERY COURSE ROADMAP ================= */
  function renderHome(el) {
    const stats = S.getStats(ALL_RECALL.length, B.checklist_default.length, ALL_RECALL_IDS);
    const nextLessonId = CORE_ORDER.find((id) => !S.isLessonComplete(id)) || "ch8";
    const nextLesson = CHAPTERS.find((c) => c.id === nextLessonId) || CHAPTERS[1];
    const ctaText = stats.lessonsDone === 0
      ? "Bắt đầu Bài 1 ngay →"
      : (stats.lessonsDone >= stats.lessonsTotal
        ? "Diễn tập lại từ Bài 8 →"
        : `Học tiếp: ${nextLesson.label} →`);

    el.innerHTML = `
      <div class="course-hero">
        <span class="mono-anchor">Khóa học trọn bộ · 5 chặng · 10 bài học</span>
        <h1>Khóa học NCKH 2027: Từ hiểu đề tài đến tự tin bảo vệ trước Hội đồng</h1>
        <p>Một lộ trình thống nhất để mọi thành viên trong nhóm đều <strong>nắm trọn 100% đề tài</strong> từ đầu đến cuối — hiểu rõ cách làm, đọc được SPSS, trình bày mượt 14 slide và trả lời gọn câu hỏi Hội đồng.</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-primary" data-ch="${nextLesson.id}">${esc(ctaText)}</button>
        </div>
        <div class="schedule-pill">
          <span><strong>Lịch họp CS10:</strong> 09:00 sáng Thứ 3, 22/12/2026 · VP Bộ môn TTKT – Luật</span>
          <button type="button" class="btn btn-sm" data-ch="ch12">Xem chi tiết ở Bài 7 →</button>
        </div>
      </div>

      <div class="kpi-strip tabular">
        <div class="kpi-item"><div class="kpi-val">${stats.lessonsDone}/${stats.lessonsTotal}</div><div class="kpi-lbl">Bài đã hoàn thành (${stats.pct}%)</div></div>
        <div class="kpi-item"><div class="kpi-val">${stats.examBest}/15</div><div class="kpi-lbl">Điểm thi thử cao nhất</div></div>
        <div class="kpi-item"><div class="kpi-val">${stats.recallOk}/${ALL_RECALL.length}</div><div class="kpi-lbl">Thẻ nhớ đã thuộc vững</div></div>
        <div class="kpi-item"><div class="kpi-val">${stats.defenseCount}/${ALL_QA.length}</div><div class="kpi-lbl">Câu phản biện đã tự nói</div></div>
      </div>

      <h2 class="section-h">Lộ trình học 5 chặng</h2>
      ${STAGES.map((st) => {
        const doneCount = st.lessons.filter((id) => S.isLessonComplete(id)).length;
        return `
          <div class="stage-card">
            <div class="stage-head">
              <h3>${esc(st.title)}</h3>
              <span class="mono-anchor">${doneCount}/${st.lessons.length} bài xong</span>
            </div>
            <p class="stage-goal"><strong>Học xong làm được gì:</strong> ${esc(st.goal)}</p>
            <div class="stage-lesson-list">
              ${st.lessons.map((id) => {
                const item = CHAPTERS.find((c) => c.id === id);
                const meta = LESSON_META[id];
                const isDone = S.isLessonComplete(id);
                return `
                  <button type="button" class="stage-lesson-btn ${isDone ? "done" : ""}" data-ch="${id}">
                    <span>${isDone ? "✓ " : ""}${esc(item ? item.label : id)}</span>
                    ${meta && meta.mins ? `<span class="stage-lesson-meta">~${esc(meta.mins)}</span>` : ""}
                  </button>`;
              }).join("")}
            </div>
          </div>`;
      }).join("")}

      <h2 class="section-h">Thư viện tra cứu nhanh (không bắt buộc học tuần tự)</h2>
      <div class="seg-bar">
        <button type="button" class="btn" data-ch="ch5">Toàn văn thuyết minh 26 trang</button>
        <button type="button" class="btn" data-ch="ch7">34 Nguồn &amp; Từ điển ${C.glossary.length} từ</button>
        <button type="button" class="btn" id="homeDossierBtn">Mở hồ sơ bảo vệ</button>
      </div>
    `;
    bindPager(el);
    const hdb = document.getElementById("homeDossierBtn");
    if (hdb) hdb.addEventListener("click", openDossier);
  }

  function updateReadBar() {
    const bar = document.getElementById("readProgress");
    if (bar) {
      const h = document.documentElement;
      const max = Math.max(1, h.scrollHeight - h.clientHeight);
      bar.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }
    renderReturnDock();
  }
  window.addEventListener("scroll", updateReadBar, { passive: true });

  /* ================= CH 01: BÀI 1 · NHÓM MÌNH NGHIÊN CỨU GÌ? ================= */
  function renderCh1(el) {
    const f = C.ch01_fundamentals;
    const retell = S.get().retellDone || {};
    const threeQs = (f.three_questions && f.three_questions.length) ? f.three_questions : (B.story_3min.three_questions || []);

    function onionDetailHtml(layer) {
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="mono-anchor">Lớp ${Number(layer.ring)} · ${esc(layer.name)}</span>
          <span style="font-size:0.8rem;color:var(--ink-soft);">Khung diễn giải phương pháp luận Saunders</span>
        </div>
        <div class="plain-box"><strong>Hiểu đời thường:</strong> ${proseText(layer.plain)}</div>
        <div class="apply-box"><strong>Lựa chọn của đề tài NCKH 2027:</strong> ${proseText(layer.ours)}</div>
        ${layer.rationale ? `<p class="book-prose" style="margin-top:10px;font-size:0.95rem;"><strong>Vì sao chọn hướng này:</strong> ${proseText(layer.rationale)}</p>` : ""}
        ${layer.limit ? `<div class="book-callout warn" style="margin:10px 0 6px;"><span class="book-callout-tag">Giới hạn cần nói rõ</span><div>${proseText(layer.limit)}</div></div>` : ""}
        <div style="font-size:0.86rem;color:var(--ink-muted);margin-top:8px;"><strong>Các phương án học thuật khác trong lớp này:</strong> ${proseText(layer.options)}</div>`;
    }

    const layer = f.onion_layers.find((x) => x.id === activeOnionId) || f.onion_layers[0];
    const hasBook = Number(f.schema_version) >= 2 && f.context_essay && f.title_anatomy && f.literature_overview && f.scope_and_objectives;

    if (!hasBook) {
      el.innerHTML = `
        ${lessonKickerHtml("ch1")}
        <h1 class="chapter-title">Bài 1 · Nhóm mình đang nghiên cứu điều gì?</h1>
        ${lessonGoalBoxHtml("ch1")}
        <p class="chapter-lead">${proseText(f.intro)}</p>
        <div class="svg-frame" data-book-onion-wrap>${D.onionSvg(f.onion_layers, activeOnionId, { pickAttr: "data-book-onion-pick" })}</div>
        <div class="paper-block accent-forest" data-book-onion-detail aria-live="polite">${onionDetailHtml(layer)}</div>
      `;
      return;
    }

    const vc = C.ch1_visual_core;
    const hasVisual = Boolean(vc && Array.isArray(vc.kpis) && vc.kpis.length);
    if (!hasVisual) ch1Tab = "book";

    const ce = f.context_essay;
    const ca = f.case_analysis;
    const ta = f.title_anatomy;
    const lo = f.literature_overview;
    const so = f.scope_and_objectives;
    const cInfo = B.council || {};

    function retellWidgetHtml(prefix) {
      return `
        <div class="timer-box">
          <div>
            <div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);">ĐỒNG HỒ TỰ KỂ LẠI</div>
            <div class="timer-readout" data-retell-clock>${fmtMMSS(retellSec)}</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" data-retell-start>${retellTimer ? "Đang chạy…" : "Bắt đầu 45s"}</button>
            <button type="button" class="btn" data-retell-reset>Đặt lại</button>
          </div>
        </div>
        <div class="sr-only" aria-live="polite" data-retell-status></div>
        <ul class="check-list">
          ${B.story_3min.retell_checklist.map((txt, i) => `<li><label class="${retell[i] ? "done" : ""}"><input type="checkbox" data-retell="${i}" ${retell[i] ? "checked" : ""}/><span>${esc(txt)}</span></label></li>`).join("")}
        </ul>
        <details class="acc-item" data-retell-sample="${esc(prefix)}">
          <summary><span>Xem bản nói mẫu 45 giây (chỉ mở sau khi đã tự nói)</span><span>▾</span></summary>
          <div class="acc-body"><div class="quote-box">${proseText(B.story_3min.sample_45s)}</div></div>
        </details>`;
    }

    function kpiVisualBlockHtml(kp) {
      if (!kp) return "";
      if (kp.id === "frame") {
        const rows = (B.sampling || []).slice().sort((a, b) => Number(b.population) - Number(a.population));
        const maxPop = Math.max(...rows.map((r) => Number(r.population) || 0), 1);
        const totalPop = rows.reduce((s, r) => s + (Number(r.population) || 0), 0) || 1639;
        const totalQuota = rows.reduce((s, r) => s + (Number(r.quota) || 0), 0) || 160;
        return `
          <div class="kv-wrap kv-frame" aria-label="Phân bổ quy mô 8 ngành Khoa Kinh tế">
            <div class="kv-bar-list">
              ${rows.map((r, i) => {
                const pop = Number(r.population) || 0;
                const pct = ((pop / maxPop) * 100).toFixed(2);
                const share = ((pop / totalPop) * 100).toFixed(1).replace(".", ",");
                return `
                  <button type="button" class="kv-bar-row ${i === 0 ? "is-lead" : ""}" data-kpi-link="${esc(r.major)}">
                    <span class="kv-bar-name">${esc(r.major)}</span>
                    <span class="kv-bar-lane" aria-hidden="true">
                      <span class="kv-bar-fill" style="width:${pct}%;"></span>
                    </span>
                    <span class="kv-bar-sv tabular">${pop} <small>(${share}%)</small></span>
                    <span class="kv-bar-q tabular"><strong>${Number(r.quota)}</strong> suất</span>
                  </button>`;
              }).join("")}
            </div>
            <div class="kv-caption tabular"><strong>${totalPop.toLocaleString("vi-VN")} SV</strong> · 31 lớp · 8 ngành → <strong>${totalQuota} suất Hamilton</strong></div>
          </div>`;
      }
      if (kp.id === "sample") {
        return `
          <div class="kv-wrap kv-sample" aria-label="Tách 2 nhánh lấy mẫu và chuẩn tỷ lệ EFA">
            <div class="kv-split">
              <button type="button" class="kv-src" data-kpi-link="frame">
                <span class="kv-src-kicker">Khung chọn mẫu</span>
                <span class="kv-src-num tabular">1.639 SV</span>
                <span class="kv-src-sub">31 lớp · 8 ngành · trước sàng lọc</span>
              </button>
              <svg class="kv-bezier" viewBox="0 0 64 112" preserveAspectRatio="none" aria-hidden="true">
                <path d="M 0 56 C 28 56, 32 24, 64 24" fill="none" stroke="var(--amber)" stroke-width="2"/>
                <path d="M 0 56 C 28 56, 32 88, 64 88" fill="none" stroke="var(--forest)" stroke-width="2"/>
                <circle cx="2" cy="56" r="2.8" fill="var(--ink)"/>
              </svg>
              <div class="kv-branches">
                <button type="button" class="kv-branch is-pilot" data-kpi-link="pilot">
                  <span class="kv-branch-head"><strong class="tabular">n = 30 · Thử nghiệm</strong><span class="kv-branch-time">Trước 01/03</span></span>
                  <span class="kv-branch-desc">Phỏng vấn nhận thức rà câu chữ · tách riêng mẫu chính</span>
                </button>
                <div class="kv-wall" role="note">✕ KHÔNG GỘP THÀNH 190</div>
                <button type="button" class="kv-branch is-main" data-kpi-link="main">
                  <span class="kv-branch-head"><strong class="tabular">≥ 160 · Mẫu chính thức</strong><span class="kv-branch-time">01/03 – 01/04</span></span>
                  <span class="kv-branch-desc">Phân tầng 8 ngành · Alpha → EFA → OLS 2 khối</span>
                </button>
              </div>
            </div>
            <div class="kv-dotplot" data-kpi-link="main">
              <div class="kv-dotplot-head">
                <span>Số phiếu / mục hỏi</span>
                <span class="tabular">Tính tại n = 160 · vạch đứt = mốc tham chiếu 5:1</span>
              </div>
              <svg class="kv-dot-svg" viewBox="0 0 680 56" role="img" aria-label="GenAI-LLs 10,0:1 và CAAS-SF 13,3:1 so với ngưỡng tối thiểu 5:1">
                <line x1="120" y1="28" x2="650" y2="28" stroke="var(--line)" stroke-width="1.2"/>
                <line x1="296.7" y1="6" x2="296.7" y2="48" stroke="var(--terra)" stroke-width="1.5" stroke-dasharray="4 3"/>
                <text x="296.7" y="55" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--terra)">5:1</text>
                <text x="120" y="55" text-anchor="middle" font-size="10" fill="var(--ink-muted)">0</text>
                <text x="473.3" y="55" text-anchor="middle" font-size="10" fill="var(--ink-muted)">10:1</text>
                <text x="650" y="55" text-anchor="middle" font-size="10" fill="var(--ink-muted)">15:1</text>
                <line x1="296.7" y1="18" x2="473.3" y2="18" stroke="var(--forest)" stroke-width="2" opacity="0.55"/>
                <circle cx="473.3" cy="18" r="5" fill="var(--forest)"/>
                <text x="112" y="21.5" text-anchor="end" font-size="11" font-weight="600" fill="var(--ink)">GenAI-LLs (16)</text>
                <text x="484" y="21.5" font-size="11" font-weight="700" fill="var(--forest)">10,0 : 1</text>
                <line x1="296.7" y1="38" x2="591.1" y2="38" stroke="var(--amber)" stroke-width="2" opacity="0.55"/>
                <circle cx="591.1" cy="38" r="5" fill="var(--amber)"/>
                <text x="112" y="41.5" text-anchor="end" font-size="11" font-weight="600" fill="var(--ink)">CAAS-SF (12)</text>
                <text x="602" y="41.5" font-size="11" font-weight="700" fill="var(--amber)">13,3 : 1</text>
              </svg>
            </div>
          </div>`;
      }
      if (kp.id === "scale") {
        const ticks = (n, cls) => Array.from({ length: n }, () => `<i class="kv-tick ${cls}"></i>`).join("");
        return `
          <div class="kv-wrap kv-scale" aria-label="Giải phẫu 34 câu trong bảng hỏi">
            <div class="kv-tick-labels">
              <button type="button" class="kv-tlbl is-y" style="flex:12;" data-kpi-link="ca">
                <strong>Câu 1–12 · CAAS-SF</strong>
                <span>Biến Y · 4 chữ C · đặt trước</span>
              </button>
              <button type="button" class="kv-tlbl is-x" style="flex:16;" data-kpi-link="genai">
                <strong>Câu 13–28 · GenAI-LLs</strong>
                <span>NA · PLS · AL · CT (4 câu/nhóm) · đặt sau</span>
              </button>
              <button type="button" class="kv-tlbl is-ex" style="flex:6;" data-kpi-link="extra">
                <strong>Câu 29–34</strong>
                <span>Bổ sung</span>
              </button>
            </div>
            <div class="kv-tick-strip" aria-hidden="true">
              <button type="button" class="kv-tick-group is-y" style="flex:12;" data-kpi-link="ca">${ticks(12, "is-y")}</button>
              <span class="kv-tick-gap"></span>
              <button type="button" class="kv-tick-group is-x" style="flex:16;" data-kpi-link="genai">
                <span class="kv-tick-sub">${ticks(4, "is-x")}</span>
                <span class="kv-tick-sub">${ticks(4, "is-x")}</span>
                <span class="kv-tick-sub">${ticks(4, "is-x")}</span>
                <span class="kv-tick-sub">${ticks(4, "is-x")}</span>
              </button>
              <span class="kv-tick-gap is-cut"></span>
              <button type="button" class="kv-tick-group is-ex" style="flex:6;" data-kpi-link="extra">${ticks(6, "is-ex")}</button>
            </div>
            <div class="kv-braces">
              <div class="kv-brace is-model" style="flex:28;">
                <span><strong>28 mục (Phần II)</strong> đánh giá Alpha → EFA riêng từng thang khi dữ liệu phù hợp → OLS 2 khối khi đủ điều kiện</span>
              </div>
              <div class="kv-brace is-desc" style="flex:6;">
                <span><strong>6 câu</strong> mô tả bối cảnh</span>
              </div>
            </div>
          </div>`;
      }
      if (kp.id === "budget") {
        const phases = [
          { span: 2, cls: "p1", label: "T1–T2", desc: "Chuẩn hóa & Pilot n=30" },
          { span: 2, cls: "p2", label: "T3–T4", desc: "Thu phiếu 01/03–01/04" },
          { span: 4, cls: "p3", label: "T5–T8", desc: "Làm sạch & SPSS 26.0" },
          { span: 2, cls: "p4", label: "T9–T10", desc: "Hội thảo & Báo cáo" },
          { span: 2, cls: "p5", label: "T11–T12", desc: "Nghiệm thu cơ sở" },
        ];
        const items = [
          { code: "K01", name: "Thù lao", pct: 78.93, disp: "78,9%", cls: "k01", amt: "11.840k" },
          { code: "K08", name: "Nghiệm thu", pct: 8.00, disp: "8,0%", cls: "k08", amt: "1.200k" },
          { code: "K04", name: "Hội thảo", pct: 6.57, disp: "6,6%", cls: "k04", amt: "985k" },
          { code: "K09", name: "Quản lý", pct: 5.00, disp: "5,0%", cls: "k09", amt: "750k" },
          { code: "K07", name: "VPP", pct: 1.50, disp: "1,5%", cls: "k07", amt: "225k" },
        ];
        return `
          <div class="kv-wrap kv-budget" aria-label="Tiến độ 12 tháng, cơ cấu 15 triệu và 2 đầu mối báo cáo">
            <div class="kv-tier">
              <div class="kv-tl-months" aria-hidden="true">
                ${Array.from({ length: 12 }, (_, i) => `<span>T${i + 1}</span>`).join("")}
              </div>
              <div class="kv-tl-track">
                ${phases.map((ph) => `
                  <div class="kv-tl-seg ${ph.cls}" style="grid-column: span ${ph.span};">
                    <strong>${ph.label}</strong>
                    <span>${ph.desc}</span>
                  </div>`).join("")}
              </div>
            </div>
            <div class="kv-tier">
              <div class="kv-tier-head">
                <span>Cơ cấu dự toán <strong>15.000.000 đ</strong> (Mẫu 3b)</span>
                <span>100% nguồn Trường ĐHTN</span>
              </div>
              <div class="kv-money-strip" role="group" aria-label="5 khoản chi Mẫu 3b">
                ${items.map((it) => `
                  <button type="button" class="kv-mseg ${it.cls}" style="width:${it.pct}%;" data-kpi-link="${it.code}" title="${it.code} ${it.name}: ${it.amt} (${it.disp})">
                    ${it.code === "K01" ? `<span>K01 · ${it.disp}</span>` : ""}
                  </button>`).join("")}
              </div>
              <div class="kv-money-chips tabular">
                ${items.slice(1).map((it) => `
                  <button type="button" class="kv-mchip" data-kpi-link="${it.code}">
                    <i class="dot ${it.cls}"></i>${it.code} ${it.name} <strong>${it.disp}</strong>
                  </button>`).join("")}
              </div>
            </div>
            <div class="kv-deliv">
              <div class="kv-deliv-row"><span class="kv-deliv-lbl">Báo cáo tổng kết</span><span><strong>Nhà trường</strong> (kèm hồ sơ lưu trữ, không định danh)</span></div>
              <div class="kv-deliv-row"><span class="kv-deliv-lbl">Báo cáo khuyến nghị</span><span><strong>Khoa Kinh tế</strong>, gửi Phòng CTSV tham khảo (tài liệu tham khảo cho Nhà trường)</span></div>
            </div>
          </div>`;
      }
      return "";
    }

    function kpiPopoverBodyHtml(kp, idx, total) {
      if (!kp || !kp.deep) return "";
      const dp = kp.deep;
      const cs8bMatch = String(dp.title || "").match(/\((CS8b[^)]+)\)/i);
      const cs8bTag = cs8bMatch ? cs8bMatch[1] : "";
      const samplingTbl = dp.show_sampling_table ? `
        <div class="tbl-wrap kpi-pop-tbl-wrap">
          <table class="ed-table ch1-mini-table kpi-pop-table">
            <thead><tr><th>Ngành</th><th class="num">Nₕ</th><th class="num">Lớp (C/DP)</th><th class="num">nₕ</th></tr></thead>
            <tbody>
              ${(B.sampling || []).map((r) => `
                <tr data-kpi-link="${esc(r.major)}">
                  <td><strong>${esc(r.major)}</strong></td>
                  <td class="num tabular">${Number(r.population)}</td>
                  <td class="num tabular">${Number(r.classes_main)}/${Number(r.classes_backup)}</td>
                  <td class="num tabular"><strong>${Number(r.quota)}</strong></td>
                </tr>
              `).join("")}
              <tr class="highlight-row">
                <td><strong>Tổng 8 ngành (31 lớp)</strong></td>
                <td class="num tabular">1.639</td>
                <td class="num tabular">9/7</td>
                <td class="num tabular">160</td>
              </tr>
            </tbody>
          </table>
        </div>` : "";
      const isMoneyCol = (hdr, ci) => /số tiền|kinh phí|đ\b/i.test(String(hdr || "")) || (dp.mini_table && dp.mini_table.rows.some((row) => /đ$/.test(String(row[ci] || ""))));
      const miniRowKeys = {
        sample: ["frame", "pilot", "main"],
        scale: ["ca", "genai", "extra"],
        budget: ["K01", "K08", "K04", "K09", "K07"],
      }[kp.id] || [];
      const miniTbl = (!dp.show_sampling_table && dp.mini_table) ? `
        <div class="tbl-wrap kpi-pop-tbl-wrap">
          <table class="ed-table ch1-mini-table kpi-pop-table">
            <thead><tr>${dp.mini_table.headers.map((h, ci) => `<th class="${isMoneyCol(h, ci) ? "num" : ""}">${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${dp.mini_table.rows.map((r, ri) => `<tr ${miniRowKeys[ri] ? `data-kpi-link="${esc(miniRowKeys[ri])}"` : ""}>${r.map((cell, ci) => `<td class="${isMoneyCol(dp.mini_table.headers[ci], ci) ? "num tabular" : ""}">${ci === 0 ? `<strong>${esc(cell)}</strong>` : esc(cell)}</td>`).join("")}</tr>`).join("")}
              ${dp.mini_table.total ? `<tr class="highlight-row">${dp.mini_table.total.map((cell, ci) => `<td class="${isMoneyCol(dp.mini_table.headers[ci], ci) ? "num tabular" : ""}"><strong>${esc(cell)}</strong></td>`).join("")}</tr>` : ""}
            </tbody>
          </table>
        </div>` : "";
      const prevIdx = (idx - 1 + total) % total;
      const nextIdx = (idx + 1) % total;
      const prevId = vc.kpis[prevIdx].id;
      const nextId = vc.kpis[nextIdx].id;
      return `
        <div class="kpi-pop-head">
          <div class="kpi-pop-eyebrow">Thẻ ${idx + 1}/${total}${cs8bTag ? ` · ${esc(cs8bTag)}` : ""}</div>
          <h3 class="kpi-pop-val">${esc(kp.value)}</h3>
        </div>
        <div class="kpi-pop-body">
          ${dp.summary_one_line ? `<div class="kpi-pop-summary"><strong>Chốt nhanh:</strong> ${proseText(dp.summary_one_line)}</div>` : ""}
          ${kpiVisualBlockHtml(kp)}
          <ul class="ch1-drill-list kpi-pop-list">
            ${(dp.bullets || []).map((b) => `<li>${proseText(b)}</li>`).join("")}
          </ul>
          ${samplingTbl}
          ${miniTbl}
          ${dp.say_15s ? `<div class="kpi-pop-say"><strong>Lời dẫn:</strong> <em>“${esc(dp.say_15s)}”</em></div>` : ""}
          ${dp.trap ? `<div class="book-callout warn kpi-pop-trap"><span class="book-callout-tag">Bẫy cần tránh</span><div>${proseText(dp.trap)}</div></div>` : ""}
        </div>
        <div class="kpi-pop-foot">
          <div class="kpi-pop-refs">
            ${sourceJumpButtonsHtml(dp.source_refs)}
            ${dp.book_sec ? `<button type="button" class="source-jump-btn" data-open-book-sec="${esc(dp.book_sec)}">Xem ở Tab 2 →</button>` : ""}
          </div>
          <div class="kpi-pop-nav">
            <button type="button" class="btn btn-sm" data-kpi-step="${esc(prevId)}">← Trước</button>
            <button type="button" class="btn btn-sm btn-primary" data-kpi-step="${esc(nextId)}">Sau →</button>
          </div>
        </div>`;
    }

    function openKpiPopover(pickId, triggerEl) {
      const bd = document.getElementById("kpiBackdrop");
      const pop = document.getElementById("kpiPopover");
      const idx = vc.kpis.findIndex((x) => x.id === pickId);
      const kp = idx >= 0 ? vc.kpis[idx] : null;
      if (!pop || !kp) return;
      const shortLabels = {
        frame: "1. Khung mẫu",
        sample: "2. Cỡ mẫu",
        scale: "3. Công cụ đo",
        budget: "4. Quy mô & SP",
      };
      closeGloss(false);
      ch1KpiOpen = pickId;
      lastKpiTriggerEl = triggerEl || el.querySelector(`[data-kpi-pick="${pickId}"]`) || lastKpiTriggerEl;
      el.querySelectorAll("[data-kpi-pick]").forEach((btn) => {
        const isOpen = btn.getAttribute("data-kpi-pick") === pickId;
        btn.classList.toggle("is-open", isOpen);
        btn.setAttribute("aria-expanded", String(isOpen));
      });
      pop.innerHTML = `
        <div class="kpi-pop-bar">
          <div class="kpi-pop-switcher" role="tablist" aria-label="Chuyển nhanh 4 thẻ số">
            ${vc.kpis.map((item) => `
              <button type="button" role="tab" class="kpi-pop-tab ${item.id === pickId ? "active" : ""}" data-kpi-switch="${esc(item.id)}" aria-selected="${item.id === pickId}">${esc(shortLabels[item.id] || item.label)}</button>
            `).join("")}
          </div>
          <button type="button" class="kpi-pop-close" id="closeKpiPopBtn" aria-label="Đóng (Esc)" title="Đóng (Esc)">✕</button>
        </div>
        ${kpiPopoverBodyHtml(kp, idx, vc.kpis.length)}
      `;
      if (bd) {
        bd.classList.add("open");
        bd.setAttribute("aria-hidden", "false");
      }
      pop.classList.add("open");
      pop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      const bodyEl = pop.querySelector(".kpi-pop-body");
      if (bodyEl) bodyEl.scrollTop = 0;

      const closeBtn = pop.querySelector("#closeKpiPopBtn");
      if (closeBtn) closeBtn.addEventListener("click", (e) => { e.stopPropagation(); closeKpiPopover(true); });
      pop.querySelectorAll("[data-kpi-switch], [data-kpi-step]").forEach((sw) => {
        sw.addEventListener("click", (e) => {
          e.stopPropagation();
          const nextId = sw.getAttribute("data-kpi-switch") || sw.getAttribute("data-kpi-step");
          const nextTrigger = el.querySelector(`[data-kpi-pick="${nextId}"]`);
          openKpiPopover(nextId, nextTrigger || lastKpiTriggerEl);
        });
      });
      pop.querySelectorAll("[data-open-cs8b]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          closeKpiPopover(false);
          jumpToCs8b(btn.getAttribute("data-open-cs8b"));
        });
      });
      pop.querySelectorAll("[data-open-book-sec]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          closeKpiPopover(false);
          openBookFromSource(btn.getAttribute("data-open-book-sec"), null, { fromId: "vis-kpi", fromLabel: "Mục 1 · 4 con số cốt lõi" });
        });
      });
      // Bidirectional hover/pin linking between graphic and table rows
      let pinnedKey = null;
      const syncLinkClass = (key, cls, active) => {
        pop.querySelectorAll("[data-kpi-link]").forEach((node) => {
          if (node.getAttribute("data-kpi-link") === key) {
            node.classList.toggle(cls, active);
          } else if (active && cls === "is-linked-pin") {
            node.classList.remove(cls);
          }
        });
      };
      pop.querySelectorAll("[data-kpi-link]").forEach((node) => {
        const key = node.getAttribute("data-kpi-link");
        node.addEventListener("mouseenter", () => syncLinkClass(key, "is-linked-hover", true));
        node.addEventListener("mouseleave", () => syncLinkClass(key, "is-linked-hover", false));
        node.addEventListener("focusin", () => syncLinkClass(key, "is-linked-hover", true));
        node.addEventListener("focusout", () => syncLinkClass(key, "is-linked-hover", false));
        if (node.tagName === "BUTTON" || node.tagName === "TR") {
          node.addEventListener("click", () => {
            if (pinnedKey === key) {
              syncLinkClass(key, "is-linked-pin", false);
              pinnedKey = null;
            } else {
              pinnedKey = key;
              syncLinkClass(key, "is-linked-pin", true);
              if (node.tagName !== "TR") {
                const targetRow = pop.querySelector(`tr[data-kpi-link="${CSS.escape(key)}"]`);
                if (targetRow) targetRow.scrollIntoView({ behavior: "smooth", block: "nearest" });
              }
            }
          });
        }
      });
    }

    function renderVisualPanelHtml() {
      const tc = vc.title_check;
      const st = vc.story;
      const rp = vc.reports;
      const m = vc.model;
      const validGapIds = vc.gaps.map((g) => g.id);
      const activeGapKey = validGapIds.includes(ch1GapPick) ? ch1GapPick : vc.gaps[0].id;
      const validVarIds = m.x.map((x) => x.id).concat(["CA", "CTRL"]);
      const activeVarKey = validVarIds.includes(ch1VarPick) ? ch1VarPick : m.x[0].id;
      const validTimeIds = vc.timeline.map((t) => t.id);
      const activeTimeKey = validTimeIds.includes(ch1TimeOpen) ? ch1TimeOpen : vc.timeline[0].id;
      const validSpssIds = vc.spss_steps.map((s) => s.id);
      const activeSpssKey = validSpssIds.includes(ch1SpssOpen) ? ch1SpssOpen : vc.spss_steps[0].id;
      const validOnionIds = f.onion_layers.map((o) => o.id);
      const activeOnionKey = validOnionIds.includes(activeOnionId) ? activeOnionId : f.onion_layers[0].id;
      const hypLabels = ["H1 (+)", "H2 (+)", "H3 (+)", "H4 (+)"];
      const reportRecipients = {
        r1: "Đầu mối nhận: Nhà trường",
        r2: "Đầu mối nhận: Khoa Kinh tế",
      };
      return `
        <div class="ch1-visual">
          <!-- 1. KPI Strip (Floating Master Popover Style A) -->
          <section class="ch1-vis-block" id="vis-kpi" aria-label="4 con số xương sống của đề tài">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 1 · 4 con số cốt lõi (CS8b 19/12)</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-scope">Đọc giáo trình đầy đủ →</button>
            </div>
            <div class="ch1-kpi-grid" aria-label="Chọn thẻ số để xem chi tiết">
              ${vc.kpis.map((kp) => `
                <button type="button" class="ch1-kpi-card ch1-clickable ${ch1KpiOpen === kp.id ? "is-open" : ""}" data-kpi-pick="${esc(kp.id)}" aria-expanded="${ch1KpiOpen === kp.id}" aria-haspopup="dialog">
                  <img src="${esc(kp.icon)}" alt="" class="ch1-kpi-ico" width="44" height="44" onerror="this.style.display='none'"/>
                  <div class="ch1-kpi-meta">
                    <div class="ch1-kpi-label">${esc(kp.label)}</div>
                    <div class="ch1-kpi-val">${esc(kp.value)}</div>
                    <div class="ch1-kpi-qual">${esc(kp.qualifier)}</div>
                  </div>
                </button>
              `).join("")}
            </div>
          </section>

          <!-- 2. Story · Master Hybrid Flow + Docked Detail -->
          ${(() => {
            const validStoryKeys = st.examples.map((x) => x.id).concat(["CA"]);
            const activeStoryKey = validStoryKeys.includes(ch1StoryPick) ? ch1StoryPick : st.examples[0].id;
            const fourCText = m.y.four_c.map((c4) => `${c4.en} (${c4.vi})`).join(" · ");
            return `
          <section class="ch1-vis-block story-block" id="vis-story" data-active="${esc(activeStoryKey)}">
            <header class="story-head">
              <div class="ch1-vis-head">
                <span class="mono-anchor">Mục 2 · Tình huống mở đầu &amp; 4 năng lực</span>
                <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-context">Đọc giáo trình đầy đủ →</button>
              </div>
              <h2 class="story-title">Hai sinh viên cùng mở ChatGPT mỗi ngày</h2>
              <p class="story-lead">${proseText(st.setup)}</p>
            </header>

            <div class="story-workbench">
              <div class="story-flow" data-story-flow>
                <svg class="story-connectors" data-story-svg aria-hidden="true"></svg>

                <div class="story-col-head story-col-head-1">2 cách dùng AI</div>
                <div class="story-col-head story-col-head-3">4 kỹ năng dùng AI (Biến X)</div>
                <div class="story-col-head story-col-head-5">Kết quả cần đo (Biến Y)</div>

                <div class="story-students">
                  <div class="story-sv-card sv1" data-flow-anchor="sv1">
                    <strong>SV 1</strong>
                    <span>Chép để nộp</span>
                    <small>Dùng AI thụ động</small>
                  </div>
                  <div class="story-sv-card sv2" data-flow-anchor="sv2">
                    <strong>SV 2</strong>
                    <span>Dùng AI để tự làm tốt hơn</span>
                    <small>Minh họa 4 năng lực sử dụng GenAI</small>
                  </div>
                </div>

                <div class="story-skills" role="group" aria-label="4 năng lực sử dụng GenAI">
                  ${st.examples.map((ex) => {
                    const isSel = activeStoryKey === ex.id;
                    return `
                      <button type="button"
                        class="story-node"
                        data-story-key="${esc(ex.id)}"
                        data-flow-anchor="${esc(ex.id)}"
                        aria-pressed="${isSel}">
                        <img src="${esc(ex.icon)}" alt="" class="story-node-ico" width="22" height="22" onerror="this.style.display='none'"/>
                        <span class="story-node-name">${esc(ex.name)}</span>
                        <span class="story-node-badge">${esc(ex.id)}</span>
                      </button>`;
                  }).join("")}
                </div>

                <div class="story-ca-col">
                  <button type="button"
                    class="story-ca-node"
                    data-story-key="CA"
                    data-flow-anchor="CA"
                    aria-pressed="${activeStoryKey === "CA"}">
                    <span class="story-ca-node-top">
                      <img src="${esc(m.y.icon)}" alt="" class="story-ca-node-ico" width="22" height="22" onerror="this.style.display='none'"/>
                      <span class="story-ca-node-label">Thích ứng nghề nghiệp</span>
                    </span>
                    <span class="story-ca-node-code">CA (?)</span>
                    <span class="story-ca-node-meta">12 câu · CAAS-SF</span>
                    <span class="story-ca-node-badge">Chờ ≥ 160 phiếu đo</span>
                  </button>
                </div>
              </div>

              <div class="story-dock" aria-label="Chi tiết đối chiếu theo lựa chọn trên sơ đồ">
                ${st.examples.map((ex) => {
                  const isSel = activeStoryKey === ex.id;
                  return `
                    <div class="story-dock-panel ${isSel ? "is-active" : ""}" data-story-panel="${esc(ex.id)}" aria-hidden="${!isSel}" ${isSel ? "" : "inert"}>
                      <div class="story-dock-head">
                        <span class="story-dock-kicker">Đối chiếu hành vi</span>
                        <h3 class="story-dock-title">${esc(ex.id)} · ${esc(ex.name)}</h3>
                        <span class="story-dock-sub">${esc(ex.en || "")}${ex.en ? " · " : ""}${esc(ex.items)}</span>
                      </div>
                      ${ex.plain ? `<p class="story-dock-def"><strong>${esc(ex.id)} là gì?</strong> ${proseText(ex.plain)}</p>` : ""}
                      <div class="story-dock-grid">
                        <div class="story-dock-box sv1">
                          <div class="story-dock-label">SV 1 · Chép để nộp</div>
                          <p class="story-dock-text">${proseText(ex.sv1)}</p>
                        </div>
                        <div class="story-dock-box sv2">
                          <div class="story-dock-label">SV 2 · Dùng AI để tự làm tốt hơn</div>
                          <p class="story-dock-text">${proseText(ex.sv2)}</p>
                        </div>
                      </div>
                    </div>`;
                }).join("")}
                ${(() => {
                  const isCa = activeStoryKey === "CA";
                  return `
                    <div class="story-dock-panel ${isCa ? "is-active" : ""}" data-story-panel="CA" aria-hidden="${!isCa}" ${isCa ? "" : "inert"}>
                      <div class="story-dock-head">
                        <span class="story-dock-kicker ca">Giới hạn kiểm chứng</span>
                        <h3 class="story-dock-title">CA (?) · ${esc(m.y.label)}</h3>
                        <span class="story-dock-sub">${esc(st.ca_en || "Career Adaptability")} · ${esc(m.y.items)}</span>
                      </div>
                      ${st.ca_plain ? `<p class="story-dock-def ca"><strong>CA là gì?</strong> ${proseText(st.ca_plain)}</p>` : ""}
                      <div class="story-dock-grid">
                        <div class="story-dock-box ca-scale">
                          <div class="story-dock-label">Thang đo: ${esc(m.y.items)}</div>
                          <p class="story-dock-text">4 chữ C: ${esc(fourCText)} — đo ngay khi sinh viên còn đang học.</p>
                        </div>
                        <div class="story-dock-box ca-guard">
                          <div class="story-dock-label">Trạng thái: Chờ ≥ 160 phiếu đo</div>
                          <p class="story-dock-text">${proseText(st.ca_note || st.ca_guardrail)}</p>
                        </div>
                      </div>
                    </div>`;
                })()}
              </div>
            </div>

            <footer class="story-foot no-print">
              ${sourceJumpButtonsHtml(st.source_refs)}
            </footer>
          </section>`;
          })()}

          <!-- 3. Title Anatomy · Editorial Jewel 4-Slot Anatomy + Zero-Jump Live QĐ 2835 Diff + CS10 Protocol + Council Matrix -->
          ${(() => {
            const validTitleIds = tc.segments.map((s) => s.id);
            const activeTitleKey = validTitleIds.includes(ch1TitlePick) ? ch1TitlePick : tc.segments[0].id;
            const activeTitleIdx = Math.max(0, tc.segments.findIndex((s) => s.id === activeTitleKey));
            const titleSegMeta = {
              rel: { code: "01", badge: "X → Y", role: "Chiều kiểm định" },
              x: { code: "02", badge: "BIẾN X", role: "GenAI-LLs · 16 mục" },
              y: { code: "03", badge: "BIẾN Y", role: "CAAS-SF · 12 mục" },
              scope: { code: "04", badge: "PHẠM VI", role: "08 ngành · 1.639 SV" },
            };
            const changedCount = tc.segments.filter((s) => s.changed).length;
            const keptCount = tc.segments.length - changedCount;
            const councilTags = ["HĐ 1 (QĐ 2835) · STT 9 (hướng dẫn gửi hồ sơ)", "HĐ 2 · Khác lĩnh vực", "HĐ 3 · Khác biến & ngành"];
            const spanHtml = (id, text, extraCls) => {
              const seg = tc.segments.find((s) => s.id === id) || tc.segments[0];
              const isSel = activeTitleKey === id;
              const statusCls = seg.changed ? "is-changed" : "is-kept";
              return `<label for="ch1-title-seg-${esc(id)}" class="title-span ${statusCls}${extraCls ? ` ${extraCls}` : ""}${isSel ? " is-active" : ""}" data-title-key="${esc(id)}">${esc(text)}</label>`;
            };
            return `
          <section class="ch1-vis-block title-block" id="vis-title" data-active="${esc(activeTitleKey)}" data-diff="${ch1TitleDiffOpen ? "on" : "off"}">
            <header class="title-head">
              <div class="ch1-vis-head">
                <span class="mono-anchor">Mục 3 · Cấu trúc tên đề tài &amp; QĐ 2835</span>
                <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-title">Đọc giáo trình đầy đủ →</button>
              </div>
              <div class="title-heading-row">
                <h2 class="title-heading">4 cụm tên đề tài CS8b · ${changedCount} chỉnh · ${keptCount} giữ</h2>
                <div class="title-head-pills" aria-label="Tóm tắt đối chiếu QĐ 2835">
                  <span class="title-sum-pill is-changed tabular">${changedCount} điểm đã chỉnh</span>
                  <span class="title-sum-pill is-kept tabular">${keptCount} cụm giữ nguyên</span>
                </div>
              </div>
            </header>

            <div class="title-workbench">
              <div class="title-toolbar">
                <div class="title-radio-group" role="radiogroup" aria-label="Chọn 1 trong 4 cụm cấu trúc tên đề tài">
                  ${tc.segments.map((seg) => {
                    const isSel = activeTitleKey === seg.id;
                    return `<input type="radio" class="sr-only title-radio" name="ch1-title-seg" id="ch1-title-seg-${esc(seg.id)}" value="${esc(seg.id)}" ${isSel ? "checked" : ""}/>`;
                  }).join("")}
                  <div class="title-legend">
                    ${tc.segments.map((seg) => {
                      const isSel = activeTitleKey === seg.id;
                      const sm = titleSegMeta[seg.id] || titleSegMeta.rel;
                      return `
                        <label for="ch1-title-seg-${esc(seg.id)}" class="title-chip ${seg.changed ? "is-changed" : "is-kept"}${isSel ? " is-active" : ""}" data-title-key="${esc(seg.id)}">
                          <span class="title-chip-num tabular">${sm.code}</span>
                          <span class="title-chip-label">${esc(seg.label.replace(/^\d+\.\s*/, ""))}</span>
                          <span class="title-chip-tag">${seg.changed ? "ĐỔI" : "GIỮ"}</span>
                        </label>`;
                    }).join("")}
                  </div>
                </div>
                <div class="title-mode-switch no-print" role="group" aria-label="Chế độ hiển thị tên đề tài">
                  <button type="button" class="title-mode-btn${!ch1TitleDiffOpen ? " is-active" : ""}" data-title-diff-mode="off" aria-pressed="${!ch1TitleDiffOpen}">Tên CS8b</button>
                  <button type="button" class="title-mode-btn${ch1TitleDiffOpen ? " is-active" : ""}" data-title-diff-mode="on" aria-pressed="${ch1TitleDiffOpen}">So QĐ 2835</button>
                </div>
              </div>

              <div class="title-stage-deck">
                <div class="title-stage-view${!ch1TitleDiffOpen ? " is-active" : ""}" data-title-view="off" aria-hidden="${ch1TitleDiffOpen}" ${ch1TitleDiffOpen ? "inert" : ""}>
                  <div class="title-anatomy-strip" aria-label="Bản đồ 4 cụm cấu trúc tên đề tài">
                    ${tc.segments.map((seg) => {
                      const isSel = activeTitleKey === seg.id;
                      const sm = titleSegMeta[seg.id] || titleSegMeta.rel;
                      return `
                        <label for="ch1-title-seg-${esc(seg.id)}" class="title-anatomy-card ${seg.changed ? "is-changed" : "is-kept"}${isSel ? " is-active" : ""}" data-title-key="${esc(seg.id)}">
                          <div class="title-anatomy-top">
                            <span class="title-anatomy-code tabular">${sm.code} · ${esc(sm.badge)}</span>
                            <span class="title-anatomy-status">${seg.changed ? "Đổi" : "Giữ"}</span>
                          </div>
                          <div class="title-anatomy-name">${esc(seg.label.replace(/^\d+\.\s*/, ""))}</div>
                          <div class="title-anatomy-role">${esc(sm.role)}</div>
                        </label>`;
                    }).join("")}
                  </div>
                  <div class="title-row is-cs8b">
                    <div class="title-row-head">
                      <span class="title-row-badge is-cs8b">Thuyết minh CS8b · Tên chính thức</span>
                      <span class="title-row-hint">Bấm từng cụm màu trên câu để xem lý do chỉnh</span>
                    </div>
                    <p class="title-quote">“${spanHtml("rel", "Ảnh hưởng của", "")} ${spanHtml("x", "năng lực sử dụng trí tuệ nhân tạo tạo sinh", "")} ${spanHtml("rel", "đến", "")} ${spanHtml("y", "khả năng thích ứng nghề nghiệp", "")} của ${spanHtml("scope", "sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên", "")}”</p>
                  </div>
                </div>

                <div class="title-stage-view${ch1TitleDiffOpen ? " is-active" : ""}" data-title-view="on" aria-hidden="${!ch1TitleDiffOpen}" ${!ch1TitleDiffOpen ? "inert" : ""}>
                  <div class="title-diff-grid">
                    <div class="title-diff-col is-qd">
                      <div class="title-row-head">
                        <span class="title-row-badge is-qd">QĐ 2835 (18/12/2026) · Tên ban đầu</span>
                        <span class="title-diff-count is-qd tabular">3 chỗ cần chỉnh</span>
                      </div>
                      <p class="title-quote">“${spanHtml("x", "Năng lực sử dụng trí tuệ nhân tạo tạo sinh", "is-qd-span")} ${spanHtml("rel", "và", "is-qd-span")} ${spanHtml("y", "mức độ sẵn sàng nghề nghiệp", "is-qd-span")} của ${spanHtml("scope", "sinh viên Trường Đại học Tây Nguyên", "is-qd-span")}”</p>
                    </div>
                    <div class="title-diff-col is-cs8b">
                      <div class="title-row-head">
                        <span class="title-row-badge is-cs8b">Thuyết minh CS8b · Tên hiệu chỉnh</span>
                        <span class="title-diff-count is-cs8b">Bản trình Hội đồng</span>
                      </div>
                      <p class="title-quote">“${spanHtml("rel", "Ảnh hưởng của", "")} ${spanHtml("x", "năng lực sử dụng trí tuệ nhân tạo tạo sinh", "")} ${spanHtml("rel", "đến", "")} ${spanHtml("y", "khả năng thích ứng nghề nghiệp", "")} của ${spanHtml("scope", "sinh viên Khoa Kinh tế, Trường Đại học Tây Nguyên", "")}”</p>
                    </div>
                  </div>
                </div>
              </div>

              <div class="title-dock" aria-label="Chi tiết đối chiếu theo cụm tên đề tài đang chọn">
                ${tc.segments.map((seg) => {
                  const isSel = activeTitleKey === seg.id;
                  const sm = titleSegMeta[seg.id] || titleSegMeta.rel;
                  return `
                    <div class="title-dock-panel${isSel ? " is-active" : ""}" data-title-panel="${esc(seg.id)}" aria-hidden="${!isSel}" ${isSel ? "" : "inert"}>
                      <div class="title-dock-banner">
                        <span class="title-dock-num tabular">CỤM ${sm.code}/04</span>
                        <span class="title-dock-badge ${seg.changed ? "is-changed" : "is-kept"}">${seg.changed ? "ĐÃ CHỈNH SO VỚI QĐ 2835" : "GIỮ NGUYÊN KHÁI NIỆM"}</span>
                        <h3 class="title-dock-title">${esc(seg.label)}</h3>
                        <span class="title-dock-role">${esc(sm.role)}</span>
                      </div>
                      <div class="title-dock-body">
                        <div class="title-dock-compare">
                          <div class="title-dock-box is-qd">
                            <div class="title-dock-label">Trên QĐ 2835 (18/12/2026)</div>
                            <div class="title-dock-text">${proseText(seg.qd2835)}</div>
                          </div>
                          <div class="title-dock-box is-cs8b">
                            <div class="title-dock-label">Trên Thuyết minh CS8b</div>
                            <div class="title-dock-text"><strong>${proseText(seg.cs8b)}</strong></div>
                          </div>
                        </div>
                        <div class="title-dock-why"><strong>Lý do học thuật:</strong> ${proseText(seg.why)}</div>
                      </div>
                    </div>`;
                }).join("")}
              </div>

              <div class="title-dock-foot no-print">
                <div class="title-stepper" role="group" aria-label="Chuyển nhanh cụm tên đề tài trước và tiếp theo">
                  <button type="button" class="title-step-btn" data-title-step="-1">← Cụm trước</button>
                  <span class="title-step-status tabular" data-title-step-label>Cụm ${activeTitleIdx + 1} / ${tc.segments.length}</span>
                  <button type="button" class="title-step-btn" data-title-step="1">Cụm tiếp →</button>
                </div>
                <span class="title-foot-hint">Phím ← → hoặc bấm cụm từ để đối chiếu</span>
              </div>
            </div>

            <div class="title-cs10-card">
              <div class="title-cs10-banner">
                <div class="title-cs10-title-wrap">
                  <span class="title-cs10-tag">Đề xuất trình bày &amp; Biên bản CS10</span>
                  <h3 class="title-cs10-heading">Gợi ý xin trình bày &amp; ghi nhận biên bản</h3>
                </div>
                <span class="title-cs10-guard">Không mặc định tên mới đã duyệt</span>
              </div>
              <div class="title-cs10-body">
                <div class="title-cs10-text">${proseText(tc.cs10)}</div>
                ${(tc.cs10_say_before || tc.cs10_say_after) ? `
                  <div class="title-cs10-timeline">
                    ${tc.cs10_say_before ? `
                      <div class="title-cs10-step-card is-before">
                        <div class="title-cs10-step-head">
                          <span class="title-cs10-step-num tabular">01</span>
                          <span class="title-cs10-step">Trước khi trình bày</span>
                        </div>
                        <blockquote class="title-cs10-verbatim">“${esc(tc.cs10_say_before)}”</blockquote>
                      </div>` : ""}
                    <div class="title-cs10-gate" aria-label="Mốc điều kiện ở giữa">
                      <span class="title-cs10-gate-arrow" aria-hidden="true">→</span>
                      <strong>Hội đồng kết luận</strong>
                      <span>Chưa kết luận = chưa duyệt</span>
                    </div>
                    ${tc.cs10_say_after ? `
                      <div class="title-cs10-step-card is-after">
                        <div class="title-cs10-step-head">
                          <span class="title-cs10-step-num tabular">02</span>
                          <span class="title-cs10-step">Sau khi Hội đồng kết luận</span>
                        </div>
                        <blockquote class="title-cs10-verbatim">“${esc(tc.cs10_say_after)}”</blockquote>
                      </div>` : ""}
                  </div>` : ""}
              </div>
            </div>

            <div class="title-council-card" aria-label="Phân biệt 3 đề tài AI cùng đợt xét duyệt">
              <div class="title-council-head">
                <span>Phân biệt 3 đề tài AI cùng đợt xét duyệt</span>
                <span class="title-council-sub">QĐ 2835/QĐ-ĐHTN · cùng 7 thành viên Hội đồng</span>
              </div>
              <div class="title-council-cols" aria-hidden="true">
                <span>Đề tài &amp; Chủ nhiệm</span>
                <span>Trọng tâm &amp; Ranh giới tách biệt</span>
              </div>
              ${tc.councils.map((cc, idx) => `
                <div class="title-council-row ${idx === 0 ? "is-mine" : `is-other-${idx}`}">
                  <div class="title-council-name">
                    <span class="title-council-pill ${idx === 0 ? "is-mine" : `is-other-${idx}`}">${esc(councilTags[idx] || "Cùng đợt")}</span>
                    <strong>${esc(cc.label)}</strong>
                  </div>
                  <div class="title-council-focus">${proseText(cc.focus)}</div>
                </div>
              `).join("")}
            </div>

            <footer class="title-foot no-print">
              ${sourceJumpButtonsHtml(tc.source_refs)}
            </footer>
          </section>`;
          })()}

          <!-- 4. 3 Research Gaps (3 Mini-Graphics: Ghép · Tách · Đo sớm) + 2 Reports Routing -->
          ${(() => {
            const gapMeta = {
              g1: {
                title: "Ghép thang đo",
                caption: "Hai thang đo thích ứng tạo thành bộ 28 mục",
                respLead: null,
                verify: "Kiểm tra quyền sử dụng bản thích ứng; chuyển ngữ 5 bước (2 dịch xuôi độc lập, tổng hợp, dịch ngược Brislin 1970, CVI Polit & Beck 2006, phỏng vấn nhận thức và khảo sát thử n = 30 trước **01/03/2027**), rồi kiểm định cấu trúc trên mẫu chính Khoa Kinh tế ĐHTN.",
                svg: `
                  <svg class="gap-svg" viewBox="0 0 216 96" aria-hidden="true">
                    <defs>
                      <filter id="gap-g1-shadow" x="-12%" y="-12%" width="128%" height="136%">
                        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#244A3A" flood-opacity="0.14"/>
                      </filter>
                    </defs>
                    <rect x="6" y="10" width="90" height="31" rx="6" fill="var(--paper-card)" stroke="var(--terra)" stroke-width="1.35" stroke-dasharray="4 2.5"/>
                    <text x="51" y="29" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--terra)">GenAI-LLs · 16</text>
                    <line x1="51" y1="43" x2="51" y2="53" stroke="var(--terra)" stroke-width="1.2" stroke-dasharray="2 2"/>
                    <rect x="6" y="55" width="90" height="31" rx="6" fill="var(--paper-card)" stroke="var(--terra)" stroke-width="1.35" stroke-dasharray="4 2.5"/>
                    <text x="51" y="74" text-anchor="middle" font-size="9.5" font-weight="700" fill="var(--terra)">CAAS-SF · 12</text>
                    <path d="M 96 25.5 C 111 25.5, 112 48, 125 48" fill="none" stroke="var(--forest)" stroke-width="1.9" stroke-linecap="round"/>
                    <path d="M 96 70.5 C 111 70.5, 112 48, 125 48" fill="none" stroke="var(--forest)" stroke-width="1.9" stroke-linecap="round"/>
                    <polygon points="122,44 128,48 122,52" fill="var(--forest)"/>
                    <rect x="131" y="16" width="79" height="64" rx="8" fill="var(--forest-tint)" stroke="var(--forest)" stroke-width="1.8" filter="url(#gap-g1-shadow)"/>
                    <rect x="145" y="23" width="51" height="14" rx="7" fill="var(--forest)"/>
                    <text x="170.5" y="32.5" text-anchor="middle" font-size="7.4" font-weight="700" letter-spacing="0.4" fill="#FCFBF7">CHUẨN HÓA</text>
                    <text x="170.5" y="54" text-anchor="middle" font-size="14.5" font-weight="800" fill="var(--forest)">28 mục</text>
                    <text x="170.5" y="69" text-anchor="middle" font-size="8.4" font-weight="600" fill="var(--forest-hover)">5 bước · n=30</text>
                  </svg>`,
              },
              g2: {
                title: "Tách đóng góp",
                caption: "Tách 1 biến AI gộp thành 4 thành phần",
                respLead: null,
                verify: "Khi dữ liệu đáp ứng điều kiện đo lường và phân tích tại CS8b §14.2d, nhóm ước lượng OLS khám phá hai khối: Khối 1 gồm bốn nhóm biến kiểm soát (Giới tính, Khóa, Ngành, GPA hệ 4); Khối 2 bổ sung đồng thời NA, PLS, AL, CT để đánh giá hệ số riêng và phần giải thích tăng thêm **ΔR²** của cả khối bốn biến.",
                svg: `
                  <svg class="gap-svg" viewBox="0 0 216 96" aria-hidden="true">
                    <rect x="6" y="24" width="66" height="48" rx="7" fill="var(--terra-tint)" stroke="var(--terra)" stroke-width="1.4" stroke-dasharray="4 2.5"/>
                    <text x="39" y="45" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--terra)">AI gộp</text>
                    <text x="39" y="59" text-anchor="middle" font-size="8" font-weight="600" fill="var(--ink-muted)">1 biến chung</text>
                    <path d="M 72 48 C 102 48, 114 14, 146 14" fill="none" stroke="var(--forest)" stroke-width="1.75" stroke-linecap="round"/>
                    <path d="M 72 48 C 102 48, 114 36.5, 146 36.5" fill="none" stroke="var(--forest)" stroke-width="1.75" stroke-linecap="round"/>
                    <path d="M 72 48 C 102 48, 114 59.5, 146 59.5" fill="none" stroke="var(--forest)" stroke-width="1.75" stroke-linecap="round"/>
                    <path d="M 72 48 C 102 48, 114 82, 146 82" fill="none" stroke="var(--forest)" stroke-width="1.75" stroke-linecap="round"/>
                    <rect x="148" y="5.5" width="60" height="17" rx="5" fill="var(--forest-tint)" stroke="#9AB8AA" stroke-width="1.2"/>
                    <circle cx="157" cy="14" r="2.7" fill="var(--forest)"/>
                    <text x="182" y="17.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--forest)">NA</text>
                    <rect x="148" y="28" width="60" height="17" rx="5" fill="var(--forest-tint)" stroke="#9AB8AA" stroke-width="1.2"/>
                    <circle cx="157" cy="36.5" r="2.7" fill="var(--forest)"/>
                    <text x="182" y="40" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--forest)">PLS</text>
                    <rect x="148" y="51" width="60" height="17" rx="5" fill="var(--forest-tint)" stroke="#9AB8AA" stroke-width="1.2"/>
                    <circle cx="157" cy="59.5" r="2.7" fill="var(--forest)"/>
                    <text x="182" y="63" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--forest)">AL</text>
                    <rect x="148" y="73.5" width="60" height="17" rx="5" fill="var(--forest-tint)" stroke="#9AB8AA" stroke-width="1.2"/>
                    <circle cx="157" cy="82" r="2.7" fill="var(--forest)"/>
                    <text x="182" y="85.5" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--forest)">CT</text>
                  </svg>`,
              },
              g3: {
                title: "Đo khi còn học",
                caption: "Chuyển mốc đo từ hậu tốt nghiệp về khi đang học",
                respLead: "Khảo sát K23–K25 đang học",
                verify: "Khảo sát sinh viên chính quy K23–K25 thuộc 08 ngành Khoa Kinh tế để đề xuất đồng bộ các nội dung rèn luyện bốn thành phần GenAI gắn với nâng cao thích ứng nghề nghiệp (hoàn thiện sau hội thảo T9 và ghi nhận qua 02 báo cáo bên dưới).",
                svg: `
                  <svg class="gap-svg" viewBox="0 0 216 96" aria-hidden="true">
                    <line x1="16" y1="48" x2="198" y2="48" stroke="var(--rule-strong)" stroke-width="1.8" stroke-linecap="round"/>
                    <polyline points="193,44 200,48 193,52" fill="none" stroke="var(--ink-soft)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                    <line x1="72" y1="48" x2="147" y2="48" stroke="var(--forest)" stroke-width="2" stroke-dasharray="4 3"/>
                    <rect x="20" y="13" width="74" height="15" rx="7.5" fill="var(--forest)"/>
                    <text x="57" y="23" text-anchor="middle" font-size="7.6" font-weight="700" letter-spacing="0.3" fill="#FCFBF7">ĐO SỚM 2027</text>
                    <circle cx="57" cy="48" r="12" fill="var(--forest-tint)" stroke="#9AB8AA" stroke-width="1.4"/>
                    <circle cx="57" cy="48" r="6.5" fill="var(--forest)"/>
                    <text x="57" y="72" text-anchor="middle" font-size="9.6" font-weight="800" fill="var(--forest)">K23–K25</text>
                    <text x="57" y="84" text-anchor="middle" font-size="8.4" font-weight="600" fill="var(--ink-muted)">Đang học</text>
                    <circle cx="160" cy="48" r="8.5" fill="var(--terra-tint)" stroke="var(--terra)" stroke-width="1.5" stroke-dasharray="3.5 2.5"/>
                    <text x="160" y="72" text-anchor="middle" font-size="9.2" font-weight="700" fill="var(--terra)">Sau tốt nghiệp</text>
                    <text x="160" y="84" text-anchor="middle" font-size="8.3" fill="var(--ink-soft)">Số liệu cũ</text>
                  </svg>`,
              },
            };
            const reportImg = (rp && rp.image) ? rp.image : "assets/img/s13_two_reports_editorial.png";
            const reportAlt = (rp && rp.alt) ? rp.alt : "Hai báo cáo sản phẩm của đề tài NCKH 2027";
            return `
          <section class="ch1-vis-block gap-block" id="vis-gaps" data-active="${esc(activeGapKey)}">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 4 · 3 khoảng trống nghiên cứu &amp; 2 báo cáo bàn giao</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-literature">Đọc tổng quan tài liệu →</button>
            </div>
            <h2 class="gap-heading">Khoa học còn thiếu gì — và đề tài NCKH 2027 trả lời ra sao?</h2>

            <div class="gap-triptych" role="radiogroup" aria-label="Chọn 1 trong 3 khoảng trống nghiên cứu">
              ${vc.gaps.map((gp, idx) => {
                const isSel = activeGapKey === gp.id;
                const gm = gapMeta[gp.id] || { title: gp.label, caption: "", svg: "" };
                const numCode = String(idx + 1).padStart(2, "0");
                return `
                  <input type="radio" class="sr-only gap-radio" name="ch1-gap-pick" id="ch1-gap-radio-${esc(gp.id)}" value="${esc(gp.id)}" ${isSel ? "checked" : ""}/>
                  <label for="ch1-gap-radio-${esc(gp.id)}" class="gap-fig ${isSel ? "is-active" : ""}" data-gap-key="${esc(gp.id)}">
                    <span class="gap-fig-head">
                      <span class="gap-fig-num tabular">${numCode}</span>
                      <strong class="gap-fig-title">${esc(gm.title)}</strong>
                      <span class="gap-fig-dot" aria-hidden="true"></span>
                    </span>
                    <span class="gap-fig-canvas">${gm.svg}</span>
                    <span class="gap-fig-cap">${esc(gm.caption)}</span>
                  </label>`;
              }).join("")}
            </div>
            <div class="gap-legend" aria-hidden="true">
              <span class="gap-legend-pill is-missing"><i class="lg-dash"></i>Nét đứt = phần còn thiếu</span>
              <span class="gap-legend-pill is-ours"><i class="lg-solid"></i>Nét liền = đề tài 2027</span>
            </div>

            <div class="gap-detail-stage">
              <div class="gap-evidence-dock" aria-label="Bằng chứng và cách kiểm chứng của khoảng trống đang chọn">
                ${vc.gaps.map((gp, idx) => {
                  const isSel = activeGapKey === gp.id;
                  const gm = gapMeta[gp.id] || { title: gp.label, respLead: gp.resp_short, verify: gp.response };
                  const numCode = String(idx + 1).padStart(2, "0");
                  const respLead = gm.respLead || gp.resp_short || "";
                  return `
                    <div class="gap-ev-panel ${isSel ? "is-active" : ""}" data-gap-panel="${esc(gp.id)}" aria-hidden="${!isSel}" ${isSel ? "" : "inert"}>
                      <div class="gap-ev-banner">
                        <span class="gap-ev-badge tabular">KHOẢNG TRỐNG ${numCode}/03</span>
                        <h3 class="gap-ev-title">${esc(gm.title)}</h3>
                        ${gp.gap_meta ? `<span class="gap-ev-meta">${esc(gp.gap_meta)}</span>` : ""}
                      </div>
                      <div class="gap-ev-cols">
                        <div class="gap-ev-col is-prior">
                          <div class="gap-ev-lbl"><span aria-hidden="true">✕</span> Nghiên cứu trước · CS8b §10</div>
                          ${gp.gap_short ? `<p class="gap-ev-lead">${esc(gp.gap_short)}</p>` : ""}
                          <p class="gap-ev-text">${proseText(gp.prior_contrast || gp.gap)}</p>
                        </div>
                        <div class="gap-ev-col is-method">
                          <div class="gap-ev-lbl"><span aria-hidden="true">✓</span> Đề tài NCKH 2027</div>
                          ${respLead ? `<p class="gap-ev-lead">${esc(respLead)}</p>` : ""}
                          <p class="gap-ev-text">${proseText(gm.verify)}</p>
                        </div>
                      </div>
                      <div class="gap-ev-foot no-print">
                        <span class="gap-ev-refs">${sourceJumpButtonsHtml(gp.source_refs)}</span>
                        ${gp.bridge_outcome ? `<span class="gap-ev-outcome">✓ ${esc(gp.bridge_outcome)}</span>` : ""}
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>

            <div class="gap-routing" aria-label="Phân luồng 02 báo cáo bàn giao">
              <div class="gap-route-head">
                <span class="gap-route-kicker">Đầu ra bàn giao · CS8b §16–17</span>
                <span class="gap-route-sub">Tách đúng 02 đầu mối tiếp nhận</span>
              </div>
              <div class="gap-route-tree">
                <div class="gap-route-root">
                  <img src="${esc(reportImg)}" alt="${esc(reportAlt)}" class="gap-route-art" width="54" height="46" onerror="this.style.display='none'"/>
                  <div class="gap-route-root-text">
                    <strong>Kết quả đề tài</strong>
                    <span>4 nội dung · CS8b §16–17</span>
                  </div>
                </div>
                <div class="gap-route-trunk" aria-hidden="true">
                  <span class="gap-trunk-stem"></span>
                  <span class="gap-trunk-bar"></span>
                  <span class="gap-trunk-drops">
                    <span class="is-left"></span>
                    <span class="is-right"></span>
                  </span>
                </div>
                <div class="gap-route-grid">
                  <div class="gap-route-card is-school">
                    <div class="gap-route-top">
                      <span class="gap-route-num tabular">01</span>
                      <span class="gap-route-dest">→ Nhà trường</span>
                    </div>
                    <strong class="gap-route-title">Báo cáo tổng kết đề tài &amp; hồ sơ lưu trữ</strong>
                    <p class="gap-route-desc">Nộp sau nghiệm thu; gồm kết quả 4 nội dung và giới hạn nghiên cứu, không bàn giao định danh người trả lời.</p>
                  </div>
                  <div class="gap-route-card is-fac">
                    <div class="gap-route-top">
                      <span class="gap-route-num tabular">02</span>
                      <span class="gap-route-dest">→ Khoa Kinh tế</span>
                    </div>
                    <strong class="gap-route-title">Báo cáo khuyến nghị bồi dưỡng GenAI &amp; hỗ trợ CA</strong>
                    <p class="gap-route-desc">Hoàn thiện theo góp ý hội thảo T9/2027; sau khi đề tài hoàn thành và được nghiệm thu, dự kiến bàn giao cho Khoa Kinh tế, gửi Phòng Công tác Sinh viên tham khảo (cũng là tài liệu tham khảo cho Nhà trường; Bộ môn Quản trị Kinh doanh có thể sử dụng kết quả tổng hợp làm tài liệu minh họa trong giảng dạy).</p>
                  </div>
                </div>
              </div>
            </div>
          </section>`;
          })()}

          <!-- 5. 4-Variable Map (Hybrid Flow) + 12-Month Timeline + SPSS 3-Gate Pipeline -->
          <section class="ch1-vis-block model-block" id="vis-model">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 5 · Mô hình 4 biến &amp; Quy trình SPSS 26.0</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-scope">Xem phạm vi &amp; mẫu 8 ngành →</button>
            </div>
            <h2 class="model-heading">Bản đồ biến số (X · Y · Khối 1), Tiến độ 12 tháng &amp; SPSS 26.0</h2>
            <div class="m5-hero-strip" aria-label="Tổng quan 3 phần của Mục 5">
              <span class="m5-hero-pill is-x"><strong>5A</strong> · 4 Biến X → 1 Biến Y (+ Khối 1)</span>
              <span class="m5-hero-pill is-y"><strong>5B</strong> · 12 Tháng · 3 Chặng CS8b §15.2</span>
              <span class="m5-hero-pill is-ctrl"><strong>5C</strong> · SPSS 26.0 · 3 Cổng kiểm soát</span>
            </div>

            <div class="model-subhead">
              <span class="model-subnum is-x tabular">5A</span>
              <h3 class="model-subh">Mô hình 4 biến X → CA &amp; Khối 1 kiểm soát (CS8b §14.2e)</h3>
            </div>
            <div class="varmap-workbench" id="vis-varmap" data-active="${esc(activeVarKey)}">
              <div class="varmap-board" role="tablist" aria-label="Bản đồ 4 biến độc lập X, biến phụ thuộc CA và Khối 1 kiểm soát">
                <div class="varmap-flow" data-varmap-flow>
                  <svg class="varmap-connectors" data-varmap-svg aria-hidden="true"></svg>

                  <div class="varmap-col-head varmap-col-head-1">4 biến độc lập · X (16 mục GenAI-LLs)</div>
                  <div class="varmap-col-head varmap-col-head-2" aria-hidden="true">H1–H4 (+)</div>
                  <div class="varmap-col-head varmap-col-head-3">Biến phụ thuộc · Y (12 mục CAAS-SF)</div>

                  <div class="varmap-x-col">
                    ${m.x.map((xItem, idx) => {
                      const isSel = activeVarKey === xItem.id;
                      const hyp = xItem.hyp || hypLabels[idx] || "";
                      return `
                        <button type="button"
                          role="tab"
                          id="varmap-tab-${esc(xItem.id)}"
                          class="varmap-node ${isSel ? "is-active" : ""}"
                          data-varmap-key="${esc(xItem.id)}"
                          data-varmap-anchor="${esc(xItem.id)}"
                          aria-controls="varmap-panel-${esc(xItem.id)}"
                          aria-selected="${isSel}"
                          tabindex="${isSel ? "0" : "-1"}">
                          <span class="varmap-ico-wrap">
                            <img src="${esc(xItem.icon)}" alt="" class="varmap-node-ico" width="24" height="24" onerror="this.style.display='none'"/>
                          </span>
                          <span class="varmap-node-main">
                            <span class="varmap-node-name">${esc(xItem.label)} <span class="varmap-inline-code">${esc(xItem.id)}</span></span>
                            <span class="varmap-node-meta">${esc(xItem.items || "4 mục GenAI-LLs")}</span>
                          </span>
                          <span class="varmap-hyp-badge">${esc(hyp)}</span>
                        </button>`;
                    }).join("")}
                  </div>

                  <div class="varmap-mobile-legend" aria-hidden="true">
                    <span>H1–H4 (+) → CA · liên hệ kỳ vọng (cắt ngang, không nhân quả)</span>
                  </div>

                  <div class="varmap-y-col">
                    ${(() => {
                      const isCa = activeVarKey === "CA";
                      return `
                        <button type="button"
                          role="tab"
                          id="varmap-tab-CA"
                          class="varmap-ca-node ${isCa ? "is-active" : ""}"
                          data-varmap-key="CA"
                          data-varmap-anchor="CA"
                          aria-controls="varmap-panel-CA"
                          aria-selected="${isCa}"
                          tabindex="${isCa ? "0" : "-1"}">
                          <span class="varmap-ca-top">
                            <span class="varmap-ca-ico-wrap">
                              <img src="${esc(m.y.icon)}" alt="" class="varmap-ca-ico" width="26" height="26" onerror="this.style.display='none'"/>
                            </span>
                            <span class="varmap-ca-tag">BIẾN PHỤ THUỘC · Y</span>
                          </span>
                          <strong class="varmap-ca-title">${esc(m.y.label)} (${esc(m.y.id)})</strong>
                          <span class="varmap-ca-meta">${esc(m.y.items)}</span>
                          <span class="varmap-ca-4c">
                            ${m.y.four_c.map((c4) => `<span class="varmap-mini-c">${esc(c4.vi)}</span>`).join("")}
                          </span>
                        </button>`;
                    })()}
                  </div>
                </div>

                <div class="varmap-ctrl-wrap">
                  ${(() => {
                    const isCtrl = activeVarKey === "CTRL";
                    return `
                      <button type="button"
                        role="tab"
                        id="varmap-tab-CTRL"
                        class="varmap-ctrl-node ${isCtrl ? "is-active" : ""}"
                        data-varmap-key="CTRL"
                        aria-controls="varmap-panel-CTRL"
                        aria-selected="${isCtrl}"
                        tabindex="${isCtrl ? "0" : "-1"}">
                        <span class="varmap-ctrl-head">
                          <span class="varmap-ctrl-tag">KHỐI 1 OLS · KIỂM SOÁT NỀN</span>
                          <span class="varmap-ctrl-role">Nạp Khối 1 trước → đo ΔR² ở Khối 2</span>
                        </span>
                        <span class="varmap-ctrl-pills">
                          ${m.controls.map((ct) => `<span class="varmap-ctrl-chip">${esc(ct.label)}</span>`).join("")}
                        </span>
                      </button>`;
                  })()}
                </div>
              </div>

              <div class="varmap-eq-hero">
                <div class="varmap-eq-row">
                  <span class="varmap-eq-kicker">Phương trình Khối 2 · CS8b §14.2e</span>
                  <code class="varmap-eq-code"><span class="eq-y">CA</span> = β₀ + <span class="eq-ctrl">Σγⱼ·Controlⱼ</span> + <span class="eq-x">β₁·NA + β₂·PLS + β₃·AL + β₄·CT</span> + ε</code>
                </div>
                <div class="varmap-eq-guard"><strong>Ranh giới mô hình:</strong> ${proseText(m.guardrail)}</div>
              </div>

              <div class="varmap-dock" aria-label="Chi tiết biến số đang chọn trên bản đồ">
                ${m.x.map((xItem, idx) => {
                  const isSel = activeVarKey === xItem.id;
                  const hyp = xItem.hyp || hypLabels[idx] || "";
                  return `
                    <div class="varmap-dock-panel ${isSel ? "is-active" : ""}"
                      role="tabpanel"
                      id="varmap-panel-${esc(xItem.id)}"
                      aria-labelledby="varmap-tab-${esc(xItem.id)}"
                      data-varmap-panel="${esc(xItem.id)}"
                      aria-hidden="${!isSel}"
                      ${isSel ? "" : "inert"}>
                      <div class="varmap-dock-head">
                        <span class="varmap-dock-badge is-forest">${esc(xItem.id)} · ${esc(hyp)}</span>
                        <h4 class="varmap-dock-title">${esc(xItem.label)} <span class="varmap-dock-en">(${esc(xItem.en || xItem.id)})</span></h4>
                        <span class="varmap-dock-meta">${esc(xItem.items || "4 mục GenAI-LLs")}</span>
                      </div>
                      <div class="varmap-dock-cols">
                        <div class="varmap-dock-col is-plain">
                          <div class="varmap-dock-lbl">Bản chất &amp; Mục hỏi Bảng 2 (CS8b)</div>
                          <p class="varmap-dock-text">${proseText(xItem.plain || "")}</p>
                          ${xItem.sample_items ? `<p class="varmap-dock-sub">${proseText(xItem.sample_items)}</p>` : ""}
                        </div>
                        <div class="varmap-dock-col is-hyp">
                          <div class="varmap-dock-lbl">Giả thuyết &amp; Cơ chế CCT/SCCT (§14.2e)</div>
                          <p class="varmap-dock-text"><strong>${proseText(xItem.hyp_text || "")}</strong></p>
                          ${xItem.mechanism ? `<p class="varmap-dock-sub">${proseText(xItem.mechanism)}</p>` : ""}
                        </div>
                      </div>
                    </div>`;
                }).join("")}
                ${(() => {
                  const isCa = activeVarKey === "CA";
                  return `
                    <div class="varmap-dock-panel ${isCa ? "is-active" : ""}"
                      role="tabpanel"
                      id="varmap-panel-CA"
                      aria-labelledby="varmap-tab-CA"
                      data-varmap-panel="CA"
                      aria-hidden="${!isCa}"
                      ${isCa ? "" : "inert"}>
                      <div class="varmap-dock-head">
                        <span class="varmap-dock-badge is-amber">Y · ${esc(m.y.id)}</span>
                        <h4 class="varmap-dock-title">${esc(m.y.label)} <span class="varmap-dock-en">(${esc(m.y.en || "Career Adaptability")})</span></h4>
                        <span class="varmap-dock-meta">${esc(m.y.items)}</span>
                      </div>
                      <p class="varmap-dock-text" style="margin:8px 0;">${proseText(m.y.plain || st.ca_plain || "")}</p>
                      <div class="varmap-fourc-grid">
                        ${m.y.four_c.map((c4) => `
                          <div class="varmap-fourc-card">
                            <strong>${esc(c4.en)} · ${esc(c4.vi)}</strong>
                            ${c4.desc ? `<span>${esc(c4.desc)}</span>` : ""}
                          </div>
                        `).join("")}
                      </div>
                      ${m.y.scale_note ? `<p class="varmap-dock-sub" style="margin-top:8px;">${proseText(m.y.scale_note)}</p>` : ""}
                    </div>`;
                })()}
                ${(() => {
                  const isCtrl = activeVarKey === "CTRL";
                  return `
                    <div class="varmap-dock-panel ${isCtrl ? "is-active" : ""}"
                      role="tabpanel"
                      id="varmap-panel-CTRL"
                      aria-labelledby="varmap-tab-CTRL"
                      data-varmap-panel="CTRL"
                      aria-hidden="${!isCtrl}"
                      ${isCtrl ? "" : "inert"}>
                      <div class="varmap-dock-head">
                        <span class="varmap-dock-badge is-terra">Khối 1 OLS</span>
                        <h4 class="varmap-dock-title">Kiểm soát đặc điểm nền &amp; nhóm tham chiếu biến giả</h4>
                      </div>
                      ${m.control_plain ? `<p class="varmap-dock-text" style="margin:8px 0;">${proseText(m.control_plain)}</p>` : ""}
                      <div class="varmap-fourc-grid">
                        ${m.controls.map((ct) => `<div class="varmap-fourc-card is-ctrl"><strong>${esc(ct.label)}</strong></div>`).join("")}
                      </div>
                      <p class="varmap-dock-sub" style="margin-top:8px;">${proseText(m.control_note)}</p>
                    </div>`;
                })()}
              </div>
            </div>

            <div class="model-subhead" style="margin-top:20px;">
              <span class="model-subnum is-y tabular">5B</span>
              <h3 class="model-subh">Tiến độ 12 tháng &amp; 3 mốc kiểm soát (CS8b §15.2)</h3>
            </div>
            <div class="pipeline-workbench" id="vis-timeline" data-active="${esc(activeTimeKey)}">
              <div class="tl-gantt-wrap" aria-hidden="true">
                <svg class="tl-gantt-svg" viewBox="0 0 720 144" role="img" aria-label="Biểu đồ Gantt 12 tháng năm 2027">
                  <rect x="0" y="0" width="720" height="26" rx="6" fill="var(--paper-2)"/>
                  <g font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="10.5" font-weight="700" fill="var(--ink-soft)">
                    <text x="30" y="17" text-anchor="middle">T1</text>
                    <text x="90" y="17" text-anchor="middle">T2</text>
                    <text x="150" y="17" text-anchor="middle">T3</text>
                    <text x="210" y="17" text-anchor="middle">T4</text>
                    <text x="270" y="17" text-anchor="middle">T5</text>
                    <text x="330" y="17" text-anchor="middle">T6</text>
                    <text x="390" y="17" text-anchor="middle">T7</text>
                    <text x="450" y="17" text-anchor="middle">T8</text>
                    <text x="510" y="17" text-anchor="middle">T9</text>
                    <text x="570" y="17" text-anchor="middle">T10</text>
                    <text x="630" y="17" text-anchor="middle">T11</text>
                    <text x="690" y="17" text-anchor="middle">T12</text>
                  </g>
                  <g stroke="var(--rule)" stroke-width="1">
                    <line x1="60" y1="26" x2="60" y2="140"/>
                    <line x1="120" y1="26" x2="120" y2="140"/>
                    <line x1="180" y1="26" x2="180" y2="140"/>
                    <line x1="240" y1="26" x2="240" y2="140"/>
                    <line x1="300" y1="26" x2="300" y2="140"/>
                    <line x1="360" y1="26" x2="360" y2="140"/>
                    <line x1="420" y1="26" x2="420" y2="140"/>
                    <line x1="480" y1="26" x2="480" y2="140"/>
                    <line x1="540" y1="26" x2="540" y2="140"/>
                    <line x1="600" y1="26" x2="600" y2="140"/>
                    <line x1="660" y1="26" x2="660" y2="140"/>
                  </g>

                  <!-- Lane 1: T1-T3 + Pilot diamond above bar before 01/03 -->
                  <g class="tl-lane" data-tl-lane="t1">
                    <rect x="6" y="45" width="168" height="24" rx="5" fill="var(--forest)"/>
                    <text x="90" y="61" text-anchor="middle" font-size="10.2" font-weight="700" fill="var(--paper-card)">01 · Chuẩn hóa 28 mục</text>
                    <line x1="120" y1="36" x2="120" y2="45" stroke="var(--amber)" stroke-width="1.5"/>
                    <polygon points="120,30 126,36 120,42 114,36" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.2"/>
                    <text x="131" y="39" font-size="9.4" font-weight="700" fill="var(--amber)">Pilot n=30 (&lt;01/03)</text>
                  </g>

                  <!-- Lane 2: T3-T4 survey + T5-T6 data clean -->
                  <g class="tl-lane" data-tl-lane="t2">
                    <rect x="124" y="77" width="112" height="24" rx="5" fill="var(--ink-muted)"/>
                    <text x="180" y="93" text-anchor="middle" font-size="10" font-weight="700" fill="var(--paper-card)">02 · Thu 8 ngành</text>
                    <rect x="240" y="77" width="114" height="24" rx="5" fill="var(--paper-2)" stroke="var(--ink-muted)" stroke-width="1.2"/>
                    <text x="297" y="93" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--ink-muted)">Rà &amp; mã hóa</text>
                  </g>

                  <!-- Lane 3: T6-T8 SPSS + T9 workshop + T9-10 report + T11-12 defense + T12 archive -->
                  <g class="tl-lane" data-tl-lane="t3">
                    <rect x="304" y="114" width="172" height="24" rx="5" fill="var(--paper-elev)" stroke="var(--ink-muted)" stroke-width="1.2"/>
                    <text x="390" y="130" text-anchor="middle" font-size="9.8" font-weight="700" fill="var(--ink)">SPSS 26.0 (ND3)</text>
                    <rect x="480" y="114" width="114" height="24" rx="5" fill="var(--paper-elev)" stroke="var(--ink-muted)" stroke-width="1.2"/>
                    <text x="537" y="130" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--ink)">Tổng kết</text>
                    <rect x="598" y="114" width="114" height="24" rx="5" fill="var(--paper-elev)" stroke="var(--ink-muted)" stroke-width="1.2"/>
                    <text x="655" y="130" text-anchor="middle" font-size="9.6" font-weight="700" fill="var(--ink)">Nghiệm thu</text>
                    <line x1="510" y1="106" x2="510" y2="114" stroke="var(--amber)" stroke-width="1.4"/>
                    <circle cx="510" cy="106" r="4.5" fill="var(--amber)" stroke="var(--ink)" stroke-width="1.2"/>
                    <text x="510" y="97" text-anchor="middle" font-size="9.1" font-weight="700" fill="var(--amber)">Hội thảo T9</text>
                    <line x1="704" y1="106" x2="704" y2="114" stroke="var(--ink-muted)" stroke-width="1.4"/>
                    <circle cx="704" cy="106" r="4.5" fill="var(--ink-muted)" stroke="var(--ink)" stroke-width="1.2"/>
                    <text x="696" y="97" text-anchor="end" font-size="9.1" font-weight="700" fill="var(--ink-muted)">Lưu trữ T12</text>
                  </g>
                </svg>
              </div>
              <div class="pipeline-strip timeline-strip" role="tablist" aria-label="3 chặng tiến độ 12 tháng">
                ${vc.timeline.map((tm, idx) => {
                  const isSel = activeTimeKey === tm.id;
                  const numCode = String(idx + 1).padStart(2, "0");
                  const shortNote = [
                    "Duyệt T1–T2 · Thử xong < 01/03",
                    "Thu 01/03–01/04 · Rà sạch T5–T6",
                    "SPSS T6–T8 · Hội thảo T9 · Lưu T12",
                  ][idx] || tm.span || "";
                  return `
                    <button type="button"
                      role="tab"
                      id="time-tab-${esc(tm.id)}"
                      class="tl-card tl-tone-${esc(tm.id)} ${isSel ? "is-open" : ""}"
                      data-time-key="${esc(tm.id)}"
                      aria-controls="time-panel-${esc(tm.id)}"
                      aria-selected="${isSel}"
                      tabindex="${isSel ? "0" : "-1"}">
                      <span class="tl-card-top">
                        <span class="tl-num tabular">${numCode}</span>
                        <span class="tl-when">${esc(tm.span || tm.when)}</span>
                      </span>
                      <strong class="tl-title">${esc(tm.label)}</strong>
                      <span class="tl-mini">${esc(shortNote)}</span>
                    </button>`;
                }).join("")}
              </div>
              <div class="pipeline-dock" aria-label="Chi tiết chặng tiến độ đang chọn">
                ${vc.timeline.map((tm, idx) => {
                  const isSel = activeTimeKey === tm.id;
                  const dp = tm.deep || {};
                  return `
                    <div class="pipeline-dock-panel ${isSel ? "is-active" : ""}"
                      role="tabpanel"
                      id="time-panel-${esc(tm.id)}"
                      aria-labelledby="time-tab-${esc(tm.id)}"
                      data-time-panel="${esc(tm.id)}"
                      aria-hidden="${!isSel}"
                      ${isSel ? "" : "inert"}>
                      <div class="pipeline-dock-head">
                        <span class="varmap-dock-badge is-forest">Chặng ${idx + 1}/3 · ${esc(tm.span || tm.when)}</span>
                        <h4 class="pipeline-dock-title">${esc(dp.title || tm.label)}</h4>
                      </div>
                      ${dp.milestone ? `<div class="tl-milestone-bar">${proseText(dp.milestone)}</div>` : ""}
                      <ul class="ch1-drill-list">
                        ${(dp.bullets || []).map((b) => `<li>${proseText(b)}</li>`).join("")}
                      </ul>
                      <div class="tl-bottom-grid">
                        ${dp.deliverables ? `
                          <div class="tl-bottom-box is-deliv">
                            <div class="tl-bottom-lbl">Sản phẩm bàn giao (§15.2)</div>
                            <div>${proseText(dp.deliverables)}</div>
                          </div>` : ""}
                        ${dp.say_tip ? `
                          <div class="tl-bottom-box is-say">
                            <div class="tl-bottom-lbl">Lời dẫn trước Hội đồng</div>
                            <div><em>${proseText(dp.say_tip)}</em></div>
                          </div>` : ""}
                      </div>
                      <div class="ch1-drill-foot no-print">
                        ${sourceJumpButtonsHtml(dp.source_refs)}
                        <button type="button" class="source-jump-btn" data-open-book-sec="sec-scope">Xem khung mẫu &amp; phạm vi (Tab 2) →</button>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>

            <div class="model-subhead" style="margin-top:20px;">
              <span class="model-subnum is-ctrl tabular">5C</span>
              <h3 class="model-subh">Quy trình IBM SPSS 26.0: 3 chặng có cổng kiểm soát (§14.2c–d)</h3>
            </div>
            <div class="pipeline-workbench" id="vis-spss" data-active="${esc(activeSpssKey)}">
              <div class="spss-gate-strip" role="tablist" aria-label="3 chặng phân tích IBM SPSS 26.0">
                ${vc.spss_steps.map((sp, idx) => {
                  const isSel = activeSpssKey === sp.id;
                  const numCode = String(idx + 1).padStart(2, "0");
                  return `
                    ${idx > 0 ? `
                      <div class="spss-gate-arrow" aria-hidden="true">
                        <span class="spss-gate-tag">ĐẠT</span>
                        <svg viewBox="0 0 24 12" width="24" height="12"><line x1="1" y1="6" x2="18" y2="6"/><polyline points="14,2 19,6 14,10"/></svg>
                      </div>` : ""}
                    <button type="button"
                      role="tab"
                      id="spss-tab-${esc(sp.id)}"
                      class="spss-card ${isSel ? "is-open" : ""}"
                      data-spss-key="${esc(sp.id)}"
                      aria-controls="spss-panel-${esc(sp.id)}"
                      aria-selected="${isSel}"
                      tabindex="${isSel ? "0" : "-1"}">
                      <span class="spss-card-top">
                        <span class="spss-ico-wrap">
                          <img src="${esc(sp.icon)}" alt="" class="spss-ico" width="28" height="28" onerror="this.style.display='none'"/>
                        </span>
                        <span class="spss-meta-top">
                          <span class="spss-num tabular">${numCode}</span>
                          <span class="spss-kicker">CHẶNG ${idx + 1}/3</span>
                        </span>
                      </span>
                      <strong class="spss-title">${esc(sp.label)}</strong>
                      <span class="spss-rule">${esc(sp.rule)}</span>
                      ${sp.gate_stop ? `<span class="spss-stop-mini"><strong>Cổng dừng:</strong> ${esc(sp.gate_stop)}</span>` : ""}
                    </button>`;
                }).join("")}
              </div>
              <div class="pipeline-dock" aria-label="Chi tiết chặng SPSS đang chọn">
                ${vc.spss_steps.map((sp, idx) => {
                  const isSel = activeSpssKey === sp.id;
                  const dp = sp.deep || {};
                  return `
                    <div class="pipeline-dock-panel ${isSel ? "is-active" : ""}"
                      role="tabpanel"
                      id="spss-panel-${esc(sp.id)}"
                      aria-labelledby="spss-tab-${esc(sp.id)}"
                      data-spss-panel="${esc(sp.id)}"
                      aria-hidden="${!isSel}"
                      ${isSel ? "" : "inert"}>
                      <div class="pipeline-dock-head">
                        <span class="varmap-dock-badge is-forest">Chặng ${idx + 1}/3 · ${esc(sp.label)}</span>
                        <h4 class="pipeline-dock-title">${esc(dp.title || sp.label)}</h4>
                      </div>
                      <div class="spss-q-stack">
                        <div class="spss-q-card is-op">
                          <div class="spss-q-label">Thao tác &amp; Phạm vi dữ liệu</div>
                          <div class="spss-q-text">${proseText(dp.meaning || "")}</div>
                        </div>
                        <div class="spss-q-card is-rule">
                          <div class="spss-q-label">Ngưỡng &amp; Quy chuẩn CS8b §14.2d</div>
                          <div class="spss-q-text">${proseText(dp.thresholds || "")}</div>
                        </div>
                        <div class="spss-q-card is-stop">
                          <div class="spss-q-label">Cổng điều kiện &amp; Nhánh dừng trung thực</div>
                          <div class="spss-q-text">${proseText(dp.stop_rule || "")}</div>
                        </div>
                      </div>
                      <div class="ch1-drill-foot no-print">
                        ${sourceJumpButtonsHtml(dp.source_refs)}
                        <button type="button" class="source-jump-btn" data-open-book-sec="sec-onion">Xem Lớp 6 SPSS ở Tab 2 →</button>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>

            <div style="margin-top:10px;">
              ${sourceJumpButtonsHtml(m.source_refs)}
            </div>
          </section>

          <!-- 6. Saunders Onion (Warm Editorial Paper + Single --forest Focal Accent · Zero Height Jump) -->
          ${(() => {
            const onionRadii = [128, 108, 88, 68, 48, 28];
            const onionMeta = {
              philosophy: {
                short: "Thực chứng (đọc thiết kế)",
                ringFill: "#FCFBF7",
                ringStroke: "#C8C0AE",
                mode: "contrast",
                chosen: "Thực chứng (cách đọc thiết kế CS8b)",
                excluded: "Ví dụ khác: Diễn giải · Thực dụng",
              },
              approach: {
                short: "Diễn dịch",
                ringFill: "#F7F4EC",
                ringStroke: "#C4BCA9",
                mode: "contrast",
                chosen: "Diễn dịch (CCT + SCCT → H1–H4)",
                excluded: "Ví dụ khác: Quy nạp · Abduction",
              },
              choice: {
                short: "Định lượng + Thử 30",
                ringFill: "#F2EEE2",
                ringStroke: "#BFB5A2",
                mode: "contrast",
                chosen: "Khảo sát định lượng (≥ 160) + thử 30 SV",
                excluded: "Ví dụ khác: Định tính · Hỗn hợp",
              },
              strategy: {
                short: "Cụm lớp 8 ngành",
                ringFill: "#ECE7D9",
                ringStroke: "#B8AE9A",
                mode: "contrast",
                chosen: "Khảo sát cụm lớp trong 08 tầng ngành",
                excluded: "Ví dụ khác: Thực nghiệm · Tình huống · Lưu trữ",
              },
              time: {
                short: "Cắt ngang 03/2027",
                ringFill: "#E6E0D0",
                ringStroke: "#B0A58F",
                mode: "contrast",
                chosen: "Cắt ngang (01/03–01/04/2027)",
                excluded: "Ví dụ khác: Nghiên cứu dọc",
              },
              technique: {
                short: "SPSS 26.0",
                ringFill: "#DFD8C6",
                ringStroke: "#A79B84",
                mode: "stack",
                items: [
                  { k: "Phân tích chính", v: "IBM SPSS 26.0" },
                  { k: "Làm sạch & mã hóa", v: "Microsoft Excel" },
                  { k: "Kỹ thuật áp dụng", v: "EFA (PAF + Promax) · OLS 2 khối" },
                ],
              },
            };
            const activeLayerObj = f.onion_layers.find((x) => x.id === activeOnionKey) || f.onion_layers[0];
            return `
          <section class="ch1-vis-block onion-block" id="vis-onion" data-active="${esc(activeOnionKey)}">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 6 · Khung phương pháp Saunders (bổ sung ngoài CS8b)</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-onion">Mở bản đầy đủ 6 lớp →</button>
            </div>
            <h2 class="onion-heading">Bóc 6 lớp thiết kế (diễn giải bổ sung Saunders, Lewis &amp; Thornhill, 2023, 9th ed., Pearson; không thuộc 34 nguồn CS8b)</h2>

            <div class="onion-hero-stage">
              <div class="onion-svg-wrap" aria-hidden="true">
                <svg class="onion-rings-svg" viewBox="0 0 280 280">
                  <defs>
                    <filter id="onion-outer-shadow" x="-12%" y="-12%" width="124%" height="128%">
                      <feDropShadow dx="0" dy="3" stdDeviation="4" flood-color="#202521" flood-opacity="0.08"/>
                    </filter>
                    <filter id="onion-core-shadow" x="-30%" y="-30%" width="160%" height="170%">
                      <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#202521" flood-opacity="0.14"/>
                    </filter>
                  </defs>
                  <g filter="url(#onion-outer-shadow)">
                    ${f.onion_layers.map((ol, idx) => {
                      const isSel = ol.id === activeOnionKey;
                      const isCore = idx === f.onion_layers.length - 1;
                      const r = onionRadii[idx] || Math.max(24, 128 - idx * 20);
                      const om = onionMeta[ol.id] || { ringFill: "#F7F4EC", ringStroke: "#BFB5A2" };
                      const numCode = String(Number(ol.ring)).padStart(2, "0");
                      const bandTop = 140 - r;
                      return `
                        <circle class="onion-ring${isSel ? " is-active" : ""}${isCore ? " is-core" : ""}" cx="140" cy="140" r="${r}" style="--ring-fill:${om.ringFill};--ring-stroke:${om.ringStroke};" ${isCore ? 'filter="url(#onion-core-shadow)"' : ""} data-vis-onion-ring="${esc(ol.id)}"/>
                        ${isCore ? "" : `<rect x="128" y="${bandTop + 3}" width="24" height="14" rx="4" class="onion-ring-num-bg${isSel ? " is-active" : ""}" data-vis-onion-numbg="${esc(ol.id)}"/><text x="140" y="${bandTop + 13.3}" text-anchor="middle" class="onion-ring-num${isSel ? " is-active" : ""}" data-vis-onion-num="${esc(ol.id)}">${numCode}</text>`}`;
                    }).join("")}
                  </g>
                  <text x="140" y="138" text-anchor="middle" class="onion-core-label">SPSS</text>
                  <text x="140" y="150" text-anchor="middle" class="onion-core-sub">26.0</text>
                </svg>
              </div>

              <div class="onion-ladder" role="radiogroup" aria-label="Chọn 1 trong 6 lớp phương pháp Saunders">
                ${f.onion_layers.map((ol) => {
                  const isSel = ol.id === activeOnionKey;
                  const numCode = String(Number(ol.ring)).padStart(2, "0");
                  const om = onionMeta[ol.id] || { short: "" };
                  return `
                    <input type="radio" class="sr-only onion-radio" name="ch1-onion-pick" id="ch1-onion-radio-${esc(ol.id)}" value="${esc(ol.id)}" ${isSel ? "checked" : ""}/>
                    <label for="ch1-onion-radio-${esc(ol.id)}" class="onion-ladder-row${isSel ? " is-active" : ""}" data-vis-onion-item="${esc(ol.id)}">
                      <span class="onion-step-pill tabular">${numCode}</span>
                      <span class="onion-ladder-name">${esc(ol.name)}</span>
                      <span class="onion-decision-chip">${esc(om.short)}</span>
                    </label>`;
                }).join("")}
              </div>
            </div>

            <div class="onion-detail-stage">
              <div class="onion-dock" aria-label="Chi tiết lớp phương pháp đang chọn">
                ${f.onion_layers.map((ol) => {
                  const isSel = ol.id === activeOnionKey;
                  const ov = (vc.onion || []).find((o) => o.layer_id === ol.id);
                  const numCode = String(Number(ol.ring)).padStart(2, "0");
                  const om = onionMeta[ol.id] || {};
                  const pillsHtml = om.mode === "stack"
                    ? om.items.map((it) => `<span class="onion-tool-pill"><strong>${esc(it.k)}:</strong> ${esc(it.v)}</span>`).join("")
                    : `<span class="onion-pill-chosen"><span class="onion-pill-ico" aria-hidden="true">✓</span><strong>Chọn:</strong> ${esc(om.chosen)}</span><span class="onion-pill-excluded"><span class="onion-pill-ico" aria-hidden="true">✕</span><strong>Không chọn:</strong> ${esc(om.excluded)}</span>`;
                  return `
                    <div class="onion-dock-panel${isSel ? " is-active" : ""}" data-onion-panel="${esc(ol.id)}" aria-hidden="${!isSel}" ${isSel ? "" : "inert"}>
                      <div class="onion-panel-banner">
                        <div class="onion-panel-head">
                          <span class="onion-panel-badge tabular">LỚP ${numCode}/06</span>
                          <h3 class="onion-panel-title">${esc(ol.name)}</h3>
                        </div>
                        <div class="onion-contrast-pills" aria-label="Các phương án trong lớp này">
                          ${pillsHtml}
                        </div>
                      </div>
                      <div class="onion-cards-grid">
                        <div class="onion-info-card is-plain">
                          <div class="onion-card-kicker">01 · Bản chất lớp</div>
                          <div class="onion-card-text">${proseText(ol.plain)}</div>
                        </div>
                        <div class="onion-info-card is-ours">
                          <div class="onion-card-kicker">02 · Đề tài NCKH 2027 chọn</div>
                          <div class="onion-card-text">${proseText(ov ? ov.choice : ol.ours)}</div>
                        </div>
                        <div class="onion-info-card is-caveat">
                          <div class="onion-card-kicker">03 · Ranh giới cần dè dặt</div>
                          <div class="onion-card-text">${proseText(ov ? ov.caveat : ol.limit)}</div>
                        </div>
                      </div>
                    </div>`;
                }).join("")}
              </div>
              <div class="onion-dock-foot no-print">
                <div class="onion-stepper" role="group" aria-label="Chuyển nhanh lớp trước và lớp tiếp theo">
                  <button type="button" class="onion-step-btn" data-onion-step="-1">← Lớp trước</button>
                  <span class="onion-step-status tabular" data-onion-step-label>Lớp ${Number(activeLayerObj.ring)} / 6</span>
                  <button type="button" class="onion-step-btn" data-onion-step="1">Lớp tiếp →</button>
                </div>
                <button type="button" class="source-jump-btn" data-open-book-sec="sec-onion">Xem bản đầy đủ lớp này (Tab 2) →</button>
              </div>
            </div>
          </section>`;
          })()}

          <!-- 7. Speaking discipline workbench (5 CS8b pairs + self-test) -->
          <section class="ch1-vis-block" id="vis-speak" aria-labelledby="speak-heading" data-selftest="${ch1SpeakSelfTest ? "on" : "off"}">
            <header class="speak-masthead">
              <div>
                <span class="mono-anchor speak-eyebrow">Mục 7 · Luyện nói trước Hội đồng</span>
                <h2 id="speak-heading" class="speak-heading">5 ranh giới phát ngôn tuyệt đối không được nhầm</h2>
                <p>Đọc đối chiếu từng cặp, bật tự kiểm tra miệng để thử nói không nhìn đáp án.</p>
              </div>
              <div class="speak-index" aria-hidden="true"><strong>05</strong><span>Ranh giới</span></div>
            </header>

            <div class="speak-workbench">
              <div class="speak-toolbar no-print" data-all-open="${!ch1SpeakSelfTest}">
                <div class="speak-meter">
                  <p role="status"><strong data-speak-count>${ch1SpeakSelfTest ? 0 : vc.speaking.length}/${vc.speaking.length}</strong> câu đang mở</p>
                  <progress data-speak-progress max="${vc.speaking.length}" value="${ch1SpeakSelfTest ? 0 : vc.speaking.length}" aria-hidden="true"></progress>
                </div>
                <div class="speak-actions">
                  <button type="button" class="speak-btn speak-selftest-btn" data-speak-selftest aria-pressed="${ch1SpeakSelfTest}" aria-controls="speak-pairs">
                    Tự kiểm tra miệng (che Nên nói)
                  </button>
                  <button type="button" class="speak-btn speak-bulk-btn" data-speak-bulk aria-controls="speak-pairs" ${ch1SpeakSelfTest ? "" : "disabled"}>
                    <span>Mở tất cả</span><span>Che lại tất cả</span>
                  </button>
                </div>
              </div>

              <ol class="speak-diff-list" id="speak-pairs" role="list">
                ${vc.speaking.map((sd, idx) => {
                  const number = String(idx + 1).padStart(2, "0");
                  const answerId = `speak-answer-${esc(sd.id)}`;
                  const topic = sd.topic.replace(/^\d+\.\s*/, "");
                  return `
                  <li class="speak-diff-row" data-speak-row data-revealed="false">
                    <header class="speak-diff-head">
                      <h3 class="speak-row-topic"><span class="speak-row-num">${number}</span><span>${esc(topic).replace(/≠/g, '<span class="speak-neq" aria-hidden="true">≠</span><span class="sr-only">khác với</span>')}</span></h3>
                      ${sd.source_ref ? `<button type="button" class="speak-btn speak-source no-print" data-open-cs8b="${esc(sd.source_ref.section_id)}" aria-label="Xem nguồn ${esc(sd.source_ref.label)}">${esc(sd.source_ref.label)} <span aria-hidden="true">↗</span></button>` : ""}
                    </header>
                    <div class="speak-diff-grid">
                      <div class="speak-col is-say">
                        <span class="speak-label"><span aria-hidden="true">✓</span> Nên nói chuẩn CS8b</span>
                        <div class="speak-answer-stack">
                          <div class="speak-answer-text" id="${answerId}" tabindex="-1" ${ch1SpeakSelfTest ? 'aria-hidden="true" inert' : ""}>${proseText(sd.say)}</div>
                          <div class="speak-answer-mask" ${ch1SpeakSelfTest ? "" : 'aria-hidden="true" inert'}>
                            <span>Đọc câu bẫy rồi thử nói câu chuẩn.</span>
                            <button type="button" class="speak-btn speak-peek-btn" data-speak-peek aria-controls="${answerId}" aria-label="Hiện câu chuẩn, cặp ${number}">Hiện câu chuẩn</button>
                          </div>
                        </div>
                      </div>
                      <div class="speak-col is-avoid">
                        <span class="speak-label"><span aria-hidden="true">✕</span> Tránh nói</span>
                        <div class="speak-avoid-text">${proseText(sd.avoid)}</div>
                      </div>
                    </div>
                    <div class="speak-diff-why"><strong>Căn cứ CS8b</strong><div>${proseText(sd.why)}</div></div>
                  </li>`;
                }).join("")}
              </ol>
            </div>
          </section>
        </div>
      `;
    }

    function renderBookPanelHtml() {
      return `
        <article class="book-article">
          <nav class="book-toc no-print" aria-label="Mục lục Bài 1">
            <div class="book-toc-head">
              <span class="book-toc-title">Mục lục bài học · Bài 1 (8 phần đọc liền mạch)</span>
              <span class="mono-anchor">Đồng bộ 100% CS8b</span>
            </div>
            <div class="book-toc-grid">
              ${(f.chapter_toc || []).map((item) => `
                <button type="button" class="book-toc-btn" data-ch1-jump="${esc(item.id)}">
                  <span class="book-toc-num">${esc(item.num)}.</span>
                  <span>${esc(item.title)}</span>
                </button>
              `).join("")}
            </div>
          </nav>

          <!-- SECTION I: CONTEXT & CASE STUDY -->
          <section class="book-section" id="sec-context">
            <span class="mono-anchor">${esc(ce.kicker)}</span>
            <h2 class="section-h">I. Bối cảnh 2027 &amp; Câu chuyện mở đầu</h2>
            <h3 class="sub-h">${esc(ce.title)}</h3>
            ${(ce.paragraphs || []).map((p) => `<p class="book-prose">${proseText(p)}</p>`).join("")}
            ${sourceJumpButtonsHtml(ce.source_refs)}

            <div class="hero-editorial" style="margin-top:20px;">
              <div>
                <span class="mono-anchor">Tình huống nhập môn</span>
                <h3 class="sub-h" style="margin-top:8px;">Hai sinh viên cùng dùng AI mỗi ngày</h3>
                <p class="book-prose" style="margin:6px 0 0;font-size:0.98rem;">${proseText(B.story_3min.scenario)}</p>
              </div>
              <img src="assets/img/s01_hero_editorial.png" alt="Minh họa đề tài NCKH 2027"/>
            </div>

            <h3 class="sub-h">${esc(ca.title)}</h3>
            ${(ca.paragraphs || []).map((p) => `<p class="book-prose">${proseText(p)}</p>`).join("")}
            <div class="distinction-grid">
              ${(ca.observations || []).map((ob, idx) => `
                <div class="distinction-card ${idx === 0 ? "right" : ""}">
                  <div class="book-callout-tag">${esc(ob.label)}</div>
                  <p style="margin:0;font-size:0.93rem;">${proseText(ob.text)}</p>
                </div>
              `).join("")}
            </div>
            <div class="book-callout amber">
              <span class="book-callout-tag">Chốt bản chất tình huống</span>
              <div>${proseText(ca.takeaway)}</div>
            </div>

            <h3 class="sub-h">Tóm gọn đề tài qua 3 câu hỏi gốc</h3>
            <div class="q3-grid">
              ${threeQs.map((tq, idx) => `
                <div class="q3-row">
                  <div class="q3-num">${idx + 1}</div>
                  <div>
                    <strong>${esc(tq.q)}</strong>
                    <p style="margin:4px 0 0;">${proseText(tq.a)}</p>
                  </div>
                </div>
              `).join("")}
            </div>
          </section>

          <!-- SECTION II: TITLE ANATOMY & QD 2835 -->
          <section class="book-section" id="sec-title">
            <span class="mono-anchor">CS8b §1 · Đối chiếu QĐ 2835/QĐ-ĐHTN</span>
            <h2 class="section-h">II. Giải phẫu trọn tên đề tài &amp; Đối chiếu QĐ 2835</h2>
            <p class="book-prose">${proseText(ta.intro)}</p>

            <div class="title-banner-card">
              <span class="mono-anchor">Tên đề tài chính thức trong Thuyết minh CS8b</span>
              <p class="title-banner-quote">“${esc(cInfo.name_cs8b || B.meta.topic_title)}”</p>
              <p style="margin:10px 0 0;font-size:0.88rem;color:var(--ink-muted);"><strong>Đối chiếu tên cũ trên QĐ 2835 (18/12/2026):</strong> “${esc(cInfo.name_qd || "")}”</p>
            </div>

            <div class="anatomy-grid">
              ${(ta.segments || []).map((seg, i) => `
                <div class="anatomy-card">
                  <span class="mono-anchor">Cụm ${i + 1} · ${esc(seg.role)}</span>
                  <h3 class="sub-h" style="margin:8px 0 6px;">“${esc(seg.part)}”</h3>
                  <p style="margin:0 0 8px;font-size:0.92rem;">${proseText(seg.meaning)}</p>
                  <div style="font-size:0.84rem;color:var(--terra);border-top:1px dashed var(--rule);padding-top:6px;"><strong>Điểm đổi so với QĐ 2835:</strong> ${proseText(seg.diff)}</div>
                </div>
              `).join("")}
            </div>

            <div class="book-callout warn">
              <span class="book-callout-tag">Đề xuất trình bày, Biên bản CS10 &amp; Nghĩa vụ Điều 2–3 QĐ 2835</span>
              <div>${proseText(ta.cs10_rule)}</div>
            </div>

            <h3 class="sub-h">Phân biệt 3 đề tài về AI trong QĐ 2835 &amp; Danh sách nhóm thực hiện</h3>
            <div class="tbl-wrap">
              <table class="ed-table book-table">
                <thead><tr><th>Hội đồng</th><th>Chủ nhiệm &amp; GVHD</th><th>Trọng tâm phân biệt</th></tr></thead>
                <tbody>
                  ${(cInfo.compare_councils || []).map((cc, idx) => `
                    <tr class="${idx === 0 ? "highlight-row" : ""}">
                      <td><strong>${esc(cc.council)}</strong></td>
                      <td>${esc(cc.lead).replace(/\n/g, "<br/>")}</td>
                      <td>${proseText(cc.difference)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
            ${ta.team_and_council ? `<div class="plain-box" style="margin-top:12px;"><strong>Thành viên nhóm (CS8b §8) &amp; 7 thành viên Hội đồng (QĐ 2835):</strong> ${proseText(ta.team_and_council)}</div>` : ""}
            ${sourceJumpButtonsHtml(ta.source_refs)}
          </section>

          <!-- SECTION III: LITERATURE OVERVIEW & RESEARCH GAPS -->
          <section class="book-section" id="sec-literature">
            <span class="mono-anchor">CS8b §10–11 · 34 tài liệu tham khảo</span>
            <h2 class="section-h">III. Tổng quan nghiên cứu trong nước, quốc tế &amp; 3 khoảng trống</h2>
            <p class="book-prose">${proseText(lo.intro)}</p>
            ${(lo.narrative_paragraphs || []).map((p) => `<p class="book-prose">${proseText(p)}</p>`).join("")}

            <h3 class="sub-h">Bảng đối chiếu nhanh các công trình tiêu biểu (CS8b §10.1)</h3>
            <div class="tbl-wrap">
              <table class="ed-table book-table book-lit-table">
                <thead><tr><th>Nhóm</th><th>Tác giả</th><th>Mẫu / Bối cảnh</th><th>Đo lường &amp; Phát hiện chính</th><th>Giới hạn / Điểm khác đề tài mình</th></tr></thead>
                <tbody>
                  ${(lo.studies || []).map((st) => `
                    <tr>
                      <td data-label="Nhóm"><span class="mono-anchor">${esc(st.group)}</span></td>
                      <td data-label="Tác giả"><strong>${esc(st.author)}</strong></td>
                      <td data-label="Mẫu / Bối cảnh">${esc(st.sample)}</td>
                      <td data-label="Đo lường & Phát hiện">${proseText(st.measure_find)}</td>
                      <td data-label="Điểm khác đề tài mình">${proseText(st.gap)}</td>
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>

            <h3 class="sub-h">Ba khoảng trống nghiên cứu mà đề tài trực tiếp giải quyết</h3>
            ${(lo.gaps || []).map((gp) => `
              <div class="paper-block accent-forest">
                <span class="mono-anchor">${esc(gp.num)}</span>
                <p class="book-prose" style="margin:8px 0 8px;font-size:0.98rem;"><strong>Khoảng trống đã chỉ ra:</strong> ${proseText(gp.claim)}</p>
                <div class="apply-box" style="margin-bottom:0;"><strong>Cách đề tài NCKH 2027 đáp ứng:</strong> ${proseText(gp.response)}</div>
              </div>
            `).join("")}
            ${sourceJumpButtonsHtml(lo.source_refs)}
          </section>

          <!-- SECTION IV: OBJECTIVES & SCOPE -->
          <section class="book-section" id="sec-scope">
            <span class="mono-anchor">CS8b §12–13 · Khung mẫu 1.639 SV · 08 ngành</span>
            <h2 class="section-h">IV. Mục tiêu, Đối tượng &amp; Phạm vi nghiên cứu</h2>
            <div class="paper-block accent-forest">
              <div class="book-callout-tag">Mục tiêu chung (CS8b §12.1)</div>
              <p class="book-prose" style="margin:0;">${proseText(so.overall)}</p>
            </div>

            <h3 class="sub-h">Bốn mục tiêu cụ thể nối tiếp nhau (ND1 → ND4)</h3>
            <div class="q3-grid">
              ${(so.specific || []).map((sp, i) => `
                <div class="q3-row">
                  <div class="q3-num">${i + 1}</div>
                  <div>${proseText(sp)}</div>
                </div>
              `).join("")}
            </div>

            <h3 class="sub-h">Tách bạch 3 khái niệm: Đối tượng nghiên cứu · Đối tượng khảo sát · Đơn vị phân tích</h3>
            <div class="q3-grid">
              ${(so.distinctions_three || []).map((d3, i) => `
                <div class="q3-row">
                  <div class="q3-num">${i + 1}</div>
                  <div><strong>${esc(d3.role)}:</strong> ${proseText(d3.desc)}</div>
                </div>
              `).join("")}
            </div>

            <h3 class="sub-h">Ba chiều phạm vi nghiên cứu (CS8b §13.2)</h3>
            ${(so.scope_dims || []).map((sd) => `
              <div class="plain-box"><strong>${esc(sd.dim)}:</strong> ${proseText(sd.detail)}</div>
            `).join("")}

            <div class="book-callout amber">
              <span class="book-callout-tag">Vì sao chọn K23–K25 mà không khảo sát năm nhất K26?</span>
              <div>${proseText(so.why_k23_k25)}</div>
            </div>

            <div class="book-callout warn">
              <span class="book-callout-tag">Quy trình rút mẫu &amp; sàng lọc đối tượng (CS8b §14.2b)</span>
              <div>${proseText(so.cleaning_rule)}</div>
            </div>

            <h3 class="sub-h">Toàn cảnh khung chọn mẫu 08 ngành (N = 1.639 SV K23–K25 → Chỉ tiêu Hamilton n = 160)</h3>
            <div class="tbl-wrap">
              <table class="ed-table book-table">
                <thead><tr><th>STT</th><th>Ngành đào tạo</th><th class="num">Lớp K23–K25</th><th class="num">Sĩ số (Nₕ)</th><th class="num">Lớp rút (Chính / DP)</th><th class="num">Chỉ tiêu (nₕ)</th></tr></thead>
                <tbody>
                  ${(B.sampling || []).map((r) => `
                    <tr>
                      <td>${Number(r.stt)}</td>
                      <td><strong>${esc(r.major)}</strong> <span style="font-size:0.78rem;color:var(--ink-soft);">(${esc(r.code)})</span></td>
                      <td class="num tabular">${Number(r.classes_total)}</td>
                      <td class="num tabular">${Number(r.population)}</td>
                      <td class="num tabular">${Number(r.classes_main)} / ${Number(r.classes_backup)}</td>
                      <td class="num tabular"><strong>${Number(r.quota)}</strong></td>
                    </tr>
                  `).join("")}
                  <tr class="highlight-row">
                    <td>—</td>
                    <td><strong>Tổng cộng 08 ngành</strong></td>
                    <td class="num tabular">31</td>
                    <td class="num tabular">1.639</td>
                    <td class="num tabular">9 / 7</td>
                    <td class="num tabular">160</td>
                  </tr>
                </tbody>
              </table>
            </div>
            ${sourceJumpButtonsHtml(so.source_refs)}
          </section>

          <!-- SECTION V: 6 CORE CONCEPTS -->
          <section class="book-section" id="sec-concepts">
            <span class="mono-anchor">Giáo trình nền tảng từ con số 0</span>
            <h2 class="section-h">V. Bản đồ 6 khái niệm nền tảng NCKH chuyên sâu</h2>
            ${f.core_lessons.map((ls) => `
              <div class="paper-block" id="${esc(ls.id || "")}">
                <h3 class="sub-h" style="margin-top:0;font-size:1.08rem;">${esc(ls.title)}</h3>
                <div class="plain-box"><strong>Tóm tắt dễ hiểu nhất:</strong> ${proseText(ls.plain)}</div>
                ${(ls.paragraphs || []).map((p) => `<p class="book-prose" style="margin-top:10px;">${proseText(p)}</p>`).join("")}
                <div class="apply-box"><strong>Áp dụng trực tiếp vào đề tài nhóm mình:</strong> ${proseText(ls.in_ours)}</div>
                ${ls.distinction ? `
                  <div class="distinction-grid">
                    <div class="distinction-card">
                      <div class="book-callout-tag" style="color:var(--terra);">${esc(ls.distinction.left_title)}</div>
                      <p style="margin:0;font-size:0.9rem;">${proseText(ls.distinction.left_text)}</p>
                    </div>
                    <div class="distinction-card right">
                      <div class="book-callout-tag">${esc(ls.distinction.right_title)}</div>
                      <p style="margin:0;font-size:0.9rem;">${proseText(ls.distinction.right_text)}</p>
                    </div>
                  </div>
                ` : ""}
                <div class="book-callout" style="margin-bottom:4px;">
                  <span class="book-callout-tag">Căn cứ giáo trình &amp; Thuyết minh</span>
                  <div>${proseText(ls.academic)}</div>
                </div>
                ${sourceJumpButtonsHtml(ls.source_refs)}
              </div>
            `).join("")}

            <h3 class="sub-h">Quy trình 7 bước triển khai đề tài NCKH 2027 (Đang trình thiết kế tại QĐ 2835)</h3>
            <div class="lifecycle-strip">
              ${(f.lifecycle_steps || []).map((st) => `
                <div class="lifecycle-step">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                    <strong style="color:var(--forest);">Bước ${esc(st.step)}</strong>
                    <span class="mono-anchor">${esc(st.when)}</span>
                  </div>
                  <div style="font-weight:700;margin:6px 0 4px;">${esc(st.name)}</div>
                  <div style="font-size:0.84rem;color:var(--ink-muted);">${proseText(st.detail)}</div>
                </div>
              `).join("")}
            </div>
          </section>

          <!-- SECTION VI: SAUNDERS RESEARCH ONION -->
          <section class="book-section" id="sec-onion">
            <span class="mono-anchor">Công cụ diễn giải bổ sung ngoài 34 nguồn CS8b · Saunders, Lewis &amp; Thornhill (2023)</span>
            <h2 class="section-h">VI. Đọc thiết kế CS8b qua “Củ hành nghiên cứu” Saunders</h2>
            <p class="book-prose">Khung sáu lớp dưới đây là công cụ diễn giải bổ sung của sổ tay (Saunders, M. N. K., Lewis, P., &amp; Thornhill, A., 2023, <em>Research Methods for Business Students</em>, 9th ed., Pearson), <strong>không thuộc danh mục 34 tài liệu trong CS8b và không phải mô hình nghiên cứu chính thức của đề tài</strong> — các nhãn “thực chứng / diễn dịch” chỉ là cách đọc thiết kế định lượng của sổ tay.</p>
            <div class="onion-pill-strip no-print" role="group" aria-label="Chọn 6 lớp Củ hành nghiên cứu">
              ${f.onion_layers.map((ol) => `
                <button type="button" class="btn btn-sm ${ol.id === activeOnionId ? "active-tab" : ""}" data-onion-pill="${esc(ol.id)}">Lớp ${Number(ol.ring)}: ${esc(ol.name)}</button>
              `).join("")}
            </div>
            <div class="svg-frame" data-book-onion-wrap>${D.onionSvg(f.onion_layers, activeOnionId, { pickAttr: "data-book-onion-pick" })}</div>
            <div class="paper-block accent-forest" data-book-onion-detail aria-live="polite">${onionDetailHtml(layer)}</div>
          </section>

          <!-- SECTION VII: SPEAKING DISCIPLINE -->
          <section class="book-section" id="sec-discipline">
            <span class="mono-anchor">Kỷ luật khoa học &amp; Bảo vệ đề cương</span>
            <h2 class="section-h">VII. Kỷ luật phát ngôn: 5 cặp “Nên nói / Tránh nói”</h2>
            <p class="book-prose">Chỉ cần một câu lỡ miệng như “nhóm em chứng minh dùng ChatGPT làm tăng cơ hội việc làm” hay “câu đầu phiếu hỏi bạn đã từng dùng AI chưa”, phần trình bày có thể bị Hội đồng bắt bẻ ngay. Hãy nắm chắc 5 cặp ranh giới dưới đây:</p>
            ${(f.speaking_discipline || []).map((sd) => `
              <div class="speak-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
                  <strong>${esc(sd.topic)}</strong>
                  ${sd.source_ref ? `<button type="button" class="source-jump-btn no-print" data-open-cs8b="${esc(sd.source_ref.section_id)}">📖 ${esc(sd.source_ref.label)}</button>` : ""}
                </div>
                <div class="speak-pair-grid">
                  <div class="speak-say">
                    <span class="speak-badge">✓ Nên nói</span>
                    <div>${proseText(sd.say)}</div>
                  </div>
                  <div class="speak-avoid">
                    <span class="speak-badge">✕ Tránh nói</span>
                    <div>${proseText(sd.avoid)}</div>
                  </div>
                </div>
                <div style="font-size:0.86rem;color:var(--ink-muted);"><strong>Lý do phương pháp:</strong> ${proseText(sd.why)}</div>
              </div>
            `).join("")}
          </section>

          <!-- SECTION VIII: PRACTICE SCENARIOS & 45S RETELL -->
          <section class="book-section" id="sec-practice">
            <span class="mono-anchor">Thực hành ngay sau khi đọc xong Bài 1</span>
            <h2 class="section-h">VIII. Luyện tập phản xạ &amp; Tự kể đề tài trong 45 giây</h2>
            <p class="book-prose">Trước khi chuyển sang Bài 2, hãy tự trả lời bằng lời nói của chính bạn 4 tình huống ngắn dưới đây (theo nhịp <strong>Trả lời thẳng → Dẫn căn cứ CS8b → Chốt giới hạn</strong>), rồi kiểm tra bằng đồng hồ 45 giây.</p>

            ${(f.practice_scenarios || []).map((ps) => `
              <div class="practice-card">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong style="color:var(--forest);">${esc(ps.title)}</strong>
                  <span class="mono-anchor">⏱ ~${Number(ps.seconds)} giây</span>
                </div>
                <p style="margin:8px 0 6px;">${proseText(ps.prompt)}</p>
                <div style="font-size:0.85rem;color:var(--amber);margin-bottom:8px;"><strong>Gợi ý sườn ý:</strong> ${proseText(ps.hint)}</div>
                <details class="academic-details">
                  <summary>Mở câu trả lời mẫu (chỉ mở sau khi bạn tự nói xong) ▾</summary>
                  <div class="quote-box" style="margin-top:8px;">${proseText(ps.model_answer)}</div>
                  ${ps.source_ref ? sourceJumpButtonsHtml([ps.source_ref]) : ""}
                </details>
              </div>
            `).join("")}

            <h3 class="sub-h">Đồng hồ tự kể tổng quan đề tài trong 45 giây</h3>
            ${retellWidgetHtml("book")}
          </section>
        </article>
      `;
    }

    el.innerHTML = `
      <div class="ch1-shell">
        ${lessonKickerHtml("ch1")}
        <h1 class="chapter-title">Bài 1 · Nhóm mình đang nghiên cứu điều gì?</h1>
        ${lessonGoalBoxHtml("ch1")}
        <details class="ch1-summary-card" aria-label="Tóm tắt Bài 1">
          <summary class="ch1-summary-head">
            <span class="ch1-summary-title-wrap">
              <strong>Tóm tắt Bài 1</strong>
              <span class="mono-anchor">Theo CS8b · 19/12/2026</span>
            </span>
            <span class="ch1-summary-chevron" aria-hidden="true">▾</span>
          </summary>
          <ul class="ch1-summary-list">
            <li><strong>Đề tài làm gì?</strong> Kiểm tra mức độ liên hệ giữa <strong>4 năng lực sử dụng GenAI</strong> (<code>NA</code>, <code>PLS</code>, <code>AL</code>, <code>CT</code> — 16 mục <code>GenAI-LLs</code>) với <strong>khả năng thích ứng nghề nghiệp</strong> (<code>CA</code> — 12 mục <code>CAAS-SF</code>) của sinh viên Khoa Kinh tế, ĐHTN.</li>
            <li><strong>Hỏi ai &amp; bao nhiêu người?</strong> Khung chọn mẫu gồm <strong>1.639 sinh viên (31 lớp) K23–K25</strong> thuộc 08 ngành trước sàng lọc; phân bổ chỉ tiêu 160 phiếu theo sĩ số tám ngành bằng Hamilton, mục tiêu <strong>ít nhất 160 phiếu hợp lệ</strong> (không loại phiếu hợp lệ vượt chỉ tiêu), thử riêng với 30 sinh viên.</li>
            <li><strong>Phân tích ra sao?</strong> IBM SPSS Statistics 26.0 qua 3 chặng: <strong>Cronbach's Alpha (mốc tham khảo α ≥ 0,70) → EFA riêng từng thang khi dữ liệu phù hợp (PAF + Promax) → hồi quy OLS 2 khối</strong> (Khối 1 điều chỉnh Giới tính, Khóa, Ngành, GPA hệ 4). Chỉ ước lượng hồi quy khi dữ liệu đáp ứng điều kiện; không mặc định báo giá trị p hoặc khoảng tin cậy 95%; không suy diễn nhân quả.</li>
            <li><strong>Đầu ra &amp; mốc chốt:</strong> Thực hiện <strong>12 tháng (01–12/2027)</strong>, kinh phí <strong>15.000.000 đồng</strong> (100% nguồn Trường); dự kiến nộp <strong>01 Báo cáo tổng kết</strong> cho Nhà trường và bàn giao <strong>01 Báo cáo khuyến nghị</strong> cho Khoa Kinh tế, gửi Phòng Công tác Sinh viên tham khảo (báo cáo cũng là tài liệu tham khảo cho Nhà trường; Bộ môn Quản trị Kinh doanh có thể sử dụng kết quả tổng hợp làm tài liệu minh họa trong giảng dạy).</li>
          </ul>
        </details>
        ${glossStripHtml(["NCKH", "CCT", "SCCT", "NA", "PLS", "AL", "CT", "CA", "CAAS-SF", "GenAI-LLs"])}

        ${hasVisual ? `
          <div class="ch1-tabs no-print" role="tablist" aria-label="Chế độ học Bài 1">
            <button type="button" class="ch1-tab ${ch1Tab === "visual" ? "active" : ""}" id="ch1-tab-visual" role="tab" aria-controls="ch1-panel-visual" aria-selected="${ch1Tab === "visual"}" tabindex="${ch1Tab === "visual" ? 0 : -1}" data-ch1-tab="visual">
              <span class="ch1-tab-title">Tổng quan trực quan</span>
              <span class="ch1-tab-badge">7 mục</span>
            </button>
            <button type="button" class="ch1-tab ${ch1Tab === "book" ? "active" : ""}" id="ch1-tab-book" role="tab" aria-controls="ch1-panel-book" aria-selected="${ch1Tab === "book"}" tabindex="${ch1Tab === "book" ? 0 : -1}" data-ch1-tab="book">
              <span class="ch1-tab-title">Nội dung chi tiết</span>
              <span class="ch1-tab-badge">8 mục</span>
            </button>
          </div>
          <section class="ch1-panel" id="ch1-panel-visual" role="tabpanel" aria-labelledby="ch1-tab-visual" ${ch1Tab !== "visual" ? "hidden" : ""}>
            ${renderVisualPanelHtml()}
          </section>
          <section class="ch1-panel" id="ch1-panel-book" role="tabpanel" aria-labelledby="ch1-tab-book" ${ch1Tab !== "book" ? "hidden" : ""}>
            ${renderBookPanelHtml()}
          </section>
        ` : renderBookPanelHtml()}
      </div>
    `;

    function openBookFromSource(secId, sourceEl, override) {
      let fromId = override?.fromId || null;
      let fromLabel = override?.fromLabel || "";
      if (!fromId && sourceEl) {
        const sec = sourceEl.closest("section[id^='vis-']");
        if (sec) {
          fromId = sec.id;
          fromLabel = sec.querySelector(".mono-anchor")?.textContent?.trim() || "";
        }
      }
      switchCh1Tab("book", { scrollToId: secId, fromId, fromLabel });
    }

    function switchCh1Tab(nextTab, opts) {
      if (!hasVisual) return;
      const targetTab = nextTab === "book" ? "book" : "visual";
      const changed = targetTab !== ch1Tab;
      if (changed) {
        scrollMemo[`ch1:${ch1Tab}`] = Math.round(window.scrollY || 0);
        if (opts && opts.scrollToId) {
          pushNavSnapshot();
          try {
            window.history.pushState({ nckhNav: true, chId: "ch1", ch1Tab: targetTab }, "", "#ch1");
          } catch (_) {}
        }
      }
      ch1Tab = targetTab;
      const tabs = el.querySelectorAll("[data-ch1-tab]");
      tabs.forEach((t) => {
        const isAct = t.getAttribute("data-ch1-tab") === ch1Tab;
        t.classList.toggle("active", isAct);
        t.setAttribute("aria-selected", String(isAct));
        t.setAttribute("tabindex", isAct ? "0" : "-1");
      });
      const pVis = el.querySelector("#ch1-panel-visual");
      const pBook = el.querySelector("#ch1-panel-book");
      if (pVis) pVis.hidden = ch1Tab !== "visual";
      if (pBook) pBook.hidden = ch1Tab !== "book";
      if (opts && opts.focusTab) {
        const activeTabBtn = el.querySelector(`[data-ch1-tab="${ch1Tab}"]`);
        if (activeTabBtn) activeTabBtn.focus();
      }
      if (opts && opts.scrollToId) {
        const target = document.getElementById(opts.scrollToId);
        if (target && targetTab === "book") {
          el.querySelectorAll(".book-section.is-book-spotlight").forEach((s) => s.classList.remove("is-book-spotlight"));
          el.querySelectorAll(".book-spotlight-bar").forEach((b) => b.remove());
          el.querySelectorAll(".book-toc-btn.is-active").forEach((b) => b.classList.remove("is-active"));
          target.classList.add("is-book-spotlight");
          const tocBtn = el.querySelector(`.book-toc-btn[data-ch1-jump="${opts.scrollToId}"]`);
          if (tocBtn) tocBtn.classList.add("is-active");
          const bar = document.createElement("div");
          bar.className = "book-spotlight-bar no-print";
          const shortFrom = opts.fromLabel ? opts.fromLabel.split("·")[0].trim() : "Tab 1";
          const labelTxt = opts.fromLabel ? `Đang xem đoạn tương ứng từ ${opts.fromLabel}` : "Đang xem đoạn vừa chọn";
          bar.innerHTML = `
            <span class="book-spotlight-msg"><i class="book-spotlight-dot" aria-hidden="true"></i>${esc(labelTxt)}</span>
            <span class="book-spotlight-actions">
              ${opts.fromId ? `<button type="button" class="book-spotlight-back">← Quay lại ${esc(shortFrom)}</button>` : ""}
              <button type="button" class="book-spotlight-close" aria-label="Bỏ đánh dấu">✕</button>
            </span>`;
          target.prepend(bar);
          const backBtn = bar.querySelector(".book-spotlight-back");
          if (backBtn) {
            backBtn.addEventListener("click", () => {
              switchCh1Tab("visual", { scrollToId: opts.fromId });
            });
          }
          bar.querySelector(".book-spotlight-close").addEventListener("click", () => {
            target.classList.remove("is-book-spotlight");
            bar.remove();
            if (tocBtn) tocBtn.classList.remove("is-active");
          });
        }
        if (target) {
          target.scrollIntoView({ behavior: "instant", block: "start" });
          if (targetTab === "visual") {
            target.classList.remove("is-vis-return");
            void target.offsetWidth;
            target.classList.add("is-vis-return");
            window.setTimeout(() => target.classList.remove("is-vis-return"), 1400);
          }
          const heading = target.querySelector("h2, h3");
          if (heading) {
            heading.setAttribute("tabindex", "-1");
            heading.focus({ preventScroll: true });
          }
        }
      } else if (changed && !opts?.keepScroll) {
        const savedY = scrollMemo[`ch1:${ch1Tab}`];
        window.scrollTo({ top: Number.isFinite(savedY) ? savedY : 0, behavior: "instant" });
      }
      refreshUtilityAndDock();
      updateReadBar();
      if (ch1Tab === "visual" && typeof redrawAllCh1Connectors === "function") {
        requestAnimationFrame(redrawAllCh1Connectors);
      }
    }

    let redrawAllCh1Connectors = null;

    const tabBtns = Array.from(el.querySelectorAll("[data-ch1-tab]"));
    tabBtns.forEach((btn, idx) => {
      btn.addEventListener("click", () => switchCh1Tab(btn.getAttribute("data-ch1-tab")));
      btn.addEventListener("keydown", (e) => {
        if (!tabBtns.length) return;
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabBtns.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabBtns.length) % tabBtns.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = tabBtns.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          switchCh1Tab(tabBtns[nextIdx].getAttribute("data-ch1-tab"), { focusTab: true });
        }
      });
    });

    el.querySelectorAll("[data-open-book-sec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openBookFromSource(btn.getAttribute("data-open-book-sec"), btn);
      });
    });

    el.querySelectorAll("[data-ch1-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.getAttribute("data-ch1-jump"));
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    bindSourceJumps(el);

    function refocusSvgNode(wrap, attr, val) {
      if (!wrap) return;
      const node = wrap.querySelector(`[${attr}="${val}"]`);
      if (node) node.focus({ preventScroll: true });
    }

    function bindInteractiveSvg(wrap, attr, onPick) {
      if (!wrap) return;
      wrap.querySelectorAll(`[${attr}]`).forEach((node) => {
        const run = (viaKeyboard) => onPick(node.getAttribute(attr), viaKeyboard);
        node.addEventListener("click", () => run(false));
        node.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); run(true); }
        });
      });
    }

    if (hasVisual) {
      function syncDockPanels(root, attr, activeKey) {
        if (!root) return;
        root.querySelectorAll(`[${attr}]`).forEach((panel) => {
          const isSel = panel.getAttribute(attr) === activeKey;
          panel.classList.toggle("is-active", isSel);
          panel.setAttribute("aria-hidden", String(!isSel));
          panel.inert = !isSel;
        });
      }

      el.querySelectorAll("[data-kpi-pick]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = btn.getAttribute("data-kpi-pick");
          const pop = document.getElementById("kpiPopover");
          if (pop && pop.classList.contains("open") && ch1KpiOpen === id) {
            closeKpiPopover(true);
          } else {
            openKpiPopover(id, btn);
          }
        });
      });

      // Story Hybrid Flow + Docked Detail interactive controller
      const storySection = el.querySelector("#vis-story");
      const storyFlow = storySection ? storySection.querySelector("[data-story-flow]") : null;
      const storySvg = storySection ? storySection.querySelector("[data-story-svg]") : null;
      const storyButtons = storySection ? Array.from(storySection.querySelectorAll("[data-story-key]")) : [];
      const storyPanels = storySection ? Array.from(storySection.querySelectorAll("[data-story-panel]")) : [];
      const skillIds = vc.story.examples.map((x) => x.id);
      let lastStorySkill = skillIds.includes(ch1StoryPick) ? ch1StoryPick : skillIds[0];

      function selectStory(nextKey, focusNode) {
        if (!storySection || !storyButtons.some((b) => b.getAttribute("data-story-key") === nextKey)) return;
        ch1StoryPick = nextKey;
        if (nextKey !== "CA") lastStorySkill = nextKey;
        storySection.setAttribute("data-active", nextKey);
        storyButtons.forEach((btn) => {
          const isSel = btn.getAttribute("data-story-key") === nextKey;
          btn.setAttribute("aria-pressed", String(isSel));
          if (isSel && focusNode) btn.focus();
        });
        storyPanels.forEach((panel) => {
          const isSel = panel.getAttribute("data-story-panel") === nextKey;
          panel.classList.toggle("is-active", isSel);
          panel.setAttribute("aria-hidden", String(!isSel));
          panel.inert = !isSel;
        });
      }

      storyButtons.forEach((btn) => {
        const key = btn.getAttribute("data-story-key");
        btn.addEventListener("click", () => selectStory(key, false));
        btn.addEventListener("keydown", (e) => {
          if (key === "CA") {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              selectStory(lastStorySkill || skillIds[0], true);
            }
            return;
          }
          const idx = skillIds.indexOf(key);
          if (idx < 0) return;
          let targetKey = null;
          if (e.key === "ArrowDown") targetKey = skillIds[(idx + 1) % skillIds.length];
          else if (e.key === "ArrowUp") targetKey = skillIds[(idx - 1 + skillIds.length) % skillIds.length];
          else if (e.key === "ArrowRight") targetKey = "CA";
          else if (e.key === "Home") targetKey = skillIds[0];
          else if (e.key === "End") targetKey = skillIds[skillIds.length - 1];
          if (targetKey) {
            e.preventDefault();
            selectStory(targetKey, true);
          }
        });
      });

      function roundedBusPath(sx, sy, busX, ty, tx) {
        const dy = ty - sy;
        if (Math.abs(dy) < 2) return `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
        const dir = dy > 0 ? 1 : -1;
        const r = Math.min(8, Math.abs(dy) / 2, Math.abs(busX - sx) / 2, Math.abs(tx - busX) / 2);
        return [
          `M ${sx.toFixed(1)} ${sy.toFixed(1)}`,
          `L ${(busX - r).toFixed(1)} ${sy.toFixed(1)}`,
          `Q ${busX.toFixed(1)} ${sy.toFixed(1)} ${busX.toFixed(1)} ${(sy + dir * r).toFixed(1)}`,
          `L ${busX.toFixed(1)} ${(ty - dir * r).toFixed(1)}`,
          `Q ${busX.toFixed(1)} ${ty.toFixed(1)} ${(busX + r).toFixed(1)} ${ty.toFixed(1)}`,
          `L ${tx.toFixed(1)} ${ty.toFixed(1)}`,
        ].join(" ");
      }

      function drawStoryConnectors() {
        if (!storyFlow || !storySvg || !storyFlow.isConnected) return;
        const fr = storyFlow.getBoundingClientRect();
        if (fr.width < 10 || fr.height < 10) return;
        const rel = (sel) => {
          const node = storyFlow.querySelector(`[data-flow-anchor="${sel}"]`);
          if (!node) return null;
          const r = node.getBoundingClientRect();
          return {
            l: r.left - fr.left,
            r: r.right - fr.left,
            t: r.top - fr.top,
            b: r.bottom - fr.top,
            cy: r.top - fr.top + r.height / 2,
            h: r.height,
          };
        };
        const sv1 = rel("sv1");
        const sv2 = rel("sv2");
        const ca = rel("CA");
        const sks = skillIds.map((id) => ({ id, box: rel(id) })).filter((x) => x.box);
        if (!sv1 || !sv2 || !ca || sks.length === 0) return;

        // Only draw left-to-right overlay when laid out in 3 columns
        if (ca.l <= sks[0].box.r + 4 || sks[0].box.l <= sv1.r + 4) {
          storySvg.innerHTML = "";
          return;
        }

        const w = fr.width;
        const h = fr.height;
        storySvg.setAttribute("viewBox", `0 0 ${w.toFixed(1)} ${h.toFixed(1)}`);

        const busX = (Math.max(sv1.r, sv2.r) + sks[0].box.l) / 2;
        const allYs = [sv1.cy, sv2.cy, ...sks.map((x) => x.box.cy)];
        const minY = Math.min(...allYs);
        const maxY = Math.max(...allYs);

        const basePaths = [
          `<line class="conn-base conn-sv1-base" x1="${sv1.r.toFixed(1)}" y1="${sv1.cy.toFixed(1)}" x2="${busX.toFixed(1)}" y2="${sv1.cy.toFixed(1)}"/>`,
          `<line class="conn-base conn-sv2-base" x1="${sv2.r.toFixed(1)}" y1="${sv2.cy.toFixed(1)}" x2="${busX.toFixed(1)}" y2="${sv2.cy.toFixed(1)}"/>`,
          `<line class="conn-base conn-spine-base" x1="${busX.toFixed(1)}" y1="${minY.toFixed(1)}" x2="${busX.toFixed(1)}" y2="${maxY.toFixed(1)}"/>`,
          ...sks.map(({ id, box }) => `<line class="conn-base conn-skill-base" data-branch="${esc(id)}" x1="${busX.toFixed(1)}" y1="${box.cy.toFixed(1)}" x2="${(box.l - 2).toFixed(1)}" y2="${box.cy.toFixed(1)}" marker-end="url(#sc-arr-dim)"/>`),
        ].join("");

        const activeLeftPaths = sks.map(({ id, box }) => {
          const d1 = roundedBusPath(sv1.r, sv1.cy, busX, box.cy, box.l - 2);
          const d2 = roundedBusPath(sv2.r, sv2.cy, busX, box.cy, box.l - 2);
          return `
            <path class="conn-active conn-sv1-branch" data-branch="${esc(id)}" d="${d1}" marker-end="url(#sc-arr-terra)"/>
            <path class="conn-active conn-sv2-branch" data-branch="${esc(id)}" d="${d2}" marker-end="url(#sc-arr-forest)"/>`;
        }).join("");

        const caCount = sks.length;
        const rightPaths = sks.map(({ id, box }, i) => {
          const x1 = box.r;
          const y1 = box.cy;
          const x2 = ca.l - 2;
          const frac = caCount === 1 ? 0.5 : (0.20 + (0.60 * i) / (caCount - 1));
          const y2 = ca.t + ca.h * frac;
          const cpx = (x2 - x1) * 0.52;
          const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + cpx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - cpx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          return `<path class="conn-ca-out" data-branch="${esc(id)}" d="${d}" marker-end="url(#sc-arr-dim)"/>`;
        }).join("");

        storySvg.innerHTML = `
          <defs>
            <marker id="sc-arr-dim" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#B8B0A0"/>
            </marker>
            <marker id="sc-arr-terra" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#8A3E28"/>
            </marker>
            <marker id="sc-arr-forest" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#244A3A"/>
            </marker>
            <marker id="sc-arr-amber" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#75530F"/>
            </marker>
          </defs>
          <g class="conn-layer-base">${basePaths}</g>
          <g class="conn-layer-active">${activeLeftPaths}</g>
          <g class="conn-layer-ca">${rightPaths}</g>`;
      }

      // Title anatomy interactive radio + zero-jump live diff + stepper
      const titleBlock = el.querySelector("#vis-title");
      if (titleBlock) {
        const titleSegOrder = vc.title_check.segments.map((s) => s.id);
        const titleStepLabel = titleBlock.querySelector("[data-title-step-label]");
        function syncTitleSelection(nextId) {
          if (!titleSegOrder.includes(nextId)) return;
          ch1TitlePick = nextId;
          titleBlock.setAttribute("data-active", nextId);
          titleBlock.querySelectorAll(".title-chip, .title-anatomy-card, .title-span").forEach((node) => {
            node.classList.toggle("is-active", node.getAttribute("data-title-key") === nextId);
          });
          const radio = titleBlock.querySelector(`input[name="ch1-title-seg"][value="${CSS.escape(nextId)}"]`);
          if (radio && !radio.checked) radio.checked = true;
          syncDockPanels(titleBlock, "data-title-panel", nextId);
          if (titleStepLabel) {
            const idx = titleSegOrder.indexOf(nextId);
            titleStepLabel.textContent = `Cụm ${idx + 1} / ${titleSegOrder.length}`;
          }
        }
        titleBlock.querySelectorAll('input[name="ch1-title-seg"]').forEach((radio) => {
          radio.addEventListener("change", () => {
            if (radio.checked) syncTitleSelection(radio.value);
          });
        });
        titleBlock.querySelectorAll("[data-title-step]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const delta = Number(btn.getAttribute("data-title-step")) || 0;
            const curIdx = Math.max(0, titleSegOrder.indexOf(ch1TitlePick));
            const nextIdx = (curIdx + delta + titleSegOrder.length) % titleSegOrder.length;
            syncTitleSelection(titleSegOrder[nextIdx]);
          });
        });
        titleBlock.querySelectorAll("[data-title-diff-mode]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const nextMode = btn.getAttribute("data-title-diff-mode") === "on" ? "on" : "off";
            ch1TitleDiffOpen = nextMode === "on";
            titleBlock.setAttribute("data-diff", nextMode);
            titleBlock.querySelectorAll("[data-title-diff-mode]").forEach((mBtn) => {
              const isAct = mBtn.getAttribute("data-title-diff-mode") === nextMode;
              mBtn.classList.toggle("is-active", isAct);
              mBtn.setAttribute("aria-pressed", String(isAct));
            });
            syncDockPanels(titleBlock, "data-title-view", nextMode);
          });
        });
      }

      // Mục 4: 3 Mini-Graphics (Ghép · Tách · Đo sớm) + Evidence Dock
      const gapSection = el.querySelector("#vis-gaps");
      const gapIds = vc.gaps.map((g) => g.id);

      function syncGapSelection(nextId) {
        if (!gapSection || !gapIds.includes(nextId)) return;
        ch1GapPick = nextId;
        gapSection.setAttribute("data-active", nextId);
        gapSection.querySelectorAll(".gap-fig").forEach((fig) => {
          fig.classList.toggle("is-active", fig.getAttribute("data-gap-key") === nextId);
        });
        syncDockPanels(gapSection, "data-gap-panel", nextId);
      }

      if (gapSection) {
        gapSection.querySelectorAll('input[name="ch1-gap-pick"]').forEach((radio) => {
          radio.addEventListener("change", () => {
            if (radio.checked) syncGapSelection(radio.value);
          });
        });
      }

      // Mục 5: 4-Variable Map Hybrid Flow + 12-Month Timeline + SPSS 3-Gate Stepper
      const vmSection = el.querySelector("#vis-varmap");
      const vmFlow = vmSection ? vmSection.querySelector("[data-varmap-flow]") : null;
      const vmSvg = vmSection ? vmSection.querySelector("[data-varmap-svg]") : null;
      const vmXIds = vc.model.x.map((x) => x.id);
      const vmAllIds = vmXIds.concat(["CA", "CTRL"]);
      let lastVarX = vmXIds.includes(ch1VarPick) ? ch1VarPick : vmXIds[0];

      function selectVarMap(nextId, focusNode) {
        if (!vmSection || !vmAllIds.includes(nextId)) return;
        ch1VarPick = nextId;
        if (vmXIds.includes(nextId)) lastVarX = nextId;
        vmSection.setAttribute("data-active", nextId);
        vmSection.querySelectorAll("[data-varmap-key]").forEach((btn) => {
          const isSel = btn.getAttribute("data-varmap-key") === nextId;
          btn.classList.toggle("is-active", isSel);
          btn.setAttribute("aria-selected", String(isSel));
          btn.setAttribute("tabindex", isSel ? "0" : "-1");
          if (isSel && focusNode) btn.focus();
        });
        syncDockPanels(vmSection, "data-varmap-panel", nextId);
      }

      if (vmSection) {
        vmSection.querySelectorAll("[data-varmap-key]").forEach((btn) => {
          const key = btn.getAttribute("data-varmap-key");
          btn.addEventListener("click", () => selectVarMap(key, false));
          btn.addEventListener("keydown", (e) => {
            const isNarrow = window.innerWidth <= 720;
            const linearIdx = vmAllIds.indexOf(key);
            if (e.key === "Home") { e.preventDefault(); selectVarMap(vmAllIds[0], true); return; }
            if (e.key === "End") { e.preventDefault(); selectVarMap(vmAllIds[vmAllIds.length - 1], true); return; }
            if (isNarrow && linearIdx >= 0) {
              if (e.key === "ArrowDown" || e.key === "ArrowRight") {
                e.preventDefault();
                selectVarMap(vmAllIds[(linearIdx + 1) % vmAllIds.length], true);
              } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
                e.preventDefault();
                selectVarMap(vmAllIds[(linearIdx - 1 + vmAllIds.length) % vmAllIds.length], true);
              }
              return;
            }
            if (key === "CA") {
              if (e.key === "ArrowLeft") { e.preventDefault(); selectVarMap(lastVarX || vmXIds[0], true); }
              else if (e.key === "ArrowDown") { e.preventDefault(); selectVarMap("CTRL", true); }
              else if (e.key === "ArrowUp") { e.preventDefault(); selectVarMap(vmXIds[0], true); }
              return;
            }
            if (key === "CTRL") {
              if (e.key === "ArrowUp") { e.preventDefault(); selectVarMap(lastVarX || vmXIds[vmXIds.length - 1], true); }
              else if (e.key === "ArrowRight") { e.preventDefault(); selectVarMap("CA", true); }
              else if (e.key === "ArrowDown") { e.preventDefault(); selectVarMap(vmXIds[0], true); }
              return;
            }
            const idx = vmXIds.indexOf(key);
            if (idx < 0) return;
            let nextKey = null;
            if (e.key === "ArrowDown") nextKey = idx < vmXIds.length - 1 ? vmXIds[idx + 1] : "CTRL";
            else if (e.key === "ArrowUp") nextKey = idx > 0 ? vmXIds[idx - 1] : "CTRL";
            else if (e.key === "ArrowRight") nextKey = "CA";
            if (nextKey) { e.preventDefault(); selectVarMap(nextKey, true); }
          });
        });
      }

      function drawVarMapConnectors() {
        if (!vmFlow || !vmSvg || !vmFlow.isConnected) return;
        const fr = vmFlow.getBoundingClientRect();
        if (fr.width < 10 || fr.height < 10) return;
        const rel = (sel) => {
          const node = vmFlow.querySelector(`[data-varmap-anchor="${sel}"]`);
          if (!node) return null;
          const r = node.getBoundingClientRect();
          return {
            l: r.left - fr.left,
            r: r.right - fr.left,
            t: r.top - fr.top,
            b: r.bottom - fr.top,
            cy: r.top - fr.top + r.height / 2,
            h: r.height,
          };
        };
        const ca = rel("CA");
        const xs = vmXIds.map((id) => ({ id, box: rel(id) })).filter((x) => x.box);
        if (!ca || xs.length === 0 || ca.l <= xs[0].box.r + 12) {
          vmSvg.innerHTML = "";
          return;
        }
        vmSvg.setAttribute("viewBox", `0 0 ${fr.width.toFixed(1)} ${fr.height.toFixed(1)}`);
        const count = xs.length;
        const xPaths = xs.map(({ id, box }, i) => {
          const x1 = box.r + 2;
          const y1 = box.cy;
          const x2 = ca.l - 4;
          const frac = count === 1 ? 0.5 : (0.18 + (0.64 * i) / (count - 1));
          const y2 = ca.t + ca.h * frac;
          const cpx = (x2 - x1) * 0.52;
          const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + cpx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - cpx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
          return `<path class="varmap-conn-x" data-varmap-branch="${esc(id)}" d="${d}" marker-end="url(#vm-arr-dim)"/>`;
        }).join("");
        vmSvg.innerHTML = `
          <defs>
            <marker id="vm-arr-dim" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--ink-soft)"/>
            </marker>
            <marker id="vm-arr-forest" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--forest)"/>
            </marker>
            <marker id="vm-arr-amber" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--forest)"/>
            </marker>
          </defs>
          ${xPaths}`;
      }

      // Mục 5b & 5c: Timeline & SPSS Zero-Jump Tablist/Tabpanel Pipelines
      function bindSimpleDock(rootId, btnAttr, panelAttr, ids, setState, onAfterSelect) {
        const root = el.querySelector(rootId);
        if (!root) return;
        function selectStep(nextId, focusBtn) {
          if (!ids.includes(nextId)) return;
          setState(nextId);
          root.setAttribute("data-active", nextId);
          root.querySelectorAll(`[${btnAttr}]`).forEach((btn) => {
            const isSel = btn.getAttribute(btnAttr) === nextId;
            btn.classList.toggle("is-open", isSel);
            btn.setAttribute("aria-selected", String(isSel));
            btn.setAttribute("tabindex", isSel ? "0" : "-1");
            if (isSel && focusBtn) btn.focus();
          });
          syncDockPanels(root, panelAttr, nextId);
          if (onAfterSelect) onAfterSelect(root, nextId);
        }
        root.querySelectorAll(`[${btnAttr}]`).forEach((btn) => {
          const id = btn.getAttribute(btnAttr);
          btn.addEventListener("click", () => selectStep(id, false));
          btn.addEventListener("keydown", (e) => {
            const idx = ids.indexOf(id);
            if (idx < 0) return;
            if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); selectStep(ids[(idx + 1) % ids.length], true); }
            else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); selectStep(ids[(idx - 1 + ids.length) % ids.length], true); }
            else if (e.key === "Home") { e.preventDefault(); selectStep(ids[0], true); }
            else if (e.key === "End") { e.preventDefault(); selectStep(ids[ids.length - 1], true); }
          });
        });
      }
      bindSimpleDock("#vis-timeline", "data-time-key", "data-time-panel", vc.timeline.map((t) => t.id), (v) => { ch1TimeOpen = v; });
      bindSimpleDock("#vis-spss", "data-spss-key", "data-spss-panel", vc.spss_steps.map((s) => s.id), (v) => { ch1SpssOpen = v; });

      // Mục 7: Speaking Discipline Self-Test Toggle (in-place, zero height jump, zero timer reset)
      const speakSection = el.querySelector("#vis-speak");
      if (speakSection) {
        const selfTestBtn = speakSection.querySelector("[data-speak-selftest]");
        const toolbar = speakSection.querySelector(".speak-toolbar");
        const bulkBtn = toolbar.querySelector("[data-speak-bulk]");
        const openCount = toolbar.querySelector("[data-speak-count]");
        const progress = toolbar.querySelector("[data-speak-progress]");
        const rows = Array.from(speakSection.querySelectorAll("[data-speak-row]"));

        function syncSpeakWorkbench() {
          let opened = 0;
          rows.forEach((row) => {
            const showAnswer = !ch1SpeakSelfTest || row.dataset.revealed === "true";
            const answer = row.querySelector(".speak-answer-text");
            const mask = row.querySelector(".speak-answer-mask");
            [[answer, !showAnswer], [mask, showAnswer]].forEach(([node, hidden]) => {
              node.inert = hidden;
              node.setAttribute("aria-hidden", String(hidden));
            });
            if (showAnswer) opened++;
          });
          openCount.textContent = `${opened}/${rows.length}`;
          progress.value = opened;
          toolbar.dataset.allOpen = String(opened === rows.length);
          bulkBtn.disabled = !ch1SpeakSelfTest;
        }

        selfTestBtn.addEventListener("click", () => {
          ch1SpeakSelfTest = !ch1SpeakSelfTest;
          speakSection.dataset.selftest = ch1SpeakSelfTest ? "on" : "off";
          selfTestBtn.setAttribute("aria-pressed", String(ch1SpeakSelfTest));
          rows.forEach((row) => { row.dataset.revealed = "false"; });
          syncSpeakWorkbench();
        });
        bulkBtn.addEventListener("click", () => {
          const revealAll = toolbar.dataset.allOpen !== "true";
          rows.forEach((row) => { row.dataset.revealed = String(revealAll); });
          syncSpeakWorkbench();
        });
        rows.forEach((row) => {
          row.querySelector("[data-speak-peek]").addEventListener("click", () => {
            row.dataset.revealed = "true";
            syncSpeakWorkbench();
            row.querySelector(".speak-answer-text").focus({ preventScroll: true });
          });
        });
      }

      // Unified connector redraw across Mục 2, 4, 5 (safe on tab switch, resize, fonts ready)
      let connectorRaf = 0;
      redrawAllCh1Connectors = () => {
        if (connectorRaf) cancelAnimationFrame(connectorRaf);
        connectorRaf = requestAnimationFrame(() => {
          connectorRaf = 0;
          drawStoryConnectors();
          drawVarMapConnectors();
        });
      };
      redrawAllCh1Connectors();
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => redrawAllCh1Connectors());
      }
      if (typeof ResizeObserver !== "undefined") {
        if (window._nckhStoryResizeObs) {
          try { window._nckhStoryResizeObs.disconnect(); } catch (_) {}
        }
        const obs = new ResizeObserver(() => redrawAllCh1Connectors());
        [storyFlow, vmFlow].forEach((node) => { if (node) obs.observe(node); });
        window._nckhStoryResizeObs = obs;
      }
    }

    function selectOnion(nextId, srcAttr, viaKeyboard) {
      activeOnionId = nextId;
      const chosen = f.onion_layers.find((x) => x.id === activeOnionId) || f.onion_layers[0];
      const bookWrap = el.querySelector("[data-book-onion-wrap]");
      const bookDet = el.querySelector("[data-book-onion-detail]");
      if (bookWrap) {
        bookWrap.innerHTML = D.onionSvg(f.onion_layers, activeOnionId, { pickAttr: "data-book-onion-pick" });
        bindInteractiveSvg(bookWrap, "data-book-onion-pick", (id, kb) => selectOnion(id, "data-book-onion-pick", kb));
        if (viaKeyboard && srcAttr === "data-book-onion-pick") refocusSvgNode(bookWrap, "data-book-onion-pick", activeOnionId);
      }
      if (bookDet) bookDet.innerHTML = onionDetailHtml(chosen);

      const visSection = el.querySelector("#vis-onion");
      if (visSection) {
        visSection.setAttribute("data-active", activeOnionId);
        visSection.querySelectorAll("[data-onion-panel]").forEach((panel) => {
          const isSel = panel.getAttribute("data-onion-panel") === activeOnionId;
          panel.classList.toggle("is-active", isSel);
          panel.setAttribute("aria-hidden", String(!isSel));
          panel.inert = !isSel;
        });
        visSection.querySelectorAll('input[name="ch1-onion-pick"]').forEach((radio) => {
          radio.checked = radio.value === activeOnionId;
        });
        visSection.querySelectorAll("[data-vis-onion-item]").forEach((item) => {
          item.classList.toggle("is-active", item.getAttribute("data-vis-onion-item") === activeOnionId);
        });
        visSection.querySelectorAll("[data-vis-onion-ring]").forEach((ring) => {
          ring.classList.toggle("is-active", ring.getAttribute("data-vis-onion-ring") === activeOnionId);
        });
        visSection.querySelectorAll("[data-vis-onion-numbg]").forEach((bg) => {
          bg.classList.toggle("is-active", bg.getAttribute("data-vis-onion-numbg") === activeOnionId);
        });
        visSection.querySelectorAll("[data-vis-onion-num]").forEach((num) => {
          num.classList.toggle("is-active", num.getAttribute("data-vis-onion-num") === activeOnionId);
        });
        const stepLabel = visSection.querySelector("[data-onion-step-label]");
        if (stepLabel) stepLabel.textContent = `Lớp ${Number(chosen.ring)} / 6`;
      }

      el.querySelectorAll("[data-onion-pill]").forEach((b) => {
        const isSel = b.getAttribute("data-onion-pill") === activeOnionId;
        b.classList.toggle("active-tab", isSel);
        b.classList.toggle("is-active", isSel);
        b.setAttribute("aria-pressed", String(isSel));
      });
    }

    const onionIds = f.onion_layers.map((o) => o.id);
    el.querySelectorAll("[data-onion-pill]").forEach((btn) => {
      const id = btn.getAttribute("data-onion-pill");
      btn.addEventListener("click", () => selectOnion(id, "pill", false));
      btn.addEventListener("keydown", (e) => {
        const idx = onionIds.indexOf(id);
        if (idx < 0) return;
        let nextIdx = null;
        if (e.key === "ArrowRight") nextIdx = (idx + 1) % onionIds.length;
        else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + onionIds.length) % onionIds.length;
        else if (e.key === "Home") nextIdx = 0;
        else if (e.key === "End") nextIdx = onionIds.length - 1;
        if (nextIdx !== null) {
          e.preventDefault();
          const nextId = onionIds[nextIdx];
          selectOnion(nextId, "pill", false);
          const container = btn.closest(".onion-pill-strip") || el;
          const nextBtn = container.querySelector(`[data-onion-pill="${nextId}"]`);
          if (nextBtn) nextBtn.focus();
        }
      });
    });
    const visOnionEl = el.querySelector("#vis-onion");
    if (visOnionEl) {
      visOnionEl.querySelectorAll('input[name="ch1-onion-pick"]').forEach((radio) => {
        radio.addEventListener("change", () => {
          if (radio.checked) selectOnion(radio.value, "radio", false);
        });
      });
      visOnionEl.querySelectorAll("[data-onion-step]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delta = Number(btn.getAttribute("data-onion-step") || 0);
          const curIdx = Math.max(0, onionIds.indexOf(activeOnionId));
          const nextIdx = (curIdx + delta + onionIds.length) % onionIds.length;
          selectOnion(onionIds[nextIdx], "step", false);
        });
      });
      const setOnionHover = (id) => {
        if (id) visOnionEl.setAttribute("data-hover", id);
        else visOnionEl.removeAttribute("data-hover");
      };
      visOnionEl.querySelectorAll("[data-vis-onion-ring]").forEach((ring) => {
        const id = ring.getAttribute("data-vis-onion-ring");
        ring.addEventListener("click", () => selectOnion(id, "ring", false));
        ring.addEventListener("mouseenter", () => setOnionHover(id));
        ring.addEventListener("mouseleave", () => setOnionHover(""));
      });
      visOnionEl.querySelectorAll("[data-vis-onion-item]").forEach((item) => {
        const id = item.getAttribute("data-vis-onion-item");
        item.addEventListener("mouseenter", () => setOnionHover(id));
        item.addEventListener("mouseleave", () => setOnionHover(""));
      });
    }
    bindInteractiveSvg(el.querySelector("[data-book-onion-wrap]"), "data-book-onion-pick", (id, kb) => selectOnion(id, "data-book-onion-pick", kb));

    function syncRetellUI(statusMsg) {
      el.querySelectorAll("[data-retell-clock]").forEach((c) => {
        c.textContent = fmtMMSS(retellSec);
        c.classList.toggle("warn", retellSec <= 10);
      });
      el.querySelectorAll("[data-retell-start]").forEach((b) => {
        b.textContent = retellTimer ? "Đang chạy…" : "Bắt đầu 45s";
      });
      if (statusMsg) {
        el.querySelectorAll("[data-retell-status]").forEach((s) => { s.textContent = statusMsg; });
      }
    }

    el.querySelectorAll("[data-retell-start]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (retellTimer) return;
        if (retellSec <= 0) retellSec = 45;
        retellTimer = setInterval(() => {
          retellSec = Math.max(0, retellSec - 1);
          if (retellSec === 0) {
            clearInterval(retellTimer);
            retellTimer = null;
            syncRetellUI("Đã hết 45 giây tự kể đề tài.");
          } else {
            syncRetellUI("");
          }
        }, 1000);
        syncRetellUI("Đã bắt đầu đếm ngược 45 giây.");
      });
    });

    el.querySelectorAll("[data-retell-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (retellTimer) { clearInterval(retellTimer); retellTimer = null; }
        retellSec = 45;
        syncRetellUI("Đã đặt lại đồng hồ về 0:45.");
      });
    });

    el.querySelectorAll("[data-retell]").forEach((cb) => cb.addEventListener("change", () => {
      const idx = cb.getAttribute("data-retell");
      S.toggleRetell(idx, cb.checked);
      el.querySelectorAll(`[data-retell="${idx}"]`).forEach((peer) => {
        peer.checked = cb.checked;
        const lbl = peer.closest("label");
        if (lbl) lbl.classList.toggle("done", cb.checked);
      });
    }));
  }

  /* ================= CH 02: THANG ĐO & BẢNG HỎI ================= */
  function renderCh2(el) {
    const d = C.ch02_scales_survey;
    el.innerHTML = `
      ${lessonKickerHtml("ch2")}
      <h1 class="chapter-title">Thang đo, Biến tiềm ẩn &amp; Thiết kế bảng hỏi</h1>
      ${lessonGoalBoxHtml("ch2")}
      <p class="chapter-lead">${annotateText(d.intro)}</p>
      ${glossStripHtml(["Latent Var", "Item", "Likert 1–5", "CAAS-SF", "GenAI-LLs", "Cognitive Int.", "CMB"])}

      <div class="paper-block accent-forest">
        <h3 class="sub-h" style="margin-top:0;">Biến tiềm ẩn vs. Biến quan sát</h3>
        <div class="plain-box">${annotateText(d.latent_vs_observed.plain)}</div>
        <div class="apply-box"><strong>Trong đề tài của nhóm:</strong> ${annotateText(d.latent_vs_observed.in_ours)}</div>
      </div>

      <h2 class="section-h">4 loại thang đo trong thống kê kinh tế</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Loại thang đo</th><th>Đặc điểm</th><th>Ví dụ trong đề tài NCKH 2027</th></tr></thead><tbody>
        ${d.four_scales.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${annotateText(s.desc)}</td><td>${annotateText(s.example)}</td></tr>`).join("")}
      </tbody></table></div>

      <h2 class="section-h">Quy trình 5 bước chuẩn hóa thang đo (từ quốc tế về ĐHTN)</h2>
      <div class="q3-grid">
        ${d.five_steps_scale.map((txt, i) => `<div class="q3-row"><div class="q3-num">${i + 1}</div><div>${annotateText(txt)}</div></div>`).join("")}
      </div>

      <h2 class="section-h">Phòng khám câu hỏi khảo sát (Soi câu lỗi vs. Câu chuẩn)</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Nguyên tắc</th><th>Ví dụ lỗi cần tránh</th><th>Cách đề tài xử lý chuẩn</th></tr></thead><tbody>
        ${(C.ch02_item_clinic || []).map((it) => `<tr><td><span class="mono-anchor">${esc(it.rule)}</span></td><td style="color:var(--terra);">${esc(it.bad)}</td><td style="color:var(--forest);">${annotateText(it.good)}</td></tr>`).join("")}
      </tbody></table></div>

      <h2 class="section-h">6 điểm dễ nhầm khi làm phiếu khảo sát (và cách nhóm xử lý)</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Lỗi thường gặp</th><th>Vì sao nguy hiểm?</th><th>Cách nhóm xử lý</th></tr></thead><tbody>
        ${d.six_survey_traps.map((t) => `<tr><td><strong style="color:var(--terra);">${esc(t.trap)}</strong></td><td>${annotateText(t.why)}</td><td>${annotateText(t.fix)}</td></tr>`).join("")}
      </tbody></table></div>
    `;
  }

  /* ================= CH 03: CHỌN MẪU & HAMILTON SANDBOX ================= */
  function renderCh3(el) {
    const d = C.ch03_sampling_stats;
    const totalPop = B.meta.total_population;
    const wc1 = (C.worked_cases || []).find((w) => w.id === "wc1");

    function renderHamTable() {
      const target = Math.max(40, Math.min(800, customHamiltonN));
      const rowsCalc = B.sampling.map((m) => {
        const exact = (target * m.population) / totalPop;
        const floor = Math.floor(exact);
        const rem = exact - floor;
        return { ...m, exact, floor, rem };
      });
      const sumFloor = rowsCalc.reduce((s, r) => s + r.floor, 0);
      const needExtra = target - sumFloor;
      const winners = new Set([...rowsCalc].sort((a, b) => b.rem - a.rem).slice(0, needExtra).map((r) => r.stt));

      const stepBtn = document.querySelector('[data-hstep="3"]');
      if (stepBtn) stepBtn.textContent = `Bước 3: Cấp phần dư (+${needExtra})`;

      document.getElementById("hamTableWrap").innerHTML = `
        <table class="ed-table"><thead><tr><th>Ngành đào tạo</th><th class="num">Lớp chính / DP</th><th class="num">Sĩ số (Nₕ)</th><th class="num">${target} × tỷ trọng</th>${hamiltonStep >= 2 ? `<th class="num">Phần nguyên</th><th class="num">Phần dư</th>` : ""}${hamiltonStep >= 3 ? `<th class="num">Chốt nₕ</th>` : ""}</tr></thead><tbody>
          ${rowsCalc.map((r) => `
            <tr class="${hamiltonStep === 3 && winners.has(r.stt) ? "highlight-row" : ""}">
              <td>${esc(r.major)} <span style="font-size:0.76rem;color:var(--ink-soft);">(${esc(r.code)})</span></td>
              <td class="num">${r.classes_main} chính / ${r.classes_backup} DP</td>
              <td class="num">${r.population}</td>
              <td class="num">${fmtNum(r.exact, 2)}</td>
              ${hamiltonStep >= 2 ? `<td class="num">${r.floor}</td><td class="num">${fmtNum(r.rem, 2)}</td>` : ""}
              ${hamiltonStep >= 3 ? `<td class="num">${r.floor + (winners.has(r.stt) ? 1 : 0)}${winners.has(r.stt) ? " (+1)" : ""}</td>` : ""}
            </tr>
          `).join("")}
          <tr style="font-weight:700;background:var(--paper-2);">
            <td>Tổng cộng (08 ngành)</td><td class="num">9 chính / 7 DP</td><td class="num">${totalPop}</td><td class="num">${target},00</td>
            ${hamiltonStep >= 2 ? `<td class="num">${sumFloor}</td><td class="num">→ dư ${needExtra}</td>` : ""}
            ${hamiltonStep >= 3 ? `<td class="num">${target}</td>` : ""}
          </tr>
        </tbody></table>`;
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch3")}
      <h1 class="chapter-title">Chọn mẫu phân tầng &amp; Mô phỏng Hamilton sống</h1>
      ${lessonGoalBoxHtml("ch3")}
      <p class="chapter-lead">${annotateText(d.intro)}</p>
      ${glossStripHtml(["N", "Stratified Cluster", "Hamilton", "Valid n"])}

      <h2 class="section-h">Phân biệt 4 con số dễ gọi nhầm</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Khái niệm</th><th>Giá trị trong bài</th><th>Ý nghĩa chính xác</th></tr></thead><tbody>
        ${d.population_vs_sample.map((p) => `<tr><td><strong>${esc(p.term)}</strong></td><td style="white-space:nowrap;font-weight:700;color:var(--forest);">${esc(p.val)}</td><td>${annotateText(p.desc)}</td></tr>`).join("")}
      </tbody></table></div>

      <h2 class="section-h">Vì sao cỡ mẫu ≥ 160 phiếu hợp lệ là đủ?</h2>
      ${d.sample_size_rules.map((r) => `
        <div class="paper-block accent-forest">
          <strong>${esc(r.source)}:</strong> <code>${esc(r.formula)}</code><br/>
          <span style="font-size:0.92rem;">${annotateText(r.calc)}</span>
          <div style="font-size:0.88rem;color:var(--forest);margin-top:4px;">→ ${annotateText(r.note)}</div>
        </div>
      `).join("")}

      <h2 class="section-h">Phòng thử nghiệm Hamilton sống (nhập thử cỡ mẫu bất kỳ!)</h2>
      <div class="timer-box no-print">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <label for="hamInput" style="font-weight:700;font-size:0.92rem;">Tổng chỉ tiêu thử nghiệm (n):</label>
          <input id="hamInput" type="number" min="40" max="800" value="${customHamiltonN}" style="width:90px;padding:6px 8px;border:1px solid var(--rule-strong);border-radius:4px;font-weight:700;"/>
          <button type="button" class="btn btn-sm ${customHamiltonN === 160 ? "active-tab" : ""}" data-ham-preset="160">160 (chuẩn đề tài)</button>
          <button type="button" class="btn btn-sm ${customHamiltonN === 200 ? "active-tab" : ""}" data-ham-preset="200">200</button>
          <button type="button" class="btn btn-sm ${customHamiltonN === 240 ? "active-tab" : ""}" data-ham-preset="240">240</button>
        </div>
      </div>
      <div class="seg-bar no-print" id="hamStepBar">
        <button type="button" class="btn btn-sm ${hamiltonStep === 1 ? "active-tab" : ""}" data-hstep="1">Bước 1: Tỷ trọng</button>
        <button type="button" class="btn btn-sm ${hamiltonStep === 2 ? "active-tab" : ""}" data-hstep="2">Bước 2: Phần nguyên</button>
        <button type="button" class="btn btn-sm ${hamiltonStep === 3 ? "active-tab" : ""}" data-hstep="3">Bước 3: Cấp phần dư</button>
      </div>
      <div class="tbl-wrap" id="hamTableWrap" aria-live="polite"></div>

      ${workedCaseHtml(wc1)}
    `;

    renderHamTable();

    const inp = document.getElementById("hamInput");
    inp.addEventListener("input", () => {
      const val = Number(inp.value);
      if (Number.isFinite(val) && val >= 40 && val <= 800) {
        customHamiltonN = val;
        el.querySelectorAll("[data-ham-preset]").forEach((b) => b.classList.toggle("active-tab", Number(b.getAttribute("data-ham-preset")) === customHamiltonN));
        renderHamTable();
      }
    });
    el.querySelectorAll("[data-ham-preset]").forEach((btn) => btn.addEventListener("click", () => {
      customHamiltonN = Number(btn.getAttribute("data-ham-preset"));
      inp.value = customHamiltonN;
      el.querySelectorAll("[data-ham-preset]").forEach((b) => b.classList.toggle("active-tab", b === btn));
      renderHamTable();
    }));
    el.querySelectorAll("[data-hstep]").forEach((btn) => btn.addEventListener("click", () => {
      hamiltonStep = Number(btn.getAttribute("data-hstep"));
      el.querySelectorAll("[data-hstep]").forEach((b) => b.classList.toggle("active-tab", b === btn));
      renderHamTable();
    }));
  }

  /* ================= CH 04: CCT, SCCT & H1-H4 MODEL ================= */
  function renderCh4(el) {
    const m = B.model;

    function detailHtmlFor(id) {
      const node = m.nodes.find((x) => x.id === id);
      const hyp = m.hypotheses.find((x) => x.id === id);
      const ctrl = id === "CTRL" ? m.controls[0] : null;
      if (node) {
        return `<div class="paper-block accent-forest">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div class="icon-chip"><img src="assets/icons/ico_${node.id.toLowerCase()}.png" alt="${node.id}" onerror="this.style.display='none'"/><strong style="font-family:var(--font-serif);font-size:1.2rem;">${node.label} · ${esc(node.name)}</strong></div>
            <span class="mono-anchor">${esc(node.hyp)}</span>
          </div>
          <div class="plain-box" style="margin-top:10px;">
            <strong>Hiểu đời thường:</strong> ${annotateText(node.plain)}<br/>
            <strong>Ví dụ thực tế:</strong> ${annotateText(node.example)}
          </div>
          <div class="apply-box">
            <strong>Số câu đo trong đề tài nhóm mình:</strong> ${esc(node.items)}
          </div>
          <details class="academic-details">
            <summary>Xem lỗi dễ nói sai ▾</summary>
            <p style="margin:0;color:var(--terra);">${annotateText(node.pitfall)}</p>
          </details>
        </div>`;
      }
      if (hyp) {
        return `<div class="paper-block accent-forest"><span class="mono-anchor">Giả thuyết ${hyp.id} (${hyp.sign})</span><h3 class="sub-h" style="margin-top:8px;">${hyp.from} → ${hyp.to}</h3><p style="margin:0;">${annotateText(hyp.text)}</p></div>`;
      }
      if (ctrl) {
        return `<div class="paper-block accent-amber"><span class="mono-anchor warn">Khối 1 · Hồi quy OLS</span><h3 class="sub-h" style="margin-top:8px;color:var(--amber);">${esc(ctrl.label)}</h3><p style="margin:4px 0;">${annotateText(ctrl.plain)}</p></div>`;
      }
      return "";
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch4")}
      <h1 class="chapter-title">Lý thuyết CCT / SCCT &amp; Mô hình H1–H4</h1>
      ${lessonGoalBoxHtml("ch4")}
      <p class="chapter-lead">Bấm vào từng hộp <code>NA</code>, <code>PLS</code>, <code>AL</code>, <code>CT</code>, <code>CA</code>, nhãn <code>H1–H4</code> hoặc khối biến kiểm soát (<code>GPA hệ 4</code>).</p>
      ${glossStripHtml(["CCT", "SCCT", "NA", "PLS", "AL", "CT", "CA", "Control Var", "H1–H4"])}

      <div class="svg-frame" id="modelSvgWrap">${D.modelSvg(m, activeModelId)}</div>
      <div id="modelDetailWrap" aria-live="polite">${detailHtmlFor(activeModelId)}</div>

      <h2 class="section-h">Hai lý thuyết nền tảng (CCT + SCCT)</h2>
      ${m.theories.map((t) => `
        <div class="paper-block">
          <span class="mono-anchor">${t.code}</span>
          <h3 class="sub-h" style="margin-top:6px;">${esc(t.full)}</h3>
          <div class="plain-box">${annotateText(t.plain)}</div>
          <div class="apply-box"><strong>Vai trò trong đề tài nhóm mình:</strong> ${annotateText(t.role)}</div>
        </div>
      `).join("")}

      <h2 class="section-h">4 chân dung sinh viên minh họa (Hiểu bản chất mô hình qua tình huống)</h2>
      <div class="q3-grid">
        ${(C.ch04_personas || []).map((p, idx) => `
          <div class="q3-row">
            <div class="q3-num">${idx + 1}</div>
            <div>
              <strong>${esc(p.name)}</strong> <span class="mono-anchor" style="margin-left:6px;">${esc(p.profile)}</span>
              <p style="margin:6px 0 4px;"><strong>Ảnh hưởng lên 4 chữ C (CA):</strong> ${annotateText(p.ca_effect)}</p>
              <p style="margin:0;color:var(--forest);font-size:0.9rem;"><strong>Bài học phương pháp:</strong> ${annotateText(p.lesson)}</p>
            </div>
          </div>
        `).join("")}
      </div>
    `;

    function bindModelSvg() {
      el.querySelectorAll("[data-model-pick]").forEach((g) => {
        const pick = () => {
          activeModelId = g.getAttribute("data-model-pick");
          document.getElementById("modelSvgWrap").innerHTML = D.modelSvg(m, activeModelId);
          document.getElementById("modelDetailWrap").innerHTML = detailHtmlFor(activeModelId);
          bindModelSvg();
        };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }
    bindModelSvg();
  }

  /* ================= CH 05: FULL 26-PAGE ANNOTATED READER ================= */
  function renderReaderTable(blk, q) {
    const colCount = blk.col_count || Math.max(blk.headers.length, ...blk.rows.map((r) => r.length));
    const hdrRows = (Array.isArray(blk.header_rows) && blk.header_rows.length)
      ? blk.header_rows
      : [blk.headers.map((h) => ({ text: h, cs: 1, rs: 1 }))];
    return `
      <div class="tbl-wrap">
        <table class="ed-table">
          <thead>
            ${hdrRows.map((hRow) => `<tr>${hRow.map((cell) => {
              const txt = typeof cell === "object" ? cell.text : cell;
              const cs = (typeof cell === "object" && cell.cs > 1) ? ` colspan="${cell.cs}"` : "";
              const rs = (typeof cell === "object" && cell.rs > 1) ? ` rowspan="${cell.rs}"` : "";
              return `<th${cs}${rs}>${annotateText(String(txt || "").replace(/\n/g, " "), q)}</th>`;
            }).join("")}</tr>`).join("")}
          </thead>
          <tbody>
            ${blk.rows.map((row) => {
              if (row.length === 1 && colCount > 1) {
                const only = row[0];
                const txt = typeof only === "object" ? only.text : only;
                return `<tr class="reader-tbl-subbanner"><td colspan="${colCount}">${annotateText(String(txt || "").replace(/\n/g, " "), q)}</td></tr>`;
              }
              return `<tr>${row.map((c) => {
                const txt = typeof c === "object" ? c.text : c;
                const cs = (typeof c === "object" && c.cs > 1) ? ` colspan="${c.cs}"` : "";
                return `<td${cs}>${annotateText(txt, q).replace(/\n/g, "<br/>")}</td>`;
              }).join("")}</tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderCh5(el) {
    function renderCh5Body() {
      const q = ch5Search.trim().toLowerCase();
      let html = "";
      if (ch5Tab === "reader") {
        const secs = (B.full_text_sections || []).filter((s) =>
          !q || s.heading.toLowerCase().includes(q) || (s.paragraphs || []).some((p) => p.toLowerCase().includes(q))
        );
        const toc = !q ? `
          <div class="reader-toc no-print" aria-label="Mục lục nhảy nhanh 26 trang">
            ${secs.map((s) => `<button type="button" class="reader-toc-btn" data-secjump="${esc(s.id)}">${esc(s.heading.slice(0, 34))}${s.heading.length > 34 ? "…" : ""}</button>`).join("")}
          </div>` : "";

        html = `<p style="font-size:0.88rem;color:var(--ink-muted);margin-top:0;">Trích xuất <strong>nguyên văn 100%</strong> từ <code>THUYET-MINH-2027-HO-SY-HOANG-MINH.docx</code> (19/12, 26 trang). Đang hiện <strong>${secs.length}</strong> phần. Bấm vào bất kỳ thuật ngữ gạch chân nào để tra nghĩa tại chỗ.</p>${toc}` +
          secs.map((s) => `
            <div class="reader-section" id="reader_${esc(s.id)}">
              <h3>${esc(s.heading)}</h3>
              ${(s.blocks && s.blocks.length ? s.blocks : (s.paragraphs || []).map((p) => ({ type: "p", text: p }))).map((blk) => {
                if (blk.type === "table") return renderReaderTable(blk, ch5Search);
                if (blk.type === "subh") return `<div class="reader-subh">${annotateText(blk.text, ch5Search)}</div>`;
                return `<p class="reader-para">${annotateText(blk.text, ch5Search)}</p>`;
              }).join("")}
            </div>
          `).join("");
      } else if (ch5Tab === "cs8b") {
        html = B.cs8b_sections.filter((s) => !q || `${s.num} ${s.title} ${s.plain} ${s.official}`.toLowerCase().includes(q))
          .map((s) => `
            <details class="acc-item" ${s.num === 1 ? "open" : ""}>
              <summary><span><strong style="color:var(--terra);font-family:var(--font-serif);margin-right:8px;">§${s.num}</strong>${esc(s.title)}</span><span class="mono-anchor">${esc(s.anchor)}</span></summary>
              <div class="acc-body">
                <div class="plain-box" style="margin-top:10px;"><strong>Nói dễ hiểu:</strong> ${annotateText(s.plain, ch5Search)}</div>
                <details class="academic-details">
                  <summary>Xem văn bản gốc CS8b ▾</summary>
                  <p style="margin:0;">${annotateText(s.official, ch5Search)}</p>
                </details>
                <p style="margin:8px 0 0;color:var(--forest);"><strong>Tự kiểm:</strong> ${annotateText(s.check, ch5Search)}</p>
              </div>
            </details>`).join("");
      } else {
        const items = B.survey.scales.filter((it) => !q || `${it.code} ${it.subdimension} ${it.text}`.toLowerCase().includes(q));
        const extras = B.survey.extra_questions.filter((ex) => !q || `${ex.code} ${ex.text}`.toLowerCase().includes(q));
        html = `<div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Mã</th><th>Nhóm</th><th>Nội dung Likert 1–5</th></tr></thead><tbody>${items.map((it) => `<tr><td><span class="mono-anchor">${esc(it.code)}</span></td><td style="font-size:0.82rem;white-space:nowrap;">${esc(it.subdimension)}</td><td>${annotateText(it.text, ch5Search)}</td></tr>`).join("")}</tbody></table></div>
        <h3 class="sub-h">06 câu bổ sung cuối phiếu (Câu 29–34)</h3>
        <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Câu</th><th>Nội dung gốc</th></tr></thead><tbody>${extras.map((ex) => `<tr><td style="font-weight:700;white-space:nowrap;">${esc(ex.code)}</td><td>${annotateText(ex.text, ch5Search)}</td></tr>`).join("")}</tbody></table></div>`;
      }

      const bodyEl = document.getElementById("ch5Body");
      bodyEl.innerHTML = html || `<p style="color:var(--ink-muted);">Không có kết quả khớp.</p>`;
      bodyEl.querySelectorAll("[data-secjump]").forEach((b) => {
        b.addEventListener("click", () => {
          const target = document.getElementById(`reader_${b.getAttribute("data-secjump")}`);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    }

    el.innerHTML = `
      <div class="chapter-kicker"><span class="big-num">05</span><span>Phần B · Hồ sơ nguyên văn 26 trang</span></div>
      <h1 class="chapter-title">Đọc toàn văn Thuyết minh &amp; 19 mục CS8b</h1>
      <p class="chapter-lead">Chuyển qua lại giữa <strong>Toàn văn 26 trang</strong> (có bảng thật &amp; popover giải thích thuật ngữ tại chỗ), <strong>Tóm tắt 19 mục CS8b</strong> và <strong>28+6 câu hỏi khảo sát</strong>.</p>
      <div class="seg-bar no-print" id="ch5Tabs">
        <button type="button" class="btn ${ch5Tab === "reader" ? "active-tab" : ""}" data-c5tab="reader">Toàn văn 26 trang</button>
        <button type="button" class="btn ${ch5Tab === "cs8b" ? "active-tab" : ""}" data-c5tab="cs8b">Tóm tắt 19 mục CS8b</button>
        <button type="button" class="btn ${ch5Tab === "survey" ? "active-tab" : ""}" data-c5tab="survey">28 thang đo + 6 câu bổ sung</button>
      </div>
      <div style="margin-bottom:14px;" class="no-print"><input class="search-input" id="ch5Search" type="search" placeholder="Lọc nhanh đoạn văn, mục hoặc câu hỏi…" value="${esc(ch5Search)}"/></div>
      <div id="ch5Body" aria-live="polite"></div>
    `;

    renderCh5Body();

    el.querySelectorAll("[data-c5tab]").forEach((b) => b.addEventListener("click", () => {
      ch5Tab = b.getAttribute("data-c5tab");
      el.querySelectorAll("[data-c5tab]").forEach((x) => x.classList.toggle("active-tab", x === b));
      renderCh5Body();
    }));
    // Keep <input id="ch5Search"> mounted so IME & focus stay 100% intact!
    document.getElementById("ch5Search").addEventListener("input", (e) => {
      ch5Search = e.target.value;
      renderCh5Body();
    });
  }

  /* ================= CH 06: LIVE STATS, OLS LAB & SPSS DECODER ================= */
  function renderCh6(el) {
    const wc2 = (C.worked_cases || []).find((w) => w.id === "wc2");
    const wc3 = (C.worked_cases || []).find((w) => w.id === "wc3");
    const wc4 = (C.worked_cases || []).find((w) => w.id === "wc4");

    function updateAlphaDom() {
      const aRes = L.computeAlpha(alphaSliders);
      const alphaOk = aRes.alpha >= 0.7;
      const box = document.getElementById("alphaBox");
      box.className = `paper-block ${alphaOk ? "accent-forest" : "accent-terra"}`;
      const rd = document.getElementById("alphaReadout");
      rd.textContent = `α = ${fmtNum(aRes.alpha, 3)}`;
      rd.className = `timer-readout ${alphaOk ? "" : "warn"}`;
      const bd = document.getElementById("alphaBadge");
      bd.textContent = alphaOk ? "ĐẠT MỐC THAM KHẢO (≥ 0,70)" : "DỪNG · RÀ LẠI MỤC (< 0,70)";
      bd.className = `lvl-badge ${alphaOk ? "lvl-basic" : "lvl-trap"}`;

      aRes.citc.forEach((c, i) => {
        const valEl = document.getElementById(`alphaVal_${i}`);
        const citcEl = document.getElementById(`alphaCitc_${i}`);
        if (valEl) valEl.textContent = fmtNum(alphaSliders[i], 2);
        if (citcEl) {
          citcEl.innerHTML = `<span style="color:${c.r >= 0.3 ? "var(--forest)" : "var(--terra)"};font-weight:600;">CITC = ${fmtNum(c.r, 3)}</span> · Nếu xóa: <strong>${fmtNum(c.alphaIfDeleted, 3)}</strong>`;
        }
      });
    }

    function updateOlsDom() {
      const oRes = L.computeOlsLab(olsBeta, olsNoise, olsShowBlock2, olsCollin);
      document.getElementById("olsBetaVal").textContent = fmtNum(olsBeta, 2);
      document.getElementById("olsNoiseVal").textContent = fmtNum(olsNoise, 2);
      document.getElementById("olsCollinVal").textContent = fmtNum(olsCollin, 2);
      document.getElementById("olsSvgWrap").innerHTML = oRes.svg;
      const vifWarn = oRes.vif >= 5;
      const kpiHtml = olsShowBlock2
        ? `
          <div class="kpi-item"><div class="kpi-val">${fmtNum(oRes.r2Block1 * 100, 1)}%</div><div class="kpi-lbl">R² Khối 1 (GPA hệ 4)</div></div>
          <div class="kpi-item"><div class="kpi-val">${fmtNum(oRes.r2Block2 * 100, 1)}%</div><div class="kpi-lbl">R² Khối 2 (Adj: ${fmtNum(oRes.adjR2 * 100, 1)}%)</div></div>
          <div class="kpi-item"><div class="kpi-val" style="color:var(--terra);">+${fmtNum(oRes.deltaR2 * 100, 1)}%</div><div class="kpi-lbl">ΔR² đóng góp thêm</div></div>
          <div class="kpi-item"><div class="kpi-val" style="color:${vifWarn ? "var(--terra)" : "var(--forest)"};">${fmtNum(oRes.vif, 2)}</div><div class="kpi-lbl">VIF ${vifWarn ? "(⚠ ≥ 5!)" : "(< 5 an toàn)"}</div></div>
        `
        : `
          <div class="kpi-item"><div class="kpi-val">${fmtNum(oRes.r2Block1 * 100, 1)}%</div><div class="kpi-lbl">R² Khối 1 (chỉ GPA hệ 4)</div></div>
          <div class="kpi-item"><div class="kpi-val">${fmtNum(oRes.adjR2Block1 * 100, 1)}%</div><div class="kpi-lbl">Adj. R² Khối 1</div></div>
        `;
      document.getElementById("olsStatsWrap").innerHTML = `
        <div class="kpi-strip tabular">${kpiHtml}</div>
        <div class="tbl-wrap">
          <table class="ed-table">
            <thead><tr><th>Mô hình &amp; Biến</th><th class="num">B (chưa chuẩn)</th><th class="num">Beta (β chuẩn)</th><th class="num">t</th></tr></thead>
            <tbody>
              <tr><td>Khối 1 · GPA hệ 4</td><td class="num">${fmtNum(oRes.bGpa1, 3)}</td><td class="num">${fmtNum(oRes.betaGpa1, 3)}</td><td class="num">${fmtNum(oRes.tGpa1, 2)}</td></tr>
              ${olsShowBlock2 ? `
                <tr><td>Khối 2 · GPA hệ 4</td><td class="num">${fmtNum(oRes.bGpa2, 3)}</td><td class="num">${fmtNum(oRes.betaGpa2, 3)}</td><td class="num">${fmtNum(oRes.tGpa2, 2)}</td></tr>
                <tr class="highlight-row"><td>Khối 2 · Năng lực GenAI</td><td class="num">${fmtNum(oRes.bGen, 3)}</td><td class="num">${fmtNum(oRes.betaGen, 3)}</td><td class="num">${fmtNum(oRes.tGen, 2)}</td></tr>
              ` : ""}
            </tbody>
          </table>
        </div>`;
    }

    function updateEfaDom() {
      const sc = (C.efa_scenarios || []).find((x) => x.id === activeEfaId) || C.efa_scenarios[0];
      document.getElementById("efaBody").innerHTML = L.renderEfaHeatmap(sc, efaThreshold);
    }

    function updateDecoderDom() {
      const dec = (C.spss_decoders || []).find((x) => x.id === activeDecoderId) || (C.spss_decoders || [])[0];
      const wrap = document.getElementById("spssDecoderBody");
      wrap.innerHTML = L.renderSpssDecoder(dec, activeDecoderCell);
      wrap.querySelectorAll("[data-spss-cell]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeDecoderCell = btn.getAttribute("data-spss-cell");
          updateDecoderDom();
        });
      });
    }

    function spssStageText(st) {
      if (st === "s1") return "<strong>Chặng 1 (Cronbach's Alpha):</strong> Mốc tham khảo α ≥ 0,70 và tương quan biến–tổng ≥ 0,30. Nếu thấp hơn mốc → dừng và rà lại mục hỏi lỗi.";
      if (st === "s2") return "<strong>Chặng 2 (EFA tách riêng từng thang):</strong> Dùng <strong>PAF + Promax</strong> (không dùng PCA + Varimax). Chạy riêng GenAI-LLs (16 mục) và riêng CAAS-SF (12 mục). Cần KMO ≥ 0,50, Bartlett Sig. &lt; 0,05.";
      return "<strong>Chặng 3 (OLS 2 khối):</strong> Khối 1 đưa biến kiểm soát (khóa/năm, ngành, giới tính, <strong>GPA hệ 4</strong>). Khối 2 thêm NA, PLS, AL, CT. Kiểm tra ΔR², VIF &lt; 5, Cook và diễn giải không suy diễn nhân quả.";
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch6")}
      <h1 class="chapter-title">Bài 5 · Hiểu 3 bước SPSS bằng mô phỏng trực quan</h1>
      ${lessonGoalBoxHtml("ch6")}
      <div class="paper-block accent-amber" style="margin-bottom:18px;">
        <strong>Lưu ý quan trọng:</strong> Toàn bộ số liệu trong 3 mô phỏng bên dưới là <strong>số liệu giả lập để bạn tập hiểu cách đọc SPSS</strong> — <strong>KHÔNG phải kết quả khảo sát thật</strong> của nhóm mình.
      </div>
      ${glossStripHtml(["α", "CITC", "EFA", "PAF", "Promax", "KMO", "OLS", "R² / ΔR²", "VIF"])}

      <h2 class="section-h">Bước 1 · Cronbach's Alpha (Kiểm tra câu hỏi có đồng nhất không)</h2>
      <div class="paper-block accent-forest" id="alphaBox" aria-live="polite">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-size:0.75rem;font-weight:700;color:var(--ink-soft);">CRONBACH'S ALPHA (TÍNH THẬT TRÊN 80 QUAN SÁT MÔ PHỎNG)</div>
            <div class="timer-readout" id="alphaReadout">α = 0,850</div>
          </div>
          <span class="lvl-badge lvl-basic" id="alphaBadge">ĐẠT MỐC THAM KHẢO (≥ 0,70)</span>
        </div>
        <div class="seg-bar no-print" style="margin:10px 0 4px;">
          <button type="button" class="btn btn-sm" data-apreset="good">Thang chuẩn</button>
          <button type="button" class="btn btn-sm" data-apreset="onebad">1 mục lạc nhịp</button>
          <button type="button" class="btn btn-sm" data-apreset="collapse">Vỡ toàn thang</button>
        </div>
        <div class="lab-grid">
          ${alphaSliders.map((v, i) => `
            <div class="slider-row">
              <label for="aSlider_${i}"><span>Độ nhất quán Mục ${i + 1}</span><span class="tabular" id="alphaVal_${i}">${fmtNum(v, 2)}</span></label>
              <input id="aSlider_${i}" type="range" min="0.15" max="0.96" step="0.01" value="${v}" data-aslider="${i}"/>
              <div style="font-size:0.76rem;" id="alphaCitc_${i}">CITC = —</div>
            </div>
          `).join("")}
        </div>
        <p style="font-size:0.86rem;margin:4px 0 0;color:var(--ink-muted);">Thử kéo <strong>1 mục xuống 0,20</strong> hoặc bấm <em>1 mục lạc nhịp</em>: CITC tụt dưới 0,30 và cột <em>Nếu xóa</em> tăng vượt 0,70 ngay!</p>
      </div>
      ${workedCaseHtml(wc2)}

      <h2 class="section-h">Bước 2 · EFA (PAF + Promax · Kiểm tra câu hỏi có gom đúng nhóm không)</h2>
      <p style="font-size:0.9rem;color:var(--ink-muted);margin-top:0;">Chuyển 3 kịch bản thật hay gặp trên SPSS để biết khi nào <strong>đi tiếp</strong>, khi nào <strong>loại mục tải chéo</strong>, và khi nào <strong>dừng ngay</strong>.</p>
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;" class="no-print">
        <div class="seg-bar" style="margin:6px 0;" id="efaBtns">
          ${(C.efa_scenarios || []).map((sc) => `<button type="button" class="btn btn-sm ${activeEfaId === sc.id ? "active-tab" : ""}" data-efasc="${sc.id}">${esc(sc.title.split("·")[0].trim())}</button>`).join("")}
        </div>
        <div class="seg-bar" style="margin:6px 0;">
          <span style="font-size:0.8rem;color:var(--ink-soft);">Ngưỡng tải:</span>
          <button type="button" class="btn btn-sm ${efaThreshold === 0.5 ? "active-tab" : ""}" data-efath="0.5">0,50 (chuẩn)</button>
          <button type="button" class="btn btn-sm ${efaThreshold === 0.4 ? "active-tab" : ""}" data-efath="0.4">0,40 (nới nhẹ)</button>
        </div>
      </div>
      <div id="efaBody" aria-live="polite"></div>
      ${workedCaseHtml(wc3)}

      <h2 class="section-h">Bước 3 · Hồi quy OLS 2 khối (GPA hệ 4 → thêm GenAI &amp; kiểm tra VIF)</h2>
      <div class="seg-bar no-print" id="olsModeBar">
        <button type="button" class="btn btn-sm ${!olsShowBlock2 ? "active-tab" : ""}" data-olsmode="b1">Xem Khối 1 (chỉ GPA hệ 4)</button>
        <button type="button" class="btn btn-sm ${olsShowBlock2 ? "active-tab" : ""}" data-olsmode="b2">Xem Khối 2 (thêm GenAI · giữ GPA TB)</button>
      </div>
      <div class="svg-frame" id="olsSvgWrap"></div>
      <div class="lab-grid">
        <div class="slider-row">
          <label for="olsBetaSlider"><span>Độ mạnh thật của GenAI (β)</span><span class="tabular" id="olsBetaVal">${fmtNum(olsBeta, 2)}</span></label>
          <input type="range" min="0.0" max="1.2" step="0.05" value="${olsBeta}" id="olsBetaSlider"/>
        </div>
        <div class="slider-row">
          <label for="olsNoiseSlider"><span>Nhiễu ngẫu nhiên (tản mạn)</span><span class="tabular" id="olsNoiseVal">${fmtNum(olsNoise, 2)}</span></label>
          <input type="range" min="0.10" max="1.00" step="0.05" value="${olsNoise}" id="olsNoiseSlider"/>
        </div>
        <div class="slider-row">
          <label for="olsCollinSlider"><span>Trùng lắp GPA ↔ GenAI (thử VIF)</span><span class="tabular" id="olsCollinVal">${fmtNum(olsCollin, 2)}</span></label>
          <input type="range" min="0.00" max="0.92" step="0.02" value="${olsCollin}" id="olsCollinSlider"/>
        </div>
      </div>
      <div id="olsStatsWrap" aria-live="polite"></div>
      ${workedCaseHtml(wc4)}

      <h2 class="section-h">Bước 4 · Bộ giải mã bảng SPSS mô phỏng (bấm từng con số để hiểu ngay)</h2>
      <div class="seg-bar no-print" id="decoderTabs">
        ${(C.spss_decoders || []).map((d) => `<button type="button" class="btn btn-sm ${activeDecoderId === d.id ? "active-tab" : ""}" data-decid="${d.id}">${esc(d.title.split("·")[0].trim())}</button>`).join("")}
      </div>
      <div id="spssDecoderBody" aria-live="polite"></div>

      <h2 class="section-h">Sơ đồ quyết định SPSS 03 chặng (EFA: PAF + Promax)</h2>
      <div class="svg-frame" id="spssSvgWrap">${D.spssSvg(activeSpssStage)}</div>
      <div class="paper-block accent-forest" id="spssStageDetail" aria-live="polite">${spssStageText(activeSpssStage)}</div>
    `;

    updateAlphaDom();
    updateOlsDom();
    updateEfaDom();
    updateDecoderDom();

    // Smooth 60fps partial DOM slider handlers (NEVER destroy <input type="range">!)
    el.querySelectorAll("[data-aslider]").forEach((s) => s.addEventListener("input", () => {
      alphaSliders[Number(s.getAttribute("data-aslider"))] = Number(s.value);
      if (alphaRaf) cancelAnimationFrame(alphaRaf);
      alphaRaf = requestAnimationFrame(updateAlphaDom);
    }));
    el.querySelectorAll("[data-apreset]").forEach((b) => b.addEventListener("click", () => {
      const k = b.getAttribute("data-apreset");
      if (k === "good") alphaSliders = [0.85, 0.80, 0.78, 0.82];
      else if (k === "onebad") alphaSliders = [0.86, 0.83, 0.20, 0.81];
      else alphaSliders = [0.35, 0.28, 0.31, 0.25];
      alphaSliders.forEach((v, i) => {
        const inp = document.getElementById(`aSlider_${i}`);
        if (inp) inp.value = v;
      });
      updateAlphaDom();
    }));

    function scheduleOls() {
      if (olsRaf) cancelAnimationFrame(olsRaf);
      olsRaf = requestAnimationFrame(updateOlsDom);
    }
    document.getElementById("olsBetaSlider").addEventListener("input", (e) => { olsBeta = Number(e.target.value); scheduleOls(); });
    document.getElementById("olsNoiseSlider").addEventListener("input", (e) => { olsNoise = Number(e.target.value); scheduleOls(); });
    document.getElementById("olsCollinSlider").addEventListener("input", (e) => { olsCollin = Number(e.target.value); scheduleOls(); });
    el.querySelectorAll("[data-olsmode]").forEach((b) => b.addEventListener("click", () => {
      olsShowBlock2 = b.getAttribute("data-olsmode") === "b2";
      el.querySelectorAll("[data-olsmode]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateOlsDom();
    }));

    el.querySelectorAll("[data-efasc]").forEach((b) => b.addEventListener("click", () => {
      activeEfaId = b.getAttribute("data-efasc");
      el.querySelectorAll("[data-efasc]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateEfaDom();
    }));
    el.querySelectorAll("[data-efath]").forEach((b) => b.addEventListener("click", () => {
      efaThreshold = Number(b.getAttribute("data-efath"));
      el.querySelectorAll("[data-efath]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateEfaDom();
    }));
    el.querySelectorAll("[data-decid]").forEach((b) => b.addEventListener("click", () => {
      activeDecoderId = b.getAttribute("data-decid");
      const dec = (C.spss_decoders || []).find((x) => x.id === activeDecoderId);
      activeDecoderCell = dec && dec.cells && dec.cells[0] ? dec.cells[0].id : null;
      el.querySelectorAll("[data-decid]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateDecoderDom();
    }));

    function bindSpssSvg() {
      el.querySelectorAll("[data-spss-pick]").forEach((g) => {
        const pick = () => {
          activeSpssStage = g.getAttribute("data-spss-pick");
          document.getElementById("spssSvgWrap").innerHTML = D.spssSvg(activeSpssStage);
          document.getElementById("spssStageDetail").innerHTML = spssStageText(activeSpssStage);
          bindSpssSvg();
        };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }
    bindSpssSvg();
  }

  /* ================= CH 07: 34 REFS & 49-TERM GLOSSARY ================= */
  function renderCh7(el) {
    function renderCh7Body() {
      const q = ch7Search.trim().toLowerCase();
      let html = "";
      if (ch7Tab === "glossary") {
        const qNorm = stripAccents(q);
        const cats = ["Tất cả", ...Array.from(new Set(C.glossary.map((g) => g.cat)))];
        const list = C.glossary.filter((g) => (ch7Cat === "Tất cả" || g.cat === ch7Cat) && (!qNorm || stripAccents(`${g.term} ${g.abbr} ${g.plain} ${g.example || ""} ${g.academic} ${g.ours} ${g.watch || ""}`).includes(qNorm)));
        html = `<div class="seg-bar no-print">${cats.map((ct) => `<button type="button" class="btn btn-sm ${ch7Cat === ct ? "active-tab" : ""}" data-gcat="${esc(ct)}">${esc(ct)}</button>`).join("")}</div>` +
          `<div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Thuật ngữ</th><th>Hiểu bản chất &amp; Ví dụ thực tế</th><th>Chuẩn học thuật, Đề tài &amp; Tránh nhầm</th></tr></thead><tbody>` +
          list.map((g) => `<tr><td><strong>${esc(g.term)}</strong>${g.abbr ? `<br/><span class="mono-anchor">${esc(g.abbr)}</span>` : ""}</td><td><div>${esc(g.plain)}</div>${g.example ? `<div style="font-size:0.84rem;color:var(--ink-muted);margin-top:5px;"><strong>Ví dụ:</strong> ${esc(g.example)}</div>` : ""}</td><td style="font-size:0.85rem;"><div><strong>Học thuật:</strong> ${esc(g.academic)}</div><div style="color:var(--forest);margin-top:4px;"><strong>Trong bài nhóm mình:</strong> ${esc(g.ours)}</div>${g.watch ? `<div style="color:var(--terra);margin-top:4px;"><strong>Tránh nhầm:</strong> ${esc(g.watch)}</div>` : ""}</td></tr>`).join("") +
          `</tbody></table></div>`;
      } else {
        const refs = B.references.filter((r) => !q || `${r.authors} ${r.year} ${r.title} ${r.tag} ${r.doi || ""}`.toLowerCase().includes(q));
        html = `<div class="tbl-wrap"><table class="ed-table"><thead><tr><th>#</th><th>Tác giả &amp; Năm</th><th>Tên tài liệu &amp; DOI</th><th>Luận điểm gắn kết</th></tr></thead><tbody>` +
          refs.map((r) => `<tr><td class="num">${r.index}</td><td><strong>${esc(r.authors)}</strong><br/><span style="font-size:0.78rem;color:var(--ink-soft);">${esc(r.year)}</span></td><td>${esc(r.title)}${r.source ? `<div style="font-size:0.78rem;color:var(--ink-soft);">${esc(r.source)}</div>` : ""}${r.doi ? `<div style="font-size:0.75rem;color:var(--forest);">DOI: <code>${esc(r.doi)}</code></div>` : ""}</td><td><span class="mono-anchor">${esc(r.tag)}</span></td></tr>`).join("") +
          `</tbody></table></div>`;
      }
      const body = document.getElementById("ch7Body");
      body.innerHTML = html;
      body.querySelectorAll("[data-gcat]").forEach((b) => b.addEventListener("click", () => {
        ch7Cat = b.getAttribute("data-gcat");
        renderCh7Body();
      }));
    }

    el.innerHTML = `
      <div class="chapter-kicker"><span class="big-num">07</span><span>Phần B · Từ điển &amp; Thư viện chuẩn APA</span></div>
      <h1 class="chapter-title">Từ điển ${C.glossary.length} thuật ngữ &amp; 34 nguồn gốc</h1>
      <p class="chapter-lead">Bất cứ chữ nào nghe lạ khi đọc bài hoặc nghe Thầy Cô hỏi, tra ngay tại đây trong 1 giây.</p>
      <div class="seg-bar no-print">
        <button type="button" class="btn ${ch7Tab === "glossary" ? "active-tab" : ""}" data-c7tab="glossary">Từ điển ${C.glossary.length} thuật ngữ</button>
        <button type="button" class="btn ${ch7Tab === "refs" ? "active-tab" : ""}" data-c7tab="refs">34 tài liệu tham khảo</button>
      </div>
      <div style="margin-bottom:14px;" class="no-print"><input class="search-input" id="ch7Search" type="search" placeholder="Tìm thuật ngữ hoặc DOI (vd: VIF, PAF, Hamilton, Savickas…)" value="${esc(ch7Search)}"/></div>
      <div id="ch7Body" aria-live="polite"></div>
    `;

    renderCh7Body();

    el.querySelectorAll("[data-c7tab]").forEach((b) => b.addEventListener("click", () => {
      ch7Tab = b.getAttribute("data-c7tab");
      el.querySelectorAll("[data-c7tab]").forEach((x) => x.classList.toggle("active-tab", x === b));
      renderCh7Body();
    }));
    document.getElementById("ch7Search").addEventListener("input", (e) => {
      ch7Search = e.target.value;
      renderCh7Body();
    });
  }

  /* ================= CH 08: 8-MINUTE STAGE (14 SLIDES) ================= */
  function renderCh8(el) {
    const totalSpeak = 460;

    function currentSlide() {
      const idx = Math.max(0, Math.min(B.slides.length - 1, S.get().slideIndex || 0));
      return { idx, slide: B.slides[idx] };
    }

    function updateClockAndPace() {
      const { slide } = currentSlide();
      const elp = document.getElementById("stageElapsed");
      const rem = document.getElementById("stageRemain");
      const pace = document.getElementById("stagePaceBadge");
      if (elp) elp.textContent = fmtMMSS(stageElapsed);
      if (rem) {
        const l = totalSpeak - stageElapsed;
        rem.textContent = l >= 0 ? fmtMMSS(l) : "Vượt giờ";
        rem.style.color = l < 60 ? "var(--terra)" : "var(--forest)";
      }
      if (pace) {
        if (!stageRunning && stageElapsed === 0) {
          pace.className = "pace-pill";
          pace.textContent = `Cửa sổ chuẩn: ${slide.time_label} (${slide.duration_sec}s)`;
        } else if (stageElapsed > slide.end_sec) {
          pace.className = "pace-pill behind";
          pace.textContent = `Quá nhịp ${slide.code} (+${stageElapsed - slide.end_sec}s) · Nên bấm Sau →`;
        } else if (stageElapsed < slide.start_sec) {
          pace.className = "pace-pill";
          pace.textContent = `Đang sớm hơn ${slide.code} (${slide.start_sec - stageElapsed}s)`;
        } else {
          pace.className = "pace-pill";
          pace.textContent = `Đúng nhịp ${slide.code} · Còn ${slide.end_sec - stageElapsed}s`;
        }
      }
    }

    function updateStageView() {
      const { idx, slide } = currentSlide();
      const mode = S.get().stageMode || "script";
      let prompterInner = mode === "script"
        ? `<div class="prompter-script">${annotateText(slide.script || "")}</div>`
        : mode === "keywords"
          ? `<ul class="keyword-list">${slide.keywords.map((k) => `<li>${annotateText(k)}</li>`).join("")}</ul>`
          : `<div style="padding:26px 10px;text-align:center;color:var(--ink-muted);"><strong style="color:var(--forest);">Chế độ Thi thật</strong><p style="margin:6px 0 0;">Ẩn chữ — tự trình bày trong <strong>${slide.duration_sec}s</strong> (${esc(slide.time_label)}).</p></div>`;

      document.getElementById("stageModes").querySelectorAll("[data-smode]").forEach((b) => b.classList.toggle("active-tab", b.getAttribute("data-smode") === mode));
      document.getElementById("stageBody").innerHTML = `
        <div class="stage-grid">
          <div>
            <div class="slide-canvas"><img src="${slide.image}?v=6.0" alt="${esc(slide.title)}"/></div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;gap:8px;flex-wrap:wrap;" class="no-print">
              <button type="button" class="btn btn-sm" id="prevSlide" ${idx === 0 ? "disabled" : ""}>← Trước</button>
              <span class="tabular" style="font-size:0.88rem;font-weight:700;">Slide ${idx + 1}/${B.slides.length} · ${esc(slide.time_label)}</span>
              <button type="button" class="btn btn-sm btn-primary" id="nextSlide" ${idx === B.slides.length - 1 ? "disabled" : ""}>Sau →</button>
            </div>
          </div>
          <div class="prompter-box">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;border-bottom:1px solid var(--rule);padding-bottom:8px;margin-bottom:10px;">
              <span class="mono-anchor">${esc(slide.code)} · ${slide.duration_sec}s</span>
              <span class="pace-pill" id="stagePaceBadge"></span>
            </div>
            ${slide.pace_cue ? `<div style="font-size:0.78rem;color:var(--terra);font-weight:600;margin-bottom:8px;">${esc(slide.pace_cue)}</div>` : ""}
            ${prompterInner}
          </div>
        </div>
        <div class="slide-strip no-print">${B.slides.map((sl, i) => `<button type="button" class="slide-pill ${i === idx ? "active" : ""}" data-sidx="${i}">${sl.code}</button>`).join("")}</div>`;

      document.getElementById("stageBody").querySelectorAll("[data-sidx]").forEach((b) => b.addEventListener("click", () => {
        S.setSlideIndex(Number(b.getAttribute("data-sidx")));
        updateStageView();
      }));
      document.getElementById("prevSlide").addEventListener("click", () => {
        if (idx > 0) { S.setSlideIndex(idx - 1); updateStageView(); }
      });
      document.getElementById("nextSlide").addEventListener("click", () => {
        if (idx < B.slides.length - 1) { S.setSlideIndex(idx + 1); updateStageView(); }
      });
      updateClockAndPace();
    }

    const left = totalSpeak - stageElapsed;
    el.innerHTML = `
      ${lessonKickerHtml("ch8")}
      <h1 class="chapter-title">Sân khấu thuyết trình 8 phút</h1>
      ${lessonGoalBoxHtml("ch8")}
      <p class="chapter-lead">Phím tắt: <code>←</code> / <code>→</code> đổi slide, <code>Space</code> chạy / dừng đồng hồ.</p>
      <div class="timer-box no-print">
        <div style="display:flex;align-items:baseline;gap:14px;flex-wrap:wrap;">
          <div><div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);">ĐÃ NÓI</div><div class="timer-readout" id="stageElapsed" aria-live="polite">${fmtMMSS(stageElapsed)}</div></div>
          <div class="tabular" style="font-size:0.88rem;color:var(--ink-muted);">Mục tiêu: <strong>7:40</strong> · Còn: <strong id="stageRemain" style="color:${left < 60 ? "var(--terra)" : "var(--forest)"};">${left >= 0 ? fmtMMSS(left) : "Vượt giờ"}</strong></div>
        </div>
        <div style="display:flex;gap:8px;"><button type="button" class="btn btn-primary" id="stageToggle">${stageRunning ? "Tạm dừng" : "Bắt đầu"}</button><button type="button" class="btn" id="stageReset">Đặt lại</button></div>
      </div>
      <div class="seg-bar no-print" id="stageModes">
        <button type="button" class="btn btn-sm" data-smode="script">1. Đọc lời</button>
        <button type="button" class="btn btn-sm" data-smode="keywords">2. Từ khóa</button>
        <button type="button" class="btn btn-sm" data-smode="exam">3. Thi thật</button>
      </div>
      <div id="stageBody"></div>
    `;

    updateStageView();

    // Expose hook for keyboard ArrowLeft / ArrowRight without full chapter reload
    el._updateStageView = updateStageView;

    document.getElementById("stageToggle").addEventListener("click", () => {
      if (stageRunning) { clearInterval(stageTimer); stageTimer = null; stageRunning = false; }
      else { stageRunning = true; stageTimer = setInterval(() => { stageElapsed++; updateClockAndPace(); }, 1000); }
      document.getElementById("stageToggle").textContent = stageRunning ? "Tạm dừng" : "Bắt đầu";
    });
    document.getElementById("stageReset").addEventListener("click", () => {
      if (stageTimer) { clearInterval(stageTimer); stageTimer = null; }
      stageRunning = false; stageElapsed = 0; updateClockAndPace();
      document.getElementById("stageToggle").textContent = "Bắt đầu";
    });
    el.querySelectorAll("[data-smode]").forEach((b) => b.addEventListener("click", () => {
      S.setStageMode(b.getAttribute("data-smode"));
      updateStageView();
    }));
  }

  /* ================= CH 09: DEFENSE ROOM (7 SEATS, 35 Q&A & SIMULATOR) ================= */
  function renderCh9(el) {
    const c = B.council;
    const topics = ["Tất cả", ...Array.from(new Set(ALL_QA.map((x) => x.topic)))];
    const levels = ["Tất cả", "Cơ bản", "Chuyên sâu", "Điểm dễ nhầm"];
    const wc6 = (C.worked_cases || []).find((w) => w.id === "wc6");

    function updateSeatBox() {
      const seatMember = c.members.find((m) => m.seat === activeSeat) || c.members[0];
      document.getElementById("councilSvgWrap").innerHTML = D.councilSvg(c.members, activeSeat);
      document.getElementById("seatDetailWrap").innerHTML = seatMember
        ? `<span class="mono-anchor">Ghế ${seatMember.seat} · ${esc(seatMember.role)}</span>
           <h3 class="sub-h" style="margin-top:6px;">${esc(seatMember.name)} (${esc(seatMember.unit)})</h3>
           <p style="margin:0 0 8px;"><strong>Trọng tâm ôn:</strong> ${annotateText(seatMember.focus_topic)}</p>
           <button type="button" class="btn btn-sm btn-primary" id="drawSeatQuestion">Rút 1 câu hỏi mô phỏng từ Ghế ${seatMember.seat}</button>`
        : "";
      const drawBtn = document.getElementById("drawSeatQuestion");
      if (drawBtn) drawBtn.addEventListener("click", () => drawMockQuestion(seatMember.seat));
      bindSeatSvg();
    }

    function drawMockQuestion(seatNum) {
      const poolIds = (C.seat_qa_map && C.seat_qa_map[String(seatNum)]) || ALL_QA.map((x) => x.id);
      const candidates = ALL_QA.filter((x) => poolIds.includes(x.id));
      const pick = candidates[Math.floor(Math.random() * candidates.length)] || ALL_QA[0];
      mockDefenseQaId = pick.id;
      qaSec = 30;
      if (qaTimer) { clearInterval(qaTimer); qaTimer = null; }
      const cEl = document.getElementById("qaClock");
      if (cEl) { cEl.textContent = fmtMMSS(qaSec); cEl.classList.remove("warn"); }
      document.getElementById("qaStart").click();

      const member = c.members.find((m) => m.seat === seatNum);
      const box = document.getElementById("mockDefenseBox");
      box.innerHTML = `
        <div class="paper-block accent-terra" style="margin:10px 0;">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
            <span class="mono-anchor warn">Hỏi đáp giả lập · ${member ? esc(member.name) : "Hội đồng"}</span>
            ${lvlBadge(pick.level)}
          </div>
          <div style="font-family:var(--font-serif);font-size:1.08rem;font-weight:700;margin-bottom:8px;">Câu ${pick.id}: ${esc(pick.q)}</div>
          <details class="acc-item" style="margin:6px 0 0;">
            <summary><span>Mở khung đáp án chuẩn 3 phần (sau khi đã tự nói xong)</span><span>▾</span></summary>
            <div class="acc-body">
              <p><strong>1. Trả lời thẳng:</strong> ${annotateText(pick.direct)}</p>
              <p><strong>2. Dẫn căn cứ:</strong> ${annotateText(pick.evidence)}</p>
              <p style="margin:0;color:var(--terra);"><strong>3. Giới hạn trung thực:</strong> ${annotateText(pick.limit)}</p>
            </div>
          </details>
          <div style="margin-top:10px;">
            <button type="button" class="btn btn-sm ${S.get().defensePracticed?.[pick.id] ? "active-tab" : "btn-primary"}" data-mark-qa="${pick.id}">
              ${S.get().defensePracticed?.[pick.id] ? "Đã tự trả lời trôi chảy ✓" : "Tôi đã tự trả lời trôi chảy câu này ✓"}
            </button>
          </div>
        </div>`;
      const markBtn = box.querySelector("[data-mark-qa]");
      if (markBtn) markBtn.addEventListener("click", () => {
        const next = !S.get().defensePracticed?.[pick.id];
        S.markDefensePracticed(pick.id, next);
        markBtn.classList.toggle("active-tab", next);
        markBtn.classList.toggle("btn-primary", !next);
        markBtn.textContent = next ? "Đã tự trả lời trôi chảy ✓" : "Tôi đã tự trả lời trôi chảy câu này ✓";
        renderRail();
        updateQaList();
      });
    }

    function updateQaList() {
      const filtered = ALL_QA.filter((x) => {
        const lvl = x.level === "Bẫy chết người" ? "Điểm dễ nhầm" : x.level;
        return (qaFilterTopic === "Tất cả" || x.topic === qaFilterTopic) && (qaFilterLevel === "Tất cả" || lvl === qaFilterLevel);
      });
      const practiced = S.get().defensePracticed || {};
      const listWrap = document.getElementById("qaListWrap");
      listWrap.innerHTML = filtered.map((item) => `
        <details class="acc-item" data-qaid="${item.id}">
          <summary>
            <span><strong style="color:var(--terra);margin-right:6px;">Câu ${item.id}.</strong> ${esc(item.q)}</span>
            <span style="display:flex;gap:6px;flex-shrink:0;align-items:center;">${practiced[item.id] ? `<span class="mono-anchor">Đã tự nói ✓</span>` : ""}${lvlBadge(item.level)}</span>
          </summary>
          <div class="acc-body">
            <div class="plain-box"><strong>1. Trả lời thẳng:</strong> ${annotateText(item.direct)}</div>
            <div class="apply-box"><strong>2. Dẫn căn cứ:</strong> ${annotateText(item.evidence)}</div>
            <div style="font-size:0.9rem;color:var(--terra);padding:6px 10px;"><strong>3. Giới hạn trung thực:</strong> ${annotateText(item.limit)}</div>
            <div style="margin-top:8px;">
              <button type="button" class="btn btn-sm ${practiced[item.id] ? "active-tab" : ""}" data-qa-done="${item.id}">
                ${practiced[item.id] ? "Đã tự trả lời trôi chảy ✓" : "Đánh dấu tôi đã tự trả lời câu này"}
              </button>
            </div>
          </div>
        </details>
      `).join("");
      listWrap.querySelectorAll("[data-qa-done]").forEach((btn) => btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-qa-done");
        const next = !S.get().defensePracticed?.[qid];
        S.markDefensePracticed(qid, next);
        renderRail();
        updateQaList();
      }));
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch9")}
      <h1 class="chapter-title">Bàn 7 ghế &amp; ${ALL_QA.length} câu hỏi phân tầng</h1>
      ${lessonGoalBoxHtml("ch9")}
      <p class="chapter-lead">Phân 3 cấp độ: <strong>Cơ bản</strong> · <strong>Chuyên sâu</strong> · <strong>Điểm dễ nhầm</strong>. Chọn ghế Thầy/Cô để tập phản xạ 30s như ra họp thật.</p>

      <div class="svg-frame" id="councilSvgWrap"></div>
      <div class="paper-block accent-forest" id="seatDetailWrap" aria-live="polite"></div>

      <div class="timer-box no-print">
        <div><div style="font-size:0.72rem;font-weight:700;color:var(--ink-soft);">TRẢ LỜI NHANH</div><div class="timer-readout" id="qaClock" aria-live="polite">${fmtMMSS(qaSec)}</div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-terra" id="qaStart">Tập 30s</button>
          <button type="button" class="btn" id="qaReset">Đặt lại</button>
          <button type="button" class="btn btn-primary" id="qaRandom">Hỏi ngẫu nhiên!</button>
        </div>
      </div>
      <div id="mockDefenseBox" aria-live="polite"></div>

      <div class="seg-bar no-print" id="qaLvlBar">${levels.map((lv) => `<button type="button" class="btn btn-sm ${qaFilterLevel === lv ? "active-tab" : ""}" data-qlvl="${esc(lv)}">${esc(lv)}</button>`).join("")}</div>
      <div class="seg-bar no-print" id="qaTopicBar">${topics.map((t) => `<button type="button" class="btn btn-sm ${qaFilterTopic === t ? "active-tab" : ""}" data-qtopic="${esc(t)}">${esc(t)}</button>`).join("")}</div>

      <div id="qaListWrap" aria-live="polite"></div>

      ${workedCaseHtml(wc6)}

      <h2 class="section-h">Phân biệt nhanh với HĐ 2 &amp; HĐ 3 (QĐ 2835)</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Hội đồng</th><th>Chủ nhiệm / GVHD</th><th>Điểm khác biệt cốt lõi</th></tr></thead><tbody>
        ${c.compare_councils.map((r, i) => `<tr class="${i === 0 ? "highlight-row" : ""}"><td><strong>${esc(r.council)}</strong></td><td style="font-size:0.84rem;">${esc(r.lead).replace(/\n/g, "<br/>")}</td><td>${annotateText(r.difference)}</td></tr>`).join("")}
      </tbody></table></div>
    `;

    function bindSeatSvg() {
      el.querySelectorAll("[data-seat-pick]").forEach((g) => {
        const pick = () => {
          activeSeat = Number(g.getAttribute("data-seat-pick"));
          updateSeatBox();
        };
        g.addEventListener("click", pick);
        g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
      });
    }

    updateSeatBox();
    updateQaList();

    el.querySelectorAll("[data-qlvl]").forEach((b) => b.addEventListener("click", () => {
      qaFilterLevel = b.getAttribute("data-qlvl");
      el.querySelectorAll("[data-qlvl]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateQaList();
    }));
    el.querySelectorAll("[data-qtopic]").forEach((b) => b.addEventListener("click", () => {
      qaFilterTopic = b.getAttribute("data-qtopic");
      el.querySelectorAll("[data-qtopic]").forEach((x) => x.classList.toggle("active-tab", x === b));
      updateQaList();
    }));
    document.getElementById("qaStart").addEventListener("click", () => {
      if (qaTimer) return;
      qaTimer = setInterval(() => {
        qaSec = Math.max(0, qaSec - 1);
        const cEl = document.getElementById("qaClock");
        if (cEl) { cEl.textContent = fmtMMSS(qaSec); cEl.classList.toggle("warn", qaSec <= 8); }
        if (qaSec === 0) { clearInterval(qaTimer); qaTimer = null; }
      }, 1000);
    });
    document.getElementById("qaReset").addEventListener("click", () => {
      if (qaTimer) { clearInterval(qaTimer); qaTimer = null; }
      qaSec = 30;
      const cEl = document.getElementById("qaClock");
      if (cEl) { cEl.textContent = fmtMMSS(qaSec); cEl.classList.remove("warn"); }
    });
    document.getElementById("qaRandom").addEventListener("click", () => drawMockQuestion(activeSeat));
  }

  /* ================= CH 10: REAL FSRS-5 SPRINT & EXAM (15) ================= */
  function startNewSprint() {
    const info = S.buildSprintQueue(ALL_RECALL, Date.now(), 10);
    sprintState = {
      queue: info.queue,
      idx: 0,
      done: 0,
      reQueued: new Set(),
      dueTotal: info.dueCount,
      newTotal: info.newCount,
      nextDueAt: info.nextDueAt,
      isEarlyPractice: info.isEarlyPractice,
    };
    recallShowHint = false;
    recallShowAns = false;
  }

  function renderCh10(el) {
    if (!sprintState) startNewSprint();

    function renderCh10Body() {
      const st = S.get();
      const now = Date.now();
      const stats = S.getStats(ALL_RECALL.length, B.checklist_default.length, ALL_RECALL_IDS, now);
      const body = document.getElementById("ch10Body");
      let html = "";

      if (ch10Tab === "recall") {
        const sprintDoneAll = !sprintState.queue.length || sprintState.idx >= sprintState.queue.length;
        const freshInfo = S.buildSprintQueue(ALL_RECALL, now, 10);
        const kpi = `
          <div class="kpi-strip tabular">
            <div class="kpi-item"><div class="kpi-val">${stats.recallOk}/${ALL_RECALL.length}</div><div class="kpi-lbl">Thẻ nhớ vững (FSRS R ≥ 75%)</div></div>
            <div class="kpi-item"><div class="kpi-val" style="color:var(--terra);">${freshInfo.dueCount}</div><div class="kpi-lbl">Đến hạn / còn yếu</div></div>
            <div class="kpi-item"><div class="kpi-val">${freshInfo.newCount}</div><div class="kpi-lbl">Thẻ chưa học lần nào</div></div>
            <div class="kpi-item"><div class="kpi-val">${sprintState.done}</div><div class="kpi-lbl">Lượt đã chấm phiên này</div></div>
          </div>`;

        if (sprintDoneAll) {
          const nextTxt = freshInfo.nextDueAt ? F.formatDueDelta(Math.max(0, freshInfo.nextDueAt - now)) : "Đã xong toàn bộ";
          html = kpi + `
            <div class="recall-card" aria-live="polite">
              <span class="mono-anchor">Hoàn thành lượt luyện FSRS-5 ✓</span>
              <div class="recall-prompt">Đã chấm xong ${sprintState.done} lượt trong phiên này!</div>
              <p style="margin:0 0 12px;color:var(--ink-muted);">
                Còn đến hạn ngay: <strong>${freshInfo.dueCount}</strong> thẻ · Thẻ mới chưa học: <strong>${freshInfo.newCount}</strong> · Lượt ôn kế tiếp theo đường cong quên: <strong>${esc(nextTxt)}</strong>.
              </p>
              <button type="button" class="btn btn-primary" id="btnNextSprint">${freshInfo.dueCount + freshInfo.newCount > 0 ? "Luyện tiếp 10 thẻ kế →" : "Ôn lại sớm"}</button>
            </div>`;
        } else {
          const cardId = sprintState.queue[sprintState.idx];
          const card = ALL_RECALL.find((c) => c.id === cardId) || ALL_RECALL[0];
          const fCard = S.getFsrsCard(card.id, now);
          const rPct = F.currentRetrievability(fCard, now);
          const previews = F.previewRatings(fCard, now);
          const legacyNote = !fCard.reps && st.recallRatings[card.id] ? ` · Mốc cũ: ${st.recallRatings[card.id]}` : "";

          html = kpi + `
            <div class="recall-card" aria-live="polite">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;align-items:center;">
                <span class="mono-anchor">${card.id} · ${esc(card.tag)} · Thẻ ${sprintState.idx + 1}/${sprintState.queue.length}${sprintState.isEarlyPractice ? " (Ôn sớm)" : ""}</span>
                <span style="font-size:0.78rem;color:var(--ink-soft);" class="tabular">
                  ${esc(card.anchor)} · ${fCard.reps ? `S=${fmtNum(fCard.stability, 1)}d · D=${fmtNum(fCard.difficulty, 1)} · Nhớ≈${Math.round((rPct || 0) * 100)}%` : `Thẻ mới${legacyNote}`}
                </span>
              </div>
              <div class="recall-prompt">${esc(card.prompt)}</div>
              ${recallShowHint ? `<div class="paper-block accent-amber" style="margin-bottom:10px;"><strong>Gợi ý:</strong> ${annotateText(card.hint)}</div>` : ""}
              ${recallShowAns ? `<div class="paper-block accent-forest" style="margin-bottom:12px;"><strong>Đáp án chuẩn:</strong> ${annotateText(card.answer)}</div>` : ""}
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${!recallShowAns ? `<button type="button" class="btn" id="btnHint">${recallShowHint ? "Ẩn gợi ý" : "Gợi ý nhẹ"}</button>` : ""}
                <button type="button" class="btn btn-primary" id="btnAns">${recallShowAns ? "Ẩn đáp án" : "Mở đáp án"}</button>
              </div>
              ${recallShowAns ? `
                <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--rule);">
                  <div style="font-size:0.82rem;color:var(--ink-muted);margin-bottom:4px;">Chấm mức nhớ theo FSRS-5 (tự tính lịch ôn tối ưu 90%):</div>
                  <div class="fsrs-grade-grid">
                    <button type="button" class="fsrs-grade-btn g1" data-fsrs-grade="1">Quên hẳn<small>${esc(previews[1].intervalLabel)} · lặp lại cuối lượt</small></button>
                    <button type="button" class="fsrs-grade-btn g2" data-fsrs-grade="2">Còn vấp<small>${esc(previews[2].intervalLabel)}</small></button>
                    <button type="button" class="fsrs-grade-btn g3" data-fsrs-grade="3">Nhớ ổn<small>${esc(previews[3].intervalLabel)}</small></button>
                    <button type="button" class="fsrs-grade-btn g4" data-fsrs-grade="4">Thuộc làu<small>${esc(previews[4].intervalLabel)}</small></button>
                  </div>
                </div>` : ""}
            </div>`;
        }
      } else {
        const answers = st.examAnswers || {};
        const submitted = !!st.examSubmitted;
        let score = 0;
        const weakRemedyMap = new Map();
        C.exam_15.forEach((q) => {
          if (answers[q.id] === q.ans) score++;
          else if (submitted) weakRemedyMap.set(q.remedy, (weakRemedyMap.get(q.remedy) || 0) + 1);
        });
        const shownList = (submitted && examFilterWrongOnly)
          ? C.exam_15.filter((q) => answers[q.id] !== q.ans)
          : C.exam_15;

        html = `
          ${submitted ? `<div class="paper-block ${score >= 12 ? "accent-forest" : "accent-terra"}" aria-live="polite">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <strong style="font-family:var(--font-serif);font-size:1.3rem;">Kết quả sát hạch: ${score} / 15 câu đúng</strong>
                <div style="font-size:0.86rem;color:var(--ink-muted);">Cao nhất từng đạt: ${stats.examBest}/15 · ${score >= 13 ? "Đạt chuẩn ≥ 13/15 — Bài 10 đã được đánh dấu hoàn thành ✓. Hãy kết hợp luyện nói 8 phút ở Bài 8 và trả lời miệng ở Bài 9." : "Chưa đạt mốc 13/15 — xem lại các câu sai và bấm học lại bài liên quan."}</div>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                ${score < 15 ? `<button type="button" class="btn btn-sm ${examFilterWrongOnly ? "active-tab" : ""}" id="btnToggleWrong">${examFilterWrongOnly ? "Hiện đủ 15 câu" : `Chỉ xem ${15 - score} câu sai`}</button>` : ""}
                <button type="button" class="btn btn-sm" id="btnExamReset">Làm lại đề</button>
              </div>
            </div>
          </div>` : `<p style="color:var(--ink-muted);margin-top:0;">15 câu tình huống tổng hợp toàn bộ NCKH 2027. Chọn hết rồi bấm <strong>Nộp bài chấm điểm</strong>.</p>`}
          ${shownList.map((q) => {
            const qNum = C.exam_15.indexOf(q) + 1;
            const picked = answers[q.id];
            return `<div class="paper-block">
              <div style="font-weight:700;margin-bottom:8px;">Câu ${qNum}. ${esc(q.q)}</div>
              ${q.opts.map((op, oi) => {
                let cls = "";
                if (submitted) {
                  if (oi === q.ans) cls = "correct";
                  else if (oi === picked && oi !== q.ans) cls = "wrong";
                }
                return `<label class="exam-opt ${cls}"><input type="radio" name="${q.id}" value="${oi}" ${picked === oi ? "checked" : ""} ${submitted ? "disabled" : ""}/><span>${esc(op)}</span></label>`;
              }).join("")}
              ${submitted ? `<div style="font-size:0.86rem;margin-top:8px;padding-top:8px;border-top:1px solid var(--rule);color:var(--ink-muted);"><strong>Giải thích:</strong> ${annotateText(q.explain)} <button type="button" class="btn btn-sm" style="margin-left:8px;" data-ch="${q.remedy}">Ôn lại bài liên quan</button></div>` : ""}
            </div>`;
          }).join("")}
          ${!submitted ? `<button type="button" class="btn btn-primary" id="btnExamSubmit">Nộp bài &amp; Chấm điểm (15 câu)</button>` : ""}`;
      }

      body.innerHTML = html;
      bindPager(body);

      if (ch10Tab === "recall") {
        const bns = document.getElementById("btnNextSprint");
        if (bns) bns.addEventListener("click", () => { startNewSprint(); renderCh10Body(); });
        const bh = document.getElementById("btnHint");
        if (bh) bh.addEventListener("click", () => { recallShowHint = !recallShowHint; renderCh10Body(); });
        const ba = document.getElementById("btnAns");
        if (ba) ba.addEventListener("click", () => { recallShowAns = !recallShowAns; renderCh10Body(); });
        body.querySelectorAll("[data-fsrs-grade]").forEach((btn) => btn.addEventListener("click", () => {
          const cardId = sprintState.queue[sprintState.idx];
          const grade = Number(btn.getAttribute("data-fsrs-grade"));
          S.gradeFsrsCard(cardId, grade, Date.now());
          sprintState.done++;
          // Re-queue failed card ONCE at end of current sprint so user masters it before leaving
          if (grade === 1 && !sprintState.reQueued.has(cardId)) {
            sprintState.reQueued.add(cardId);
            sprintState.queue.push(cardId);
          }
          sprintState.idx++;
          recallShowHint = false;
          recallShowAns = false;
          renderRail();
          renderCh10Body();
        }));
      } else {
        body.querySelectorAll("input[type='radio']").forEach((rd) => rd.addEventListener("change", () => S.setExamAnswer(rd.name, Number(rd.value))));
        const sub = document.getElementById("btnExamSubmit");
        if (sub) sub.addEventListener("click", () => {
          let sc = 0; const a = S.get().examAnswers || {};
          C.exam_15.forEach((q) => { if (a[q.id] === q.ans) sc++; });
          S.submitExam(sc); renderRail(); renderCh10Body();
        });
        const tw = document.getElementById("btnToggleWrong");
        if (tw) tw.addEventListener("click", () => { examFilterWrongOnly = !examFilterWrongOnly; renderCh10Body(); });
        const rst = document.getElementById("btnExamReset");
        if (rst) rst.addEventListener("click", () => { examFilterWrongOnly = false; S.resetExam(); renderCh10Body(); });
      }
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch10")}
      <h1 class="chapter-title">Ôn thẻ ghi nhớ (${ALL_RECALL.length} thẻ) &amp; Thi thử 15 câu</h1>
      ${lessonGoalBoxHtml("ch10")}
      <p class="chapter-lead" style="margin-top:-6px;">Tự nhắc lại kiến thức bằng thuật toán lặp lại ngắt quãng (FSRS-5), rồi làm bài thi thử 15 câu tình huống để đạt mốc <strong>≥ 13/15</strong>.</p>
      <div class="seg-bar no-print">
        <button type="button" class="btn ${ch10Tab === "recall" ? "active-tab" : ""}" data-c10="recall">Ôn thẻ ghi nhớ (${ALL_RECALL.length} thẻ)</button>
        <button type="button" class="btn ${ch10Tab === "exam" ? "active-tab" : ""}" data-c10="exam">Thi thử 15 câu</button>
      </div>
      <div id="ch10Body"></div>
    `;

    renderCh10Body();

    el.querySelectorAll("[data-c10]").forEach((b) => b.addEventListener("click", () => {
      ch10Tab = b.getAttribute("data-c10");
      el.querySelectorAll("[data-c10]").forEach((x) => x.classList.toggle("active-tab", x === b));
      renderCh10Body();
    }));
  }

  /* ================= CH 11: 12-MONTH TIMELINE & SPSS 26 MANUAL ================= */
  function renderCh11(el) {
    el.innerHTML = `
      ${lessonKickerHtml("ch11")}
      <h1 class="chapter-title">Lộ trình 12 tháng &amp; Cẩm nang SPSS 26 (A–Z)</h1>
      ${lessonGoalBoxHtml("ch11")}
      <p class="chapter-lead">Học trước để sau khi ký Hợp đồng <code>CS12</code>, bạn mở SPSS là làm đúng chuẩn từ bước khai báo biến đến xuất bảng hồi quy OLS 2 khối.</p>

      <h2 class="section-h">1. Tiến độ thực hiện 12 tháng (Mục 15.2 nguyên bản)</h2>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>STT</th><th>Nội dung công việc</th><th>Thời gian</th><th>Sản phẩm</th><th>Người thực hiện</th></tr></thead><tbody>
        ${B.schedule.map((sc) => `<tr><td class="num">${esc(sc.stt)}</td><td>${annotateText(sc.task)}</td><td style="white-space:nowrap;">${esc(sc.period)}</td><td style="font-size:0.84rem;">${annotateText(sc.product)}</td><td style="font-size:0.8rem;color:var(--ink-muted);">${esc(sc.owners)}</td></tr>`).join("")}
      </tbody></table></div>

      <h2 class="section-h">2. Cẩm nang thao tác SPSS 26 (7 bước chi tiết)</h2>
      ${C.spss_manual.map((st) => `
        <div class="paper-block">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <strong style="font-family:var(--font-serif);font-size:1.05rem;">Bước ${st.step} · ${esc(st.name)}</strong>
            <span class="mono-anchor">${esc(st.menu)}</span>
          </div>
          <p style="margin:8px 0 4px;">${annotateText(st.action)}</p>
          <p style="margin:0;font-size:0.88rem;color:var(--forest);"><strong>Kiểm tra bắt buộc:</strong> ${annotateText(st.check)}</p>
        </div>
      `).join("")}

      <h2 class="section-h">3. Bộ lệnh SPSS Syntax chạy nhanh (bấm sao chép khi làm thật)</h2>
      ${(C.spss_syntax || []).map((sy, idx) => `
        <div class="paper-block">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <strong>${esc(sy.title)}</strong>
            <button type="button" class="btn btn-sm" data-copysyn="${idx}">Sao chép lệnh</button>
          </div>
          <pre class="code-block">${esc(sy.code)}</pre>
        </div>
      `).join("")}
    `;

    el.querySelectorAll("[data-copysyn]").forEach((b) => b.addEventListener("click", () => {
      const sy = C.spss_syntax[Number(b.getAttribute("data-copysyn"))];
      if (!sy) return;
      navigator.clipboard?.writeText(sy.code).then(() => { b.textContent = "Đã sao chép ✓"; }).catch(() => {});
    }));
  }

  /* ================= CH 12: COUNCIL DAY, BUDGET 15M & CS10 NOTES ================= */
  function renderCh12(el) {
    const c = B.council;
    const b = B.budget;
    const chk = S.get().checklist || {};
    const wc5 = (C.worked_cases || []).find((w) => w.id === "wc5");

    function updateBudgetView() {
      document.getElementById("budgetSvgWrap").innerHTML = D.budgetSvg(b, budgetMode);
    }

    el.innerHTML = `
      ${lessonKickerHtml("ch12")}
      <h1 class="chapter-title">Ngày ra Hội đồng &amp; Dự toán Mẫu 3b</h1>
      ${lessonGoalBoxHtml("ch12")}
      <p class="chapter-lead">Cách giải trình tên đề tài lệch QĐ 2835, biểu đồ dự toán 15 triệu (Mẫu 3b), kịch bản xử lý tình huống bất ngờ và checklist chuẩn bị.</p>

      <div class="paper-block accent-forest"><strong>Lịch họp Hội đồng chính thức (CS10):</strong> <strong>09:00 sáng Thứ 3, ngày 22/12/2026</strong> tại <strong>Văn phòng Bộ môn TTKT – Luật</strong> · GVHD: ThS. Phạm Nghiêm Hồng Ngọc Bích.</div>

      <h2 class="section-h">1. Tên đề tài lệch QĐ 2835 ↔ CS8b</h2>
      <div class="paper-block accent-terra">
        <div style="font-size:0.88rem;"><strong>QĐ 2835:</strong> ${esc(c.name_qd)}</div>
        <div style="font-size:0.88rem;margin-top:6px;"><strong>CS8b mới:</strong> ${esc(c.name_cs8b)}</div>
        <ul style="margin:8px 0 0;padding-left:18px;font-size:0.88rem;">${c.name_diffs.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      </div>
      <h3 class="sub-h">Lời trình bày trực tiếp khi ra họp (đúng ý Cô Bích dặn)</h3>
      <div class="quote-box">${annotateText(c.say_at_meeting)}</div>
      <details class="acc-item" style="margin-top:10px;">
        <summary><span><strong>Tài liệu họp:</strong> Tin nhắn mẫu gửi 2 file Thuyết minh lên nhóm Zalo Hội đồng</span><span>▾</span></summary>
        <div class="acc-body">
          <div class="quote-box" style="margin:6px 0 8px;">${esc(c.zalo_message)}</div>
          <button type="button" class="btn btn-sm no-print" id="copyZalo">Sao chép tin nhắn mẫu</button>
        </div>
      </details>

      <h2 class="section-h">2. Dải dự toán 15.000.000 đ (đồng bộ 100% Slide 12 &amp; Mẫu 3b)</h2>
      <div class="seg-bar no-print">
        <button type="button" class="btn btn-sm ${budgetMode === "mau3b" ? "active-tab" : ""}" data-bmode="mau3b">Mẫu 3b / CS10 (K09 = 750k)</button>
        <button type="button" class="btn btn-sm ${budgetMode === "submitted" ? "active-tab" : ""}" data-bmode="submitted">Bản nộp Mục 19 (K09 = 725k)</button>
      </div>
      <div class="svg-frame" id="budgetSvgWrap"></div>
      <div class="tbl-wrap"><table class="ed-table"><thead><tr><th>Khoản</th><th>Nội dung</th><th class="num">Bản nộp</th><th class="num">Mẫu 3b</th><th>Ghi chú</th></tr></thead><tbody>
        ${b.items.map((it) => `<tr class="${it.submitted !== it.mau3b ? "highlight-row" : ""}"><td><strong>${it.code}</strong></td><td>${esc(it.name)}</td><td class="num">${D.fmtMoney(it.submitted)}</td><td class="num">${D.fmtMoney(it.mau3b)}</td><td style="font-size:0.82rem;color:var(--ink-muted);">${annotateText(it.note)}</td></tr>`).join("")}
      </tbody></table></div>
      <p style="font-size:0.84rem;color:var(--ink-muted);">Các khoản không phát sinh (0 đ): ${esc(b.zero_items.join(" · "))}</p>
      <div class="paper-block"><strong>Tách riêng Mẫu File 4:</strong> ${annotateText(b.file4_note)}</div>

      ${workedCaseHtml(wc5)}

      <h2 class="section-h">3. Kịch bản cứu nguy khi gặp tình huống bất ngờ</h2>
      ${(C.emergency_playbooks || []).map((em) => `
        <details class="acc-item">
          <summary><span><strong>${esc(em.title)}</strong></span><span class="mono-anchor warn">${esc(em.tag)}</span></summary>
          <div class="acc-body"><div class="quote-box" style="margin:6px 0 0;">${annotateText(em.script)}</div></div>
        </details>
      `).join("")}

      <h2 class="section-h">4. Checklist trước &amp; trong ngày ra Hội đồng</h2>
      <ul class="check-list">
        ${B.checklist_default.map((item) => `<li><label class="${chk[item.id] ? "done" : ""}"><input type="checkbox" data-chk="${item.id}" ${chk[item.id] ? "checked" : ""}/><span><strong style="color:var(--forest);font-size:0.78rem;">[${esc(item.group)}]</strong> ${esc(item.text)}</span></label></li>`).join("")}
      </ul>
    `;

    updateBudgetView();

    document.getElementById("copyZalo").addEventListener("click", () => {
      navigator.clipboard?.writeText(c.zalo_message).then(() => { document.getElementById("copyZalo").textContent = "Đã sao chép ✓"; }).catch(() => {});
    });
    el.querySelectorAll("[data-bmode]").forEach((btn) => btn.addEventListener("click", () => {
      budgetMode = btn.getAttribute("data-bmode");
      el.querySelectorAll("[data-bmode]").forEach((x) => x.classList.toggle("active-tab", x === btn));
      updateBudgetView();
    }));
    el.querySelectorAll("[data-chk]").forEach((cb) => cb.addEventListener("change", () => {
      S.toggleChecklist(cb.getAttribute("data-chk"), cb.checked);
      cb.closest("label").classList.toggle("done", cb.checked);
      renderRail();
    }));
  }

  /* ================= GLOBAL SEARCH (Ctrl+K) ================= */
  let searchReturnFocus = null;
  function openSearch() {
    searchReturnFocus = document.activeElement;
    const bd = document.getElementById("searchBackdrop");
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");
    const inp = document.getElementById("globalSearchInput");
    inp.value = "";
    inp.focus();
    renderSearchHits("");
  }
  function closeSearch() {
    const bd = document.getElementById("searchBackdrop");
    if (!bd.classList.contains("open")) return;
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    if (searchReturnFocus && document.body.contains(searchReturnFocus)) searchReturnFocus.focus();
  }
  function renderSearchHits(raw) {
    const q = raw.trim().toLowerCase();
    const hits = [];
    CHAPTERS.forEach((c) => {
      if (!q || `${c.num} ${c.label}`.toLowerCase().includes(q)) hits.push({ ch: c.id, title: `${c.label}`, sub: "Mở trực tiếp bài học / mục tra cứu" });
    });
    if (q.length >= 1) {
      C.glossary.forEach((g) => {
        if (`${g.term} ${g.abbr} ${g.plain}`.toLowerCase().includes(q)) {
          hits.push({ ch: "ch7", tab: "glossary", q: g.abbr || g.term, title: `Từ điển: ${g.term}${g.abbr ? ` (${g.abbr})` : ""}`, sub: g.plain });
        }
      });
      ALL_QA.forEach((item) => {
        if (`${item.q} ${item.direct} ${item.topic}`.toLowerCase().includes(q)) {
          hits.push({ ch: "ch9", qaId: String(item.id), title: `Phản biện Câu ${item.id} (${item.level === "Bẫy chết người" ? "Điểm dễ nhầm" : item.level})`, sub: item.q });
        }
      });
      B.references.forEach((r) => {
        if (`${r.authors} ${r.title} ${r.tag}`.toLowerCase().includes(q)) {
          hits.push({ ch: "ch7", tab: "refs", q: r.authors, title: `Nguồn #${r.index}: ${r.authors} (${r.year})`, sub: r.title });
        }
      });
      (B.full_text_sections || []).forEach((s) => {
        if (s.heading.toLowerCase().includes(q) || (s.paragraphs || []).some((p) => p.toLowerCase().includes(q))) {
          hits.push({ ch: "ch5", tab: "reader", q: s.heading, title: `Toàn văn 26 trang: ${s.heading}`, sub: "Mở đúng mục trong toàn văn" });
        }
      });
    }
    const resEl = document.getElementById("globalSearchResults");
    resEl.innerHTML = hits.slice(0, 24).map((h) => `
      <button type="button" class="search-hit" data-goto="${h.ch}" ${h.tab ? `data-tab="${esc(h.tab)}"` : ""} ${h.q ? `data-q="${esc(h.q)}"` : ""} ${h.qaId ? `data-qaid="${esc(h.qaId)}"` : ""}>
        <div class="search-hit-title">${esc(h.title)}</div>
        <div class="search-hit-sub">${esc(h.sub.slice(0, 120))}</div>
      </button>
    `).join("") || `<div style="padding:18px;text-align:center;color:var(--ink-muted);">Không tìm thấy kết quả phù hợp.</div>`;
    resEl.querySelectorAll("[data-goto]").forEach((btn) => btn.addEventListener("click", () => {
      const targetCh = btn.getAttribute("data-goto");
      const tab = btn.getAttribute("data-tab");
      const sq = btn.getAttribute("data-q");
      const qaid = btn.getAttribute("data-qaid");
      if (targetCh === "ch7") {
        ch7Tab = tab || "glossary";
        ch7Cat = "Tất cả";
        ch7Search = sq || "";
      } else if (targetCh === "ch5") {
        ch5Tab = tab || "reader";
        ch5Search = sq || "";
      } else if (targetCh === "ch9" && qaid) {
        qaFilterLevel = "Tất cả";
        qaFilterTopic = "Tất cả";
      }
      closeSearch();
      goChapter(targetCh);
      if (targetCh === "ch9" && qaid) {
        const qaEl = document.querySelector(`[data-qaid="${qaid}"]`);
        if (qaEl) {
          qaEl.open = true;
          qaEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }));
  }

  /* ---------- Backup / Restore Modal ---------- */
  let backupReturnFocus = null;
  function openBackupModal() {
    backupReturnFocus = document.activeElement;
    const bd = document.getElementById("backupBackdrop");
    if (!bd) return;
    const fb = document.getElementById("importFeedback");
    if (fb) fb.textContent = "";
    bd.classList.add("open");
    bd.setAttribute("aria-hidden", "false");
    const closeBtn = document.getElementById("closeBackupBtn");
    if (closeBtn) closeBtn.focus();
  }
  function closeBackupModal() {
    const bd = document.getElementById("backupBackdrop");
    if (!bd || !bd.classList.contains("open")) return;
    bd.classList.remove("open");
    bd.setAttribute("aria-hidden", "true");
    if (backupReturnFocus && document.body.contains(backupReturnFocus)) backupReturnFocus.focus();
  }

  /* ---------- Mobile Nav Drawer & Modal Escape Handling ---------- */
  function closeMobileNav() {
    document.getElementById("navRail").classList.remove("open");
    document.getElementById("mobileBackdrop").classList.remove("open");
    document.getElementById("mobileMenuBtn").setAttribute("aria-expanded", "false");
  }
  function openMobileNav() {
    document.getElementById("navRail").classList.add("open");
    document.getElementById("mobileBackdrop").classList.add("open");
    document.getElementById("mobileMenuBtn").setAttribute("aria-expanded", "true");
  }

  document.getElementById("openSearchBtn").addEventListener("click", openSearch);
  document.getElementById("mobileSearchBtn").addEventListener("click", openSearch);
  document.getElementById("mobileSettingsBtn").addEventListener("click", openSettings);
  document.getElementById("closeSettingsBtn").addEventListener("click", closeSettings);
  document.getElementById("settingsBackdrop").addEventListener("click", closeSettings);
  document.getElementById("closeSearchBtn").addEventListener("click", closeSearch);
  document.getElementById("searchBackdrop").addEventListener("click", (e) => { if (e.target.id === "searchBackdrop") closeSearch(); });
  document.getElementById("globalSearchInput").addEventListener("input", (e) => renderSearchHits(e.target.value));

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    const isOpen = document.getElementById("navRail").classList.contains("open");
    if (isOpen) closeMobileNav(); else openMobileNav();
  });
  document.getElementById("mobileBackdrop").addEventListener("click", closeMobileNav);

  document.getElementById("closeDossierBtn").addEventListener("click", closeDossier);
  document.getElementById("dossierBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "dossierBackdrop") closeDossier();
  });
  document.getElementById("printDossierBtn").addEventListener("click", printDossier);

  document.getElementById("closeBackupBtn").addEventListener("click", closeBackupModal);
  document.getElementById("backupBackdrop").addEventListener("click", (e) => {
    if (e.target.id === "backupBackdrop") closeBackupModal();
  });
  document.getElementById("btnExport").addEventListener("click", () => S.exportJson());
  document.getElementById("inpImport").addEventListener("change", (e) => {
    const f = e.target.files[0]; if (!f) return;
    const fb = document.getElementById("importFeedback");
    S.importJson(f, (res) => {
      if (res.ok) {
        fb.style.color = "var(--forest)";
        fb.textContent = "Đã khôi phục tiến độ thành công ✓";
        sprintState = null;
        goChapter(S.get().lastChapter || "home");
      } else {
        fb.style.color = "var(--terra)";
        fb.textContent = `Lỗi nhập: ${res.error}`;
      }
    });
  });
  document.getElementById("btnResetProgress").addEventListener("click", () => {
    if (!window.confirm("Bạn chắc chắn muốn đặt lại toàn bộ tiến độ học tập về 0%? Hãy xuất sao lưu JSON trước nếu cần giữ lại.")) return;
    S.resetAll();
    sprintState = null;
    closeBackupModal();
    goChapter("home");
  });

  window.addEventListener("popstate", () => {
    if (navStack.length > 0) {
      goBack();
    }
  });

  function trapFocusInModal(container, e) {
    if (!container || e.key !== "Tab") return;
    const focusables = Array.from(
      container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((node) => node.offsetParent !== null || getComputedStyle(node).position === "fixed");
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first || !container.contains(document.activeElement)) {
        e.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last || !container.contains(document.activeElement)) {
      e.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key === "ArrowLeft" && navStack.length > 0) {
      e.preventDefault();
      goBack();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault(); openSearch(); return;
    }
    if (e.key === "Tab") {
      const dr = document.getElementById("settingsDrawer");
      if (dr && dr.classList.contains("open")) { trapFocusInModal(dr, e); return; }
      const sb = document.getElementById("searchBackdrop");
      if (sb && sb.classList.contains("open")) { trapFocusInModal(sb, e); return; }
      const kb = document.getElementById("kpiBackdrop");
      if (kb && kb.classList.contains("open")) { trapFocusInModal(kb, e); return; }
      const db = document.getElementById("dossierBackdrop");
      if (db && db.classList.contains("open")) { trapFocusInModal(db, e); return; }
      const bb = document.getElementById("backupBackdrop");
      if (bb && bb.classList.contains("open")) { trapFocusInModal(bb, e); return; }
    }
    if (e.key === "Escape") {
      closeGloss(true);
      closeKpiPopover(true);
      closeSearch();
      closeDossier();
      closeBackupModal();
      closeSettings();
      closeMobileNav();
      return;
    }
    if (S.get().lastChapter !== "ch8") return;
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    const chEl = document.getElementById("chapterContent");
    if (e.key === "ArrowRight") {
      const i = S.get().slideIndex || 0;
      if (i < B.slides.length - 1) {
        S.setSlideIndex(i + 1);
        if (chEl && chEl._updateStageView) chEl._updateStageView();
      }
    } else if (e.key === "ArrowLeft") {
      const i = S.get().slideIndex || 0;
      if (i > 0) {
        S.setSlideIndex(i - 1);
        if (chEl && chEl._updateStageView) chEl._updateStageView();
      }
    } else if (e.key === " ") {
      e.preventDefault();
      const btn = document.getElementById("stageToggle");
      if (btn) btn.click();
    }
  });

  // Always boot at unified Course Home (resume button tracks lastLesson)
  goChapter("home");
})();
