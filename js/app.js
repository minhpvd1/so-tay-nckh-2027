/* Khóa học NCKH 2027 · v6.4 — Chuẩn hóa 49 thuật ngữ 5 tầng & Popover (CS8b 19/12 Synced) */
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
    ch1: { num: "01", stage: "Chặng 1", kicker: "Chặng 1 · Hiểu nhóm mình đang nghiên cứu gì", mins: "", goal: "Nắm toàn bộ khung đề tài ở Tab Tổng quan trực quan (hoặc đọc 8 mục ở Tab Nội dung chi tiết) và tự kể mạch lạc trong 45 giây." },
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
  let ch1TimeOpen = null;
  let ch1SpssOpen = null;
  let ch1StoryPick = "NA";
  let ch1TitlePick = "rel";
  let ch1GapPick = "g1";
  let ch1VarPick = "NA";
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
            <strong>Câu trả lời 30s trước Hội đồng:</strong> <em>"${annotateText(wc.defense_30s)}"</em>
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
    return `<div class="gloss-strip no-print"><span style="color:var(--ink-soft);font-weight:700;">Bấm tra nhanh thuật ngữ:</span>${found.map((g) => `<button type="button" class="gloss-chip" data-gloss="${esc(g.abbr || g.term)}" aria-expanded="false">${esc(g.abbr || g.term)}</button>`).join("")}</div>`;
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
        <div class="gloss-label">Tránh nhầm trước Hội đồng</div>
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

    function storyDetailHtml(pickId) {
      const st = vc.story;
      if (pickId === "CA") {
        return `
          <div class="ch1-detail-head">
            <img src="${esc(vc.model.y.icon)}" alt="CA" class="ch1-mini-ico" onerror="this.style.display='none'"/>
            <div>
              <span class="mono-anchor">Biến phụ thuộc (Y) · Cần kiểm chứng</span>
              <h3 class="sub-h" style="margin:2px 0 0;">CA · Khả năng thích ứng nghề nghiệp (12 mục CAAS-SF)</h3>
            </div>
          </div>
          <div class="book-callout amber" style="margin:10px 0 6px;">
            <span class="book-callout-tag">Giới hạn không được đoán mò</span>
            <div>${proseText(st.ca_guardrail)}</div>
          </div>
          <div class="ch1-fourc-row">
            ${vc.model.y.four_c.map((c4) => `<span class="ch1-fourc-pill"><strong>${esc(c4.en)}</strong> · ${esc(c4.vi)}</span>`).join("")}
          </div>`;
      }
      const ex = st.examples.find((x) => x.id === pickId) || st.examples[0];
      return `
        <div class="ch1-detail-head">
          <img src="${esc(ex.icon)}" alt="${esc(ex.id)}" class="ch1-mini-ico" onerror="this.style.display='none'"/>
          <div>
            <span class="mono-anchor">${esc(ex.id)} · ${esc(ex.items)}</span>
            <h3 class="sub-h" style="margin:2px 0 0;">${esc(ex.name)}</h3>
          </div>
        </div>
        <div class="distinction-grid" style="margin:10px 0 4px;">
          <div class="speak-avoid">
            <span class="speak-badge">SV 1 · Copy–paste</span>
            <div style="font-size:0.9rem;">${proseText(ex.sv1)}</div>
          </div>
          <div class="speak-say">
            <span class="speak-badge">SV 2 · Có năng lực</span>
            <div style="font-size:0.9rem;">${proseText(ex.sv2)}</div>
          </div>
        </div>`;
    }

    function titleDetailHtml(pickId) {
      const tc = vc.title_check;
      const seg = tc.segments.find((x) => x.id === pickId) || tc.segments[0];
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
          <span class="mono-anchor">${esc(seg.label)}</span>
          <span class="ch1-status-tag ${seg.changed ? "changed" : "kept"}">${seg.changed ? "Đã chỉnh so với QĐ 2835" : "Giữ nguyên khái niệm"}</span>
        </div>
        <div class="distinction-grid" style="margin:0 0 8px;">
          <div class="distinction-card">
            <div class="book-callout-tag" style="color:var(--terra);">Trên QĐ 2835 (18/12/2026)</div>
            <div style="font-size:0.9rem;">${proseText(seg.qd2835)}</div>
          </div>
          <div class="distinction-card right">
            <div class="book-callout-tag">Trên Thuyết minh CS8b</div>
            <div style="font-size:0.9rem;font-weight:600;">${proseText(seg.cs8b)}</div>
          </div>
        </div>
        <div style="font-size:0.88rem;color:var(--ink-muted);"><strong>Lý do học thuật:</strong> ${proseText(seg.why)}</div>`;
    }

    function gapDetailHtml(pickId) {
      const gp = vc.gaps.find((x) => x.id === pickId) || vc.gaps[0];
      return `
        <span class="mono-anchor">${esc(gp.label)}</span>
        <div class="distinction-grid" style="margin:8px 0 6px;">
          <div class="distinction-card">
            <div class="book-callout-tag" style="color:var(--terra);">Phần còn thiếu</div>
            <div style="font-size:0.9rem;">${proseText(gp.gap)}</div>
          </div>
          <div class="distinction-card right">
            <div class="book-callout-tag">Đề tài 2027 đáp ứng</div>
            <div style="font-size:0.9rem;">${proseText(gp.response)}</div>
          </div>
        </div>
        ${sourceJumpButtonsHtml(gp.source_refs)}`;
    }

    function varDetailHtml(pickId) {
      const m = vc.model;
      if (pickId === "CA") {
        return `
          <div class="ch1-detail-head">
            <img src="${esc(m.y.icon)}" alt="CA" class="ch1-mini-ico" onerror="this.style.display='none'"/>
            <div>
              <span class="mono-anchor">Biến phụ thuộc (Y) · ${esc(m.y.items)}</span>
              <h3 class="sub-h" style="margin:2px 0 0;">${esc(m.y.label)}</h3>
            </div>
          </div>
          <p style="margin:8px 0 6px;font-size:0.9rem;">Đo 4 nguồn lực tâm lý tự điều chỉnh (Savickas &amp; Porfeli, 2012; Maggiori và cs., 2017) ngay khi sinh viên còn đang học:</p>
          <div class="ch1-fourc-row">
            ${m.y.four_c.map((c4) => `<span class="ch1-fourc-pill"><strong>${esc(c4.en)}</strong> · ${esc(c4.vi)}</span>`).join("")}
          </div>`;
      }
      if (pickId === "CTRL") {
        return `
          <span class="mono-anchor">Khối 1 OLS · Kiểm soát đặc điểm nền</span>
          <h3 class="sub-h" style="margin:6px 0;">Tách phần nền cá nhân trước khi đánh giá 4 năng lực GenAI</h3>
          <div class="ch1-fourc-row">
            ${m.controls.map((ct) => `<span class="ch1-fourc-pill">${esc(ct.label)}</span>`).join("")}
          </div>
          <div style="font-size:0.84rem;color:var(--ink-muted);margin-top:8px;">${proseText(m.control_note)}</div>`;
      }
      const xNode = m.x.find((item) => item.id === pickId) || m.x[0];
      const storyEx = vc.story.examples.find((ex) => ex.id === xNode.id);
      return `
        <div class="ch1-detail-head">
          <img src="${esc(xNode.icon)}" alt="${esc(xNode.id)}" class="ch1-mini-ico" onerror="this.style.display='none'"/>
          <div>
            <span class="mono-anchor">Biến độc lập (X) · 4 mục GenAI-LLs</span>
            <h3 class="sub-h" style="margin:2px 0 0;">${esc(xNode.id)} · ${esc(xNode.label)}</h3>
          </div>
        </div>
        ${storyEx ? `<div class="apply-box" style="margin:10px 0 0;"><strong>Biểu hiện đo lường:</strong> ${proseText(storyEx.sv2)}</div>` : ""}`;
    }

    function compactOnionDetailHtml(layerObj) {
      const ov = (vc.onion || []).find((o) => o.layer_id === layerObj.id);
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
          <span class="mono-anchor">Lớp ${Number(layerObj.ring)} · ${esc(layerObj.name)}</span>
          <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-onion">Xem bản đầy đủ lớp này →</button>
        </div>
        <div class="apply-box" style="margin-bottom:8px;"><strong>Nhóm chọn:</strong> ${proseText(ov ? ov.choice : layerObj.ours)}</div>
        <div class="book-callout warn" style="margin:0;"><span class="book-callout-tag">Giới hạn cốt lõi</span><div>${proseText(ov ? ov.caveat : layerObj.limit)}</div></div>`;
    }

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

    function kpiDrawerHtml(pickId) {
      const kp = vc.kpis.find((x) => x.id === pickId);
      if (!kp || !kp.deep) return "";
      const dp = kp.deep;
      const samplingTbl = dp.show_sampling_table ? `
        <div class="tbl-wrap" style="margin:10px 0 8px;">
          <table class="ed-table ch1-mini-table">
            <thead><tr><th>Ngành</th><th class="num">Nₕ</th><th class="num">Lớp (C/DP)</th><th class="num">nₕ</th></tr></thead>
            <tbody>
              ${(B.sampling || []).map((r) => `
                <tr>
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
      return `
        <div class="ch1-drill-head">
          <div>
            <span class="mono-anchor">Chi tiết sâu · ${esc(kp.label)}</span>
            <h3 class="sub-h" style="margin:3px 0 0;">${esc(dp.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm no-print" data-close-drawer="kpi">✕ Thu gọn</button>
        </div>
        <ul class="ch1-drill-list">
          ${(dp.bullets || []).map((b) => `<li>${proseText(b)}</li>`).join("")}
        </ul>
        ${samplingTbl}
        ${dp.trap ? `<div class="book-callout warn" style="margin:8px 0;"><span class="book-callout-tag">Bẫy cần tránh trước Hội đồng</span><div>${proseText(dp.trap)}</div></div>` : ""}
        <div class="ch1-drill-foot no-print">
          ${sourceJumpButtonsHtml(dp.source_refs)}
          ${dp.book_sec ? `<button type="button" class="source-jump-btn" data-open-book-sec="${esc(dp.book_sec)}">Xem chi tiết ở Tab 2 →</button>` : ""}
        </div>`;
    }

    function timeDrawerHtml(pickId) {
      const tm = vc.timeline.find((x) => x.id === pickId);
      if (!tm || !tm.deep) return "";
      const dp = tm.deep;
      return `
        <div class="ch1-drill-head">
          <div>
            <span class="mono-anchor">Chi tiết mốc · ${esc(tm.when)}</span>
            <h3 class="sub-h" style="margin:3px 0 0;">${esc(dp.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm no-print" data-close-drawer="time">✕ Thu gọn</button>
        </div>
        <ul class="ch1-drill-list">
          ${(dp.bullets || []).map((b) => `<li>${proseText(b)}</li>`).join("")}
        </ul>
        ${dp.say_tip ? `<div class="apply-box" style="margin:8px 0;"><strong>Câu nói 15 giây gợi ý:</strong> <em>${proseText(dp.say_tip)}</em></div>` : ""}
        <div class="ch1-drill-foot no-print">
          ${sourceJumpButtonsHtml(dp.source_refs)}
          <button type="button" class="source-jump-btn" data-open-book-sec="sec-scope">Xem chi tiết ở Tab 2 →</button>
        </div>`;
    }

    function spssDrawerHtml(pickId) {
      const sp = vc.spss_steps.find((x) => x.id === pickId);
      if (!sp || !sp.deep) return "";
      const dp = sp.deep;
      return `
        <div class="ch1-drill-head">
          <div>
            <span class="mono-anchor">Chi tiết kỹ thuật · ${esc(sp.label)}</span>
            <h3 class="sub-h" style="margin:3px 0 0;">${esc(dp.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm no-print" data-close-drawer="spss">✕ Thu gọn</button>
        </div>
        <div class="plain-box" style="margin:8px 0;"><strong>Hiểu đời thường:</strong> ${proseText(dp.meaning)}</div>
        <div class="apply-box" style="margin:8px 0;"><strong>Ngưỡng chuẩn CS8b §14.2d:</strong> ${proseText(dp.thresholds)}</div>
        <div class="book-callout warn" style="margin:8px 0;"><span class="book-callout-tag">Nhánh dừng / Kỷ luật trung thực</span><div>${proseText(dp.stop_rule)}</div></div>
        <div class="ch1-drill-foot no-print">
          ${sourceJumpButtonsHtml(dp.source_refs)}
          <button type="button" class="source-jump-btn" data-open-book-sec="sec-onion">Xem chi tiết ở Tab 2 →</button>
        </div>`;
    }

    function renderVisualPanelHtml() {
      const tc = vc.title_check;
      const st = vc.story;
      const rp = vc.reports;
      const m = vc.model;
      return `
        <div class="ch1-visual">
          <!-- 1. KPI Strip -->
          <section class="ch1-vis-block" aria-label="4 con số xương sống của đề tài">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 1 · 4 con số cốt lõi (CS8b 19/12)</span>
              <span class="ch1-pace-note">Bấm vào từng thẻ để xem chi tiết</span>
            </div>
            <div class="ch1-kpi-grid">
              ${vc.kpis.map((kp) => `
                <button type="button" class="ch1-kpi-card ch1-clickable ${ch1KpiOpen === kp.id ? "is-open" : ""}" data-kpi-pick="${esc(kp.id)}" aria-expanded="${ch1KpiOpen === kp.id}">
                  <img src="${esc(kp.icon)}" alt="" class="ch1-kpi-ico" width="44" height="44" onerror="this.style.display='none'"/>
                  <div class="ch1-kpi-meta">
                    <div class="ch1-kpi-label">${esc(kp.label)}</div>
                    <div class="ch1-kpi-val">${esc(kp.value)}</div>
                    <div class="ch1-kpi-qual">${esc(kp.qualifier)}</div>
                    <div class="ch1-tap-hint">${ch1KpiOpen === kp.id ? "Đang mở chi tiết ▴" : "Bấm xem chi tiết ▾"}</div>
                  </div>
                </button>
              `).join("")}
            </div>
            <div class="ch1-drill-drawer" data-kpi-drawer aria-live="polite" ${!ch1KpiOpen ? "hidden" : ""}>${ch1KpiOpen ? kpiDrawerHtml(ch1KpiOpen) : ""}</div>
          </section>

          <!-- 2. Story + Interactive Contrast SVG -->
          <section class="ch1-vis-block" id="vis-story">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 2 · Tình huống mở đầu &amp; 4 năng lực</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-context">Đọc luận giải đầy đủ →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">Hai sinh viên cùng mở ChatGPT mỗi ngày — khác nhau ở đâu?</h2>
            <div class="ch1-figure">
              <img src="${esc(st.image)}" alt="${esc(st.alt)}" class="ch1-story-img"/>
              <div>
                <p class="book-prose" style="margin:0 0 8px;font-size:0.96rem;">${proseText(st.setup)}</p>
                <div class="ch1-pill-row" role="group" aria-label="Chọn 4 năng lực hoặc CA">
                  ${st.examples.map((ex) => `
                    <button type="button" class="btn btn-sm ${ch1StoryPick === ex.id ? "active-tab" : ""}" data-story-btn="${esc(ex.id)}">${esc(ex.id)}</button>
                  `).join("")}
                  <button type="button" class="btn btn-sm ${ch1StoryPick === "CA" ? "active-tab" : ""}" data-story-btn="CA">CA (?)</button>
                </div>
              </div>
            </div>
            <div class="svg-frame ch1-diagram" data-story-svg>${D.ch1StudentContrastSvg(st.examples, ch1StoryPick)}</div>
            <div class="paper-block accent-forest ch1-detail" data-story-detail aria-live="polite">${storyDetailHtml(ch1StoryPick)}</div>
            ${sourceJumpButtonsHtml(st.source_refs)}
          </section>

          <!-- 3. Title Anatomy + CS10 + 3 Councils -->
          <section class="ch1-vis-block" id="vis-title">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 3 · Cấu trúc tên đề tài &amp; QĐ 2835</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-title">Xem bảng đối chiếu sâu →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">4 cụm tên đề tài CS8b · 3 điểm chỉnh từ QĐ 2835</h2>
            <div class="title-banner-card" style="margin-bottom:12px;">
              <span class="mono-anchor">Tên chính thức trên Thuyết minh CS8b</span>
              <p class="title-banner-quote" style="font-size:1.03rem;">“${esc(tc.official_cs8b)}”</p>
            </div>
            <div class="svg-frame ch1-diagram" data-title-svg>${D.ch1TitleAnatomySvg(tc.segments, ch1TitlePick)}</div>
            <div class="paper-block accent-forest ch1-detail" data-title-detail aria-live="polite">${titleDetailHtml(ch1TitlePick)}</div>
            <div class="book-callout warn" style="margin:12px 0;">
              <span class="book-callout-tag">Thủ tục CS10 bắt buộc khi họp</span>
              <div>${proseText(tc.cs10)}</div>
            </div>
            <div class="ch1-council-strip">
              ${tc.councils.map((cc, idx) => `
                <div class="ch1-council-pill ${idx === 0 ? "mine" : ""}">
                  <strong>${esc(cc.label)}</strong>
                  <div>${proseText(cc.focus)}</div>
                </div>
              `).join("")}
            </div>
            ${sourceJumpButtonsHtml(tc.source_refs)}
          </section>

          <!-- 4. 3 Research Gaps + 2 Reports -->
          <section class="ch1-vis-block" id="vis-gaps">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 4 · 3 khoảng trống nghiên cứu &amp; 2 báo cáo bàn giao</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-literature">Xem 34 nguồn tổng quan →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">Khoa học còn thiếu gì — và đề tài NCKH 2027 trả lời ra sao?</h2>
            <div class="svg-frame ch1-diagram" data-gap-svg>${D.ch1ResearchGapsSvg(vc.gaps, ch1GapPick)}</div>
            <div class="paper-block accent-forest ch1-detail" data-gap-detail aria-live="polite">${gapDetailHtml(ch1GapPick)}</div>
            <div class="ch1-reports-card">
              <img src="${esc(rp.image)}" alt="${esc(rp.alt)}" class="ch1-reports-img"/>
              <div class="ch1-reports-list">
                <span class="mono-anchor">CS8b §16–17 · Sản phẩm &amp; Địa chỉ chuyển giao</span>
                ${rp.outputs.map((out) => `
                  <div class="ch1-report-item">
                    <strong>${esc(out.label)}</strong>
                    <div style="font-size:0.86rem;color:var(--ink-muted);margin-top:2px;">${proseText(out.recipient_note)}</div>
                  </div>
                `).join("")}
              </div>
            </div>
          </section>

          <!-- 5. 4-Variable Map + Timeline + SPSS 3 Steps -->
          <section class="ch1-vis-block" id="vis-model">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 5 · Mô hình 4 biến &amp; Quy trình SPSS 26.0</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-scope">Xem phạm vi &amp; mẫu 8 ngành →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">Bản đồ biến số (X · Y · Khối 1) &amp; 3 chặng triển khai</h2>
            <div class="svg-frame ch1-diagram" data-varmap-svg>${D.ch1VariableMapSvg(m, ch1VarPick)}</div>
            <div class="paper-block accent-forest ch1-detail" data-varmap-detail aria-live="polite">${varDetailHtml(ch1VarPick)}</div>
            <div class="book-callout amber" style="margin:10px 0 14px;">
              <span class="book-callout-tag">Ranh giới mô hình</span>
              <div>${proseText(m.guardrail)}</div>
            </div>

            <div class="ch1-timeline">
              ${vc.timeline.map((tm, idx) => `
                <button type="button" class="ch1-timeline-card ch1-clickable ${ch1TimeOpen === tm.id ? "is-open" : ""}" data-time-pick="${esc(tm.id)}" aria-expanded="${ch1TimeOpen === tm.id}">
                  <span class="mono-anchor">Mốc ${idx + 1} · ${esc(tm.when)}</span>
                  <div style="font-weight:700;margin:5px 0 4px;color:var(--forest);">${esc(tm.label)}</div>
                  <div style="font-size:0.86rem;color:var(--ink-muted);">${esc(tm.detail)}</div>
                  <div class="ch1-tap-hint">${ch1TimeOpen === tm.id ? "Đang mở chi tiết ▴" : "Chi tiết mốc ▾"}</div>
                </button>
              `).join("")}
            </div>
            <div class="ch1-drill-drawer" data-time-drawer aria-live="polite" ${!ch1TimeOpen ? "hidden" : ""}>${ch1TimeOpen ? timeDrawerHtml(ch1TimeOpen) : ""}</div>

            <div class="ch1-spss-strip">
              ${vc.spss_steps.map((sp, idx) => `
                <button type="button" class="ch1-spss-step ch1-clickable ${ch1SpssOpen === sp.id ? "is-open" : ""}" data-spss-pick="${esc(sp.id)}" aria-expanded="${ch1SpssOpen === sp.id}">
                  <img src="${esc(sp.icon)}" alt="" class="ch1-spss-ico" width="38" height="38" onerror="this.style.display='none'"/>
                  <div style="min-width:0;">
                    <div style="font-size:0.75rem;color:var(--ink-soft);font-weight:700;">CHẶNG ${idx + 1}</div>
                    <div style="font-weight:700;font-size:0.92rem;">${esc(sp.label)}</div>
                    <div style="font-size:0.8rem;color:var(--forest);">${esc(sp.rule)}</div>
                    <div class="ch1-tap-hint">${ch1SpssOpen === sp.id ? "Thu gọn ▴" : "Chi tiết ▾"}</div>
                  </div>
                </button>
              `).join("")}
            </div>
            <div class="ch1-drill-drawer" data-spss-drawer aria-live="polite" ${!ch1SpssOpen ? "hidden" : ""}>${ch1SpssOpen ? spssDrawerHtml(ch1SpssOpen) : ""}</div>
            ${sourceJumpButtonsHtml(m.source_refs)}
          </section>

          <!-- 6. Compact Saunders Onion -->
          <section class="ch1-vis-block" id="vis-onion">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 6 · Khung phương pháp Saunders (6 lớp)</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-onion">Mở bản đầy đủ 6 lớp →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">Bóc 6 lớp phương pháp luận (từ ngoài vào lõi SPSS)</h2>
            <div class="ch1-pill-row no-print" role="group" aria-label="Chọn 6 lớp Saunders">
              ${f.onion_layers.map((ol) => `
                <button type="button" class="btn btn-sm ${ol.id === activeOnionId ? "active-tab" : ""}" data-onion-pill="${esc(ol.id)}">Lớp ${Number(ol.ring)}: ${esc(ol.name)}</button>
              `).join("")}
            </div>
            <div class="ch1-onion-grid">
              <div class="svg-frame ch1-diagram" data-vis-onion-wrap>${D.onionSvg(f.onion_layers, activeOnionId, { compact: true, pickAttr: "data-vis-onion-pick" })}</div>
              <div class="paper-block accent-forest ch1-detail" data-vis-onion-detail aria-live="polite" style="margin-bottom:0;">${compactOnionDetailHtml(layer)}</div>
            </div>
          </section>

          <!-- 7. Speaking Discipline (Compact) + 45s Retell + Switch to Tab 2 -->
          <section class="ch1-vis-block" id="vis-speak">
            <div class="ch1-vis-head">
              <span class="mono-anchor">Mục 7 · 5 cặp Nên nói / Cấm nói &amp; Tự kể 45 giây</span>
              <button type="button" class="source-jump-btn no-print" data-open-book-sec="sec-practice">Mở 4 tình huống luyện miệng →</button>
            </div>
            <h2 class="section-h" style="margin-top:6px;">5 ranh giới phát ngôn tuyệt đối không được nhầm</h2>
            <div class="ch1-speak-list">
              ${vc.speaking.map((sd) => `
                <div class="ch1-speak-item">
                  <div class="ch1-speak-head">
                    <strong>${esc(sd.topic).replace(/≠/g, '<span class="ch1-neq">≠</span>')}</strong>
                    ${sd.source_ref ? `<button type="button" class="source-jump-btn no-print" data-open-cs8b="${esc(sd.source_ref.section_id)}">📖 ${esc(sd.source_ref.label)}</button>` : ""}
                  </div>
                  <div class="ch1-speak-grid">
                    <div class="speak-say">
                      <span class="speak-badge">✓ Nên nói</span>
                      <div style="font-size:0.89rem;">${proseText(sd.say)}</div>
                    </div>
                    <div class="speak-avoid">
                      <span class="speak-badge">✕ Cấm nói</span>
                      <div style="font-size:0.89rem;">${proseText(sd.avoid)}</div>
                    </div>
                  </div>
                  <div style="font-size:0.82rem;color:var(--ink-muted);margin-top:6px;"><strong>Căn cứ:</strong> ${proseText(sd.why)}</div>
                </div>
              `).join("")}
            </div>

            <h3 class="sub-h" style="margin-top:20px;">Đồng hồ tự kể tổng quan đề tài trong 45 giây</h3>
            ${retellWidgetHtml("vis")}

            <div class="ch1-switch-book-cta no-print">
              <div>
                <strong>Cần tra cứu sâu hơn (34 tài liệu, 6 khái niệm nền &amp; 4 tình huống Q&amp;A)?</strong>
                <div style="font-size:0.86rem;color:var(--ink-muted);">Toàn bộ 8 phần giáo trình đầy đủ được giữ nguyên vẹn ở Tab 2.</div>
              </div>
              <button type="button" class="btn btn-primary" data-open-book-sec="sec-context">Đọc Bản đầy đủ chuẩn sách (Tab 2) →</button>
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
              <span class="book-callout-tag">Thủ tục bắt buộc tại buổi họp xét duyệt</span>
              <div>${proseText(ta.cs10_rule)}</div>
            </div>

            <h3 class="sub-h">Phân biệt 3 đề tài về AI trong QĐ 2835 (tránh nhầm khi Hội đồng hỏi trùng lặp)</h3>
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
              <span class="book-callout-tag">Kỷ luật sàng lọc đối tượng (CS8b §14.2b)</span>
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

            <h3 class="sub-h">Vòng đời 7 bước của đề tài NCKH 2027 (Nhóm đang bảo vệ ở cuối Bước 4)</h3>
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
            <span class="mono-anchor">Khung diễn giải phương pháp luận Saunders (6 lớp)</span>
            <h2 class="section-h">VI. Sơ đồ “Củ hành nghiên cứu” Saunders cho đề tài của nhóm</h2>
            <p class="book-prose">Trong giảng dạy phương pháp NCKH kinh doanh quốc tế, mô hình “Củ hành nghiên cứu” (Saunders và cộng sự) giúp người học bóc từng lớp quyết định từ ngoài vào trong — từ quan niệm triết học cho tới kỹ thuật thống kê cụ thể. Đây là <strong>khung hệ thống hóa sư phạm</strong> giúp bạn giải thích mạch lạc toàn bộ thiết kế nghiên cứu (chứ không phải 6 tiêu đề nguyên văn trong CS8b).</p>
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
            <h2 class="section-h">VII. Kỷ luật phát ngôn: 5 cặp “Nên nói / Cấm nói”</h2>
            <p class="book-prose">Chỉ cần một câu lỡ miệng như “nhóm em chứng minh dùng ChatGPT làm tăng cơ hội việc làm” hay “câu đầu phiếu hỏi bạn đã từng dùng AI chưa”, cả phần chuẩn bị công phu có thể bị Hội đồng bắt bẻ ngay. Hãy thuộc nằm lòng 5 cặp ranh giới dưới đây:</p>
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
                    <span class="speak-badge">✕ Cấm nói</span>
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
        <section class="ch1-summary-card" aria-label="Tóm tắt Bài 1">
          <div class="ch1-summary-head">
            <h2>Tóm tắt Bài 1</h2>
            <span class="mono-anchor">Chốt CS8b · 19/12</span>
          </div>
          <ul class="ch1-summary-list">
            <li><strong>Đề tài làm gì?</strong> Kiểm tra mức độ liên hệ giữa <strong>4 năng lực sử dụng GenAI</strong> (<code>NA</code>, <code>PLS</code>, <code>AL</code>, <code>CT</code> — 16 mục <code>GenAI-LLs</code>) với <strong>khả năng thích ứng nghề nghiệp</strong> (<code>CA</code> — 12 mục <code>CAAS-SF</code>) của sinh viên Khoa Kinh tế, ĐHTN.</li>
            <li><strong>Hỏi ai &amp; bao nhiêu người?</strong> Khung chọn mẫu <strong>1.639 SV / 31 lớp / 08 ngành</strong> (K23–K25, trước sàng lọc), phân tầng Hamilton <strong>160 suất</strong> (mục tiêu <strong>≥ 160 phiếu hợp lệ</strong> đã từng dùng GenAI trong học tập) và <strong>thử nghiệm n = 30</strong> tách riêng (không gộp, không chạy EFA).</li>
            <li><strong>Phân tích ra sao?</strong> IBM SPSS 26.0 theo 3 chặng: <strong>Cronbach's Alpha (α ≥ 0,70) → EFA (PAF + Promax, tách riêng 2 thang) → Hồi quy OLS 2 khối</strong> (Khối 1 kiểm soát Giới tính, Khóa, Biến giả ngành, GPA hệ 4; không suy diễn nhân quả, không dùng DW làm kiểm định chính, không báo p-value mặc định).</li>
            <li><strong>Đầu ra &amp; mốc chốt:</strong> Thực hiện <strong>12 tháng (2027)</strong>, dự toán <strong>15.000.000 đ</strong> (Mẫu 3b); nộp <strong>01 Báo cáo tổng kết</strong> (Nhà trường) và bàn giao <strong>01 Báo cáo khuyến nghị</strong> (Khoa Kinh tế, gửi Phòng CTSV &amp; Nhà trường tham khảo; Bộ môn QTKD tham khảo kết quả tổng hợp).</li>
          </ul>
        </section>
        ${glossStripHtml(["NCKH", "CCT", "SCCT", "NA", "PLS", "AL", "CT", "CA", "CAAS-SF", "GenAI-LLs"])}

        ${hasVisual ? `
          <div class="ch1-tabs no-print" role="tablist" aria-label="Chế độ học Bài 1">
            <button type="button" class="ch1-tab ${ch1Tab === "visual" ? "active" : ""}" id="ch1-tab-visual" role="tab" aria-controls="ch1-panel-visual" aria-selected="${ch1Tab === "visual"}" tabindex="${ch1Tab === "visual" ? 0 : -1}" data-ch1-tab="visual">
              <span class="ch1-tab-title">Tổng quan trực quan</span>
              <span class="ch1-tab-badge">7 mục ngắn</span>
            </button>
            <button type="button" class="ch1-tab ${ch1Tab === "book" ? "active" : ""}" id="ch1-tab-book" role="tab" aria-controls="ch1-panel-book" aria-selected="${ch1Tab === "book"}" tabindex="${ch1Tab === "book" ? 0 : -1}" data-ch1-tab="book">
              <span class="ch1-tab-title">Nội dung chi tiết</span>
              <span class="ch1-tab-badge">8 mục đầy đủ</span>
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
        if (target) {
          target.scrollIntoView({ behavior: "instant", block: "start" });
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
    }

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
        switchCh1Tab("book", { scrollToId: btn.getAttribute("data-open-book-sec") });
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
      function bindDrawerLinks(container, onClose) {
        if (!container) return;
        bindSourceJumps(container);
        container.querySelectorAll("[data-open-book-sec]").forEach((btn) => {
          btn.addEventListener("click", () => switchCh1Tab("book", { scrollToId: btn.getAttribute("data-open-book-sec") }));
        });
        container.querySelectorAll("[data-close-drawer]").forEach((btn) => {
          btn.addEventListener("click", onClose);
        });
      }

      function setupDrawerGroup(kind, pickAttr, drawerSel, btnHintLabels, renderHtml) {
        const getState = () => (kind === "kpi" ? ch1KpiOpen : (kind === "time" ? ch1TimeOpen : ch1SpssOpen));
        const setState = (val) => {
          if (kind === "kpi") ch1KpiOpen = val;
          else if (kind === "time") ch1TimeOpen = val;
          else ch1SpssOpen = val;
        };
        const drawer = el.querySelector(drawerSel);
        const cards = el.querySelectorAll(`[${pickAttr}]`);

        function refresh() {
          const cur = getState();
          cards.forEach((c) => {
            const isOpen = c.getAttribute(pickAttr) === cur;
            c.classList.toggle("is-open", isOpen);
            c.setAttribute("aria-expanded", String(isOpen));
            const hint = c.querySelector(".ch1-tap-hint");
            if (hint) hint.textContent = isOpen ? btnHintLabels.open : btnHintLabels.closed;
          });
          if (drawer) {
            if (cur) {
              drawer.innerHTML = renderHtml(cur);
              drawer.hidden = false;
              bindDrawerLinks(drawer, () => { setState(null); refresh(); });
            } else {
              drawer.innerHTML = "";
              drawer.hidden = true;
            }
          }
        }

        cards.forEach((c) => {
          c.addEventListener("click", () => {
            const id = c.getAttribute(pickAttr);
            setState(getState() === id ? null : id);
            refresh();
          });
        });
        if (getState() && drawer) {
          bindDrawerLinks(drawer, () => { setState(null); refresh(); });
        }
      }

      setupDrawerGroup("kpi", "data-kpi-pick", "[data-kpi-drawer]", { open: "Đang mở chi tiết ▴", closed: "Bấm xem chi tiết ▾" }, kpiDrawerHtml);
      setupDrawerGroup("time", "data-time-pick", "[data-time-drawer]", { open: "Đang mở chi tiết ▴", closed: "Chi tiết mốc ▾" }, timeDrawerHtml);
      setupDrawerGroup("spss", "data-spss-pick", "[data-spss-drawer]", { open: "Thu gọn ▴", closed: "Chi tiết ▾" }, spssDrawerHtml);

      // Story contrast interactive picker
      function pickStory(nextId, viaKeyboard) {
        ch1StoryPick = nextId;
        const svgWrap = el.querySelector("[data-story-svg]");
        const detWrap = el.querySelector("[data-story-detail]");
        if (svgWrap) {
          svgWrap.innerHTML = D.ch1StudentContrastSvg(vc.story.examples, ch1StoryPick);
          bindInteractiveSvg(svgWrap, "data-story-pick", pickStory);
          if (viaKeyboard) refocusSvgNode(svgWrap, "data-story-pick", ch1StoryPick);
        }
        if (detWrap) detWrap.innerHTML = storyDetailHtml(ch1StoryPick);
        el.querySelectorAll("[data-story-btn]").forEach((b) => {
          b.classList.toggle("active-tab", b.getAttribute("data-story-btn") === ch1StoryPick);
        });
      }
      bindInteractiveSvg(el.querySelector("[data-story-svg]"), "data-story-pick", pickStory);
      el.querySelectorAll("[data-story-btn]").forEach((b) => {
        b.addEventListener("click", () => pickStory(b.getAttribute("data-story-btn"), false));
      });

      // Title anatomy interactive picker
      function pickTitle(nextId, viaKeyboard) {
        ch1TitlePick = nextId;
        const svgWrap = el.querySelector("[data-title-svg]");
        const detWrap = el.querySelector("[data-title-detail]");
        if (svgWrap) {
          svgWrap.innerHTML = D.ch1TitleAnatomySvg(vc.title_check.segments, ch1TitlePick);
          bindInteractiveSvg(svgWrap, "data-title-pick", pickTitle);
          if (viaKeyboard) refocusSvgNode(svgWrap, "data-title-pick", ch1TitlePick);
        }
        if (detWrap) detWrap.innerHTML = titleDetailHtml(ch1TitlePick);
      }
      bindInteractiveSvg(el.querySelector("[data-title-svg]"), "data-title-pick", pickTitle);

      // Research gaps interactive picker
      function pickGap(nextId, viaKeyboard) {
        ch1GapPick = nextId;
        const svgWrap = el.querySelector("[data-gap-svg]");
        const detWrap = el.querySelector("[data-gap-detail]");
        if (svgWrap) {
          svgWrap.innerHTML = D.ch1ResearchGapsSvg(vc.gaps, ch1GapPick);
          bindInteractiveSvg(svgWrap, "data-gap-pick", pickGap);
          if (viaKeyboard) refocusSvgNode(svgWrap, "data-gap-pick", ch1GapPick);
        }
        if (detWrap) {
          detWrap.innerHTML = gapDetailHtml(ch1GapPick);
          bindSourceJumps(detWrap);
        }
      }
      bindInteractiveSvg(el.querySelector("[data-gap-svg]"), "data-gap-pick", pickGap);

      // Variable map interactive picker
      function pickVarMap(nextId, viaKeyboard) {
        ch1VarPick = nextId;
        const svgWrap = el.querySelector("[data-varmap-svg]");
        const detWrap = el.querySelector("[data-varmap-detail]");
        if (svgWrap) {
          svgWrap.innerHTML = D.ch1VariableMapSvg(vc.model, ch1VarPick);
          bindInteractiveSvg(svgWrap, "data-varmap-pick", pickVarMap);
          if (viaKeyboard) refocusSvgNode(svgWrap, "data-varmap-pick", ch1VarPick);
        }
        if (detWrap) detWrap.innerHTML = varDetailHtml(ch1VarPick);
      }
      bindInteractiveSvg(el.querySelector("[data-varmap-svg]"), "data-varmap-pick", pickVarMap);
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

      const visWrap = el.querySelector("[data-vis-onion-wrap]");
      const visDet = el.querySelector("[data-vis-onion-detail]");
      if (visWrap) {
        visWrap.innerHTML = D.onionSvg(f.onion_layers, activeOnionId, { compact: true, pickAttr: "data-vis-onion-pick" });
        bindInteractiveSvg(visWrap, "data-vis-onion-pick", (id, kb) => selectOnion(id, "data-vis-onion-pick", kb));
        if (viaKeyboard && srcAttr === "data-vis-onion-pick") refocusSvgNode(visWrap, "data-vis-onion-pick", activeOnionId);
      }
      if (visDet) {
        visDet.innerHTML = compactOnionDetailHtml(chosen);
        visDet.querySelectorAll("[data-open-book-sec]").forEach((btn) => {
          btn.addEventListener("click", () => switchCh1Tab("book", { scrollToId: btn.getAttribute("data-open-book-sec") }));
        });
      }

      el.querySelectorAll("[data-onion-pill]").forEach((b) => {
        b.classList.toggle("active-tab", b.getAttribute("data-onion-pill") === activeOnionId);
      });
    }

    el.querySelectorAll("[data-onion-pill]").forEach((btn) => {
      btn.addEventListener("click", () => selectOnion(btn.getAttribute("data-onion-pill"), "pill", false));
    });
    bindInteractiveSvg(el.querySelector("[data-book-onion-wrap]"), "data-book-onion-pick", (id, kb) => selectOnion(id, "data-book-onion-pick", kb));
    bindInteractiveSvg(el.querySelector("[data-vis-onion-wrap]"), "data-vis-onion-pick", (id, kb) => selectOnion(id, "data-vis-onion-pick", kb));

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
        syncRetellUI("Đã bắt đầu đếm ngược 45 giây.");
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

      <h2 class="section-h">Phân biệt 4 con số rất dễ gọi nhầm trước Hội đồng</h2>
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
            <summary>Xem lỗi dễ nói sai trước Hội đồng ▾</summary>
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
      const db = document.getElementById("dossierBackdrop");
      if (db && db.classList.contains("open")) { trapFocusInModal(db, e); return; }
      const bb = document.getElementById("backupBackdrop");
      if (bb && bb.classList.contains("open")) { trapFocusInModal(bb, e); return; }
    }
    if (e.key === "Escape") {
      closeGloss(true);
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
