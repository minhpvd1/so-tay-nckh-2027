/* Interactive SVG Diagrams — crisp academic vector artwork, keyboard accessible */
window.NCKHDiagrams = (function () {
  function fmtMoney(v) {
    return v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " đ";
  }

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* 1. Interactive H1-H4 Research Model SVG */
  function modelSvg(model, activeId) {
    const pos = {
      NA: { x: 24, y: 20 },
      PLS: { x: 24, y: 96 },
      AL: { x: 24, y: 172 },
      CT: { x: 24, y: 248 },
    };
    const caBox = { x: 465, y: 112, w: 230, h: 108 };
    const boxW = 225, boxH = 58;

    const lines = model.hypotheses.map((h) => {
      const p = pos[h.from];
      const y1 = p.y + boxH / 2;
      const y2 = caBox.y + caBox.h / 2 + (({ NA: -28, PLS: -10, AL: 10, CT: 28 })[h.from] || 0);
      const isAct = activeId === h.id || activeId === h.from || activeId === "CA";
      const stroke = isAct ? "#244A3A" : "#9E9686";
      const sw = isAct ? 3 : 1.7;
      const midX = 335;
      const midY = (y1 + y2) / 2 - 7;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="Giả thuyết ${h.id}: ${h.from} tới ${h.to}" aria-pressed="${isAct}" data-model-pick="${h.id}">
          <line x1="${p.x + boxW}" y1="${y1}" x2="${caBox.x - 8}" y2="${y2}"
                stroke="${stroke}" stroke-width="${sw}" marker-end="url(#${isAct ? 'arr-act' : 'arr-dim'})"/>
          <rect x="${midX - 30}" y="${midY - 12}" width="60" height="22" rx="4"
                fill="${isAct ? '#244A3A' : '#EFECE2'}" stroke="${stroke}" stroke-width="1"/>
          <text x="${midX}" y="${midY + 3}" text-anchor="middle"
                font-size="12" font-weight="700" fill="${isAct ? '#F7F4EC' : '#202521'}">${h.id} (+)</text>
        </g>`;
    }).join("");

    const leftNodes = ["NA", "PLS", "AL", "CT"].map((id) => {
      const n = model.nodes.find((x) => x.id === id);
      const p = pos[id];
      const isAct = activeId === id || activeId === (n.hyp.split(" ")[0]);
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(n.label)}: ${esc(n.name)}" aria-pressed="${isAct}" data-model-pick="${id}">
          <rect x="${p.x}" y="${p.y}" width="${boxW}" height="${boxH}" rx="6"
                fill="${isAct ? '#E6EEE9' : '#FCFBF7'}"
                stroke="${isAct ? '#244A3A' : '#BFB5A2'}" stroke-width="${isAct ? 2.5 : 1.4}"/>
          <text x="${p.x + 14}" y="${p.y + 24}" font-size="14" font-weight="700" fill="#244A3A">${n.label}</text>
          <text x="${p.x + 56}" y="${p.y + 23}" font-size="11.5" fill="#555D57">${esc(n.items)}</text>
          <text x="${p.x + 14}" y="${p.y + 44}" font-size="12.5" font-weight="500" fill="#202521">${esc(n.name)}</text>
        </g>`;
    }).join("");

    const caNode = model.nodes.find((x) => x.id === "CA");
    const isCaAct = activeId === "CA";
    const isCtrlAct = activeId === "CTRL";

    return `
      <svg viewBox="0 0 720 390" aria-label="Bản đồ mô hình nghiên cứu H1 đến H4">
        <defs>
          <marker id="arr-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#9E9686"/>
          </marker>
          <marker id="arr-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#244A3A"/>
          </marker>
          <marker id="arr-dash" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8A3E28"/>
          </marker>
        </defs>
        ${lines}
        ${leftNodes}
        <g class="svg-node" tabindex="0" role="button" aria-label="Biến phụ thuộc CA: Khả năng thích ứng nghề nghiệp" aria-pressed="${isCaAct}" data-model-pick="CA">
          <rect x="${caBox.x}" y="${caBox.y}" width="${caBox.w}" height="${caBox.h}" rx="8"
                fill="${isCaAct ? '#E6EEE9' : '#FCFBF7'}"
                stroke="${isCaAct ? '#244A3A' : '#202521'}" stroke-width="${isCaAct ? 2.6 : 1.8}"/>
          <text x="${caBox.x + 16}" y="${caBox.y + 30}" font-size="15" font-weight="700" fill="#244A3A">CA · Biến phụ thuộc</text>
          <text x="${caBox.x + 16}" y="${caBox.y + 54}" font-size="13.5" font-weight="600" fill="#202521">Khả năng thích ứng</text>
          <text x="${caBox.x + 16}" y="${caBox.y + 72}" font-size="13.5" font-weight="600" fill="#202521">nghề nghiệp (CAAS-SF)</text>
          <text x="${caBox.x + 16}" y="${caBox.y + 93}" font-size="11.5" fill="#6C746E">12 mục · 4 chữ C (CCT)</text>
        </g>
        <g class="svg-node" tabindex="0" role="button" aria-label="Biến kiểm soát Khối 1 OLS" aria-pressed="${isCtrlAct}" data-model-pick="CTRL">
          <rect x="465" y="294" width="230" height="72" rx="6"
                fill="${isCtrlAct ? '#F5E8E3' : '#EFECE2'}"
                stroke="#8A3E28" stroke-width="${isCtrlAct ? 2.2 : 1.4}" stroke-dasharray="6 4"/>
          <text x="580" y="320" text-anchor="middle" font-size="13" font-weight="700" fill="#8A3E28">Biến kiểm soát (Khối 1 OLS)</text>
          <text x="580" y="340" text-anchor="middle" font-size="11.5" fill="#4E5650">Khóa/Năm · Ngành · Giới tính · GPA hệ 4</text>
          <text x="580" y="356" text-anchor="middle" font-size="11" fill="#6C746E">Thông tin nền đầu phiếu</text>
          <line x1="580" y1="294" x2="580" y2="${caBox.y + caBox.h + 6}"
                stroke="#8A3E28" stroke-width="1.6" stroke-dasharray="5 4" marker-end="url(#arr-dash)"/>
        </g>
        <text x="24" y="342" font-size="11.5" fill="#6C746E">Nhấn vào từng hộp hoặc nhãn H1–H4 để mở giải thích đời thường &amp; lưu ý Hội đồng.</text>
        <text x="24" y="360" font-size="11.5" font-weight="600" fill="#8A3E28">Lưu ý: Mũi tên là GIẢ THUYẾT kiểm định, không phải bằng chứng nhân quả.</text>
      </svg>`;
  }

  /* 2. SPSS 3-Stage Decision SVG */
  function spssSvg(activeStage) {
    const stages = [
      { id: "s1", x: 18, title: "Chặng 1 · Độ tin cậy", sub: "Cronbach's Alpha", ok: "α ≥ 0,70 (mốc tham khảo)\nBiến–tổng ≥ 0,30", stop: "α < 0,70 → dừng & rà lại mục" },
      { id: "s2", x: 256, title: "Chặng 2 · Nhân tố EFA", sub: "Tách riêng từng thang", ok: "KMO ≥ 0,5 · Sig. < 0,05\nGenAI riêng, CAAS riêng", stop: "Loại hết mục → dừng & báo cáo" },
      { id: "s3", x: 494, title: "Chặng 3 · Hồi quy OLS", sub: "2 khối (Kiểm soát + H1–H4)", ok: "Kiểm VIF, phần dư\nR² hiệu chỉnh & Beta", stop: "Vi phạm giả định → thận trọng" },
    ];
    const boxes = stages.map((st, idx) => {
      const act = activeStage === st.id;
      const arrow = idx < 2
        ? `<line x1="${st.x + 206}" y1="68" x2="${st.x + 234}" y2="68" stroke="#244A3A" stroke-width="2" marker-end="url(#spss-arr)"/>`
        : "";
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(st.title)} — ${esc(st.sub)}" aria-pressed="${act}" data-spss-pick="${st.id}">
          <rect x="${st.x}" y="16" width="206" height="104" rx="7"
                fill="${act ? '#E6EEE9' : '#FCFBF7'}"
                stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="${act ? 2.5 : 1.4}"/>
          <text x="${st.x + 14}" y="42" font-size="13.5" font-weight="700" fill="#244A3A">${st.title}</text>
          <text x="${st.x + 14}" y="62" font-size="12" fill="#4E5650">${st.sub}</text>
          <line x1="${st.x + 14}" y1="74" x2="${st.x + 192}" y2="74" stroke="#D8D1C3" stroke-width="1"/>
          <text x="${st.x + 14}" y="92" font-size="11" fill="#202521">Đi tiếp nếu đủ ngưỡng</text>
          <text x="${st.x + 14}" y="108" font-size="11" fill="#8A3E28">Nhánh dừng khi lỗi thang</text>
        </g>
        ${arrow}`;
    }).join("");
    return `
      <svg viewBox="0 0 720 138" aria-label="Quy trình SPSS 3 chặng">
        <defs>
          <marker id="spss-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#244A3A"/>
          </marker>
        </defs>
        ${boxes}
      </svg>`;
  }

  /* 3. Council 7-Seat Table SVG */
  function councilSvg(members, activeSeat) {
    // 7 seats arranged around an academic seminar table
    const coords = [
      { x: 360, y: 42 },  // Seat 1: Chủ tịch (đầu bàn)
      { x: 135, y: 112 }, // Seat 2
      { x: 135, y: 196 }, // Seat 3
      { x: 585, y: 112 }, // Seat 4
      { x: 585, y: 196 }, // Seat 5
      { x: 255, y: 266 }, // Seat 6: P.KHTC
      { x: 465, y: 266 }, // Seat 7: Thư ký
    ];
    const seats = members.slice(0, 7).map((m, i) => {
      const c = coords[i];
      const act = activeSeat === m.seat;
      const isLead = i === 0 || i === 6;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="Ghế ${m.seat}: ${esc(m.name)} (${esc(m.role)})" aria-pressed="${act}" data-seat-pick="${m.seat}">
          <rect x="${c.x - 102}" y="${c.y - 28}" width="204" height="56" rx="6"
                fill="${act ? '#244A3A' : (isLead ? '#EFECE2' : '#FCFBF7')}"
                stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="${act ? 2.4 : 1.4}"/>
          <text x="${c.x}" y="${c.y - 6}" text-anchor="middle" font-size="12" font-weight="700"
                fill="${act ? '#F7F4EC' : '#202521'}">${esc(m.name)}</text>
          <text x="${c.x}" y="${c.y + 13}" text-anchor="middle" font-size="11"
                fill="${act ? '#DCE7E0' : '#6C746E'}">Ghế ${m.seat} · ${esc(m.role)}</text>
        </g>`;
    }).join("");
    return `
      <svg viewBox="0 0 720 310" aria-label="Bàn Hội đồng 1 gồm 7 Thầy Cô">
        <rect x="250" y="96" width="220" height="122" rx="12" fill="#EFECE2" stroke="#D8D1C3" stroke-width="1.5"/>
        <text x="360" y="150" text-anchor="middle" font-size="14" font-weight="700" fill="#244A3A">HỘI ĐỒNG 1</text>
        <text x="360" y="170" text-anchor="middle" font-size="11.5" fill="#6C746E">QĐ 2835/QĐ-ĐHTN · 18/12/2026</text>
        <text x="360" y="188" text-anchor="middle" font-size="11" fill="#8A3E28">Bấm ghế xem chủ đề ôn</text>
        ${seats}
      </svg>`;
  }

  /* 4. Live Budget 15M SVG (NO stale fig4_budget_15m.png!) */
  function budgetSvg(budget, mode) {
    // mode: 'mau3b' | 'submitted'
    const total = budget.total;
    const colors = {
      K01: "#244A3A",
      K08: "#4A6F5E",
      K04: "#7C978A",
      K09: "#8A3E28",
      K07: "#B8892E",
    };
    let x = 20;
    const barW = 680;
    const rects = budget.items.map((it) => {
      const val = mode === "submitted" ? it.submitted : it.mau3b;
      const w = Math.max(8, (val / total) * barW);
      const col = colors[it.code] || "#666";
      const out = `<rect x="${x.toFixed(1)}" y="34" width="${w.toFixed(1)}" height="42" fill="${col}" stroke="#F7F4EC" stroke-width="1.5">
        <title>${it.code}: ${fmtMoney(val)}</title>
      </rect>`;
      x += w;
      return out;
    }).join("");

    const legend = budget.items.map((it, idx) => {
      const val = mode === "submitted" ? it.submitted : it.mau3b;
      const diff = it.mau3b - it.submitted;
      const col = colors[it.code] || "#666";
      const lx = 20 + (idx % 2) * 350;
      const ly = 104 + Math.floor(idx / 2) * 30;
      const diffTag = (diff !== 0 && mode === "mau3b")
        ? ` (${diff > 0 ? "+" : ""}${(diff / 1000)}k)`
        : "";
      return `
        <rect x="${lx}" y="${ly - 11}" width="12" height="12" rx="2" fill="${col}"/>
        <text x="${lx + 18}" y="${ly}" font-size="12.5" font-weight="600" fill="#202521">${it.code}: ${fmtMoney(val)}${diffTag}</text>
        <text x="${lx + 18}" y="${ly + 14}" font-size="10.5" fill="#6C746E">${esc(it.name)}</text>`;
    }).join("");

    return `
      <svg viewBox="0 0 720 198" aria-label="Dải phân bổ kinh phí 15 triệu đồng">
        <text x="20" y="20" font-size="13" font-weight="700" fill="#202521">
          Tổng kinh phí khóa cứng: ${fmtMoney(total)} — Đang xem: ${mode === "submitted" ? "Bản nộp Mục 19 (CS8b)" : "Phương án chuẩn Mẫu 3b / CS10"}
        </text>
        ${rects}
        ${legend}
      </svg>`;
  }

  function shortOpt(str, maxLen) {
    const s = String(str || "").trim();
    if (s.length <= maxLen) return s;
    const cut = s.slice(0, maxLen - 1);
    const sp = cut.lastIndexOf(" ");
    return (sp > 20 ? cut.slice(0, sp) : cut).replace(/[·,;+(\s]+$/, "") + "…";
  }

  /* 5. Interactive Saunders' Research Onion SVG (6 layers) */
  function onionSvg(layers, activeId, opts) {
    const o = opts || {};
    const compact = Boolean(o.compact);
    const pickAttr = o.pickAttr || "data-onion-pick";
    const cx = compact ? 180 : 210;
    const cy = compact ? 160 : 175;
    const radii = compact ? [150, 126, 103, 79, 57, 29] : [162, 137, 113, 88, 65, 34];
    const ringShort = {
      philosophy: "1. Triết lý",
      approach: "2. Tiếp cận",
      choice: "3. Phương pháp",
      strategy: "4. Chiến lược",
      time: "5. Thời gian",
      technique: "SPSS",
    };
    const fills = ["#EFECE2", "#F4F1E8", "#E6EEE9", "#EDF2EF", "#F5E8E3", "#244A3A"];
    const actRing = layers.find((l) => l.id === activeId)?.id || layers[0].id;

    const circles = layers.map((l, idx) => {
      const r = radii[idx];
      const isAct = l.id === actRing;
      const stroke = isAct ? "#8A3E28" : "#BFB5A2";
      const sw = isAct ? 3 : 1.2;
      const fill = isAct && idx < 5 ? "#E1ECE5" : fills[idx];
      const txtY = cy - r + (compact ? (idx === 4 ? 19 : 17) : (idx === 4 ? 20 : 18));
      const txtSize = idx === 4 ? (compact ? 9.2 : 9.6) : (idx === 2 ? (compact ? 9.8 : 10.2) : (compact ? 10.4 : 10.8));
      const txtFill = idx === 5 ? "#F7F4EC" : (isAct ? "#244A3A" : "#4E5650");
      const label = ringShort[l.id] || `${l.ring}. ${l.name}`;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="Lớp ${l.ring}: ${esc(l.name)}" aria-pressed="${isAct}" ${pickAttr}="${l.id}">
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>
          ${idx < 5 ? `<text x="${cx}" y="${txtY}" text-anchor="middle" font-size="${txtSize}" font-weight="${isAct ? 700 : 600}" fill="${txtFill}">${esc(label)}</text>` : `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="11" font-weight="700" fill="${txtFill}">SPSS</text>`}
        </g>`;
    }).join("");

    if (compact) {
      return `
        <svg viewBox="0 0 360 320" aria-label="Củ hành nghiên cứu Saunders 6 lớp">
          ${circles}
        </svg>`;
    }

    const legend = layers.map((l, idx) => {
      const isAct = l.id === actRing;
      const ly = 36 + idx * 46;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="Chọn lớp ${l.ring}: ${esc(l.name)}" aria-pressed="${isAct}" ${pickAttr}="${l.id}">
          <rect x="404" y="${ly - 14}" width="298" height="38" rx="5"
                fill="${isAct ? '#E6EEE9' : '#FCFBF7'}"
                stroke="${isAct ? '#244A3A' : '#D8D1C3'}" stroke-width="${isAct ? 2 : 1}"/>
          <text x="418" y="${ly + 2}" font-size="12" font-weight="700" fill="${isAct ? '#244A3A' : '#202521'}">Lớp ${l.ring}: ${esc(l.name)}</text>
          <text x="418" y="${ly + 16}" font-size="10.5" fill="#6C746E">${esc(shortOpt(l.options, 46))}</text>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 720 350" aria-label="Củ hành nghiên cứu Saunders 6 lớp">
        ${circles}
        ${legend}
      </svg>`;
  }

  /* 6. Ch1 Tab 1: Two Students vs 4 GenAI Skills -> CA SVG */
  function ch1StudentContrastSvg(examples, activeId) {
    const posY = { NA: 14, PLS: 76, AL: 138, CT: 200 };
    const boxH = 48;
    const isCaAct = activeId === "CA";

    const lines = (examples || []).map((ex) => {
      const y = posY[ex.id] || 14;
      const act = activeId === ex.id;
      const cy = y + boxH / 2;
      return `
        <line x1="106" y1="68" x2="132" y2="${cy - 5}" stroke="${act ? '#8A3E28' : '#D4C7BE'}" stroke-width="${act ? 2.1 : 1.2}"/>
        <line x1="106" y1="196" x2="132" y2="${cy + 5}" stroke="${act ? '#244A3A' : '#B7CBC0'}" stroke-width="${act ? 2.2 : 1.3}"/>
        <line x1="316" y1="${cy}" x2="340" y2="${132 + (cy - 132) * 0.42}" stroke="${act ? '#244A3A' : '#9E9686'}" stroke-width="${act ? 2.2 : 1.3}" stroke-dasharray="4 3" marker-end="url(#${act ? 'ch1-sc-act' : 'ch1-sc-dim'})"/>`;
    }).join("");

    const nodes = (examples || []).map((ex) => {
      const y = posY[ex.id] || 14;
      const act = activeId === ex.id;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(ex.id)} — ${esc(ex.name)}" aria-pressed="${act}" data-story-pick="${esc(ex.id)}">
          <rect x="134" y="${y}" width="182" height="${boxH}" rx="7"
                fill="${act ? '#244A3A' : '#FCFBF7'}"
                stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="${act ? 2.4 : 1.3}"/>
          <text x="145" y="${y + 20}" font-size="11.2" font-weight="700" fill="${act ? '#F7F4EC' : '#244A3A'}">${esc(ex.id)} · ${esc(ex.name)}</text>
          <text x="145" y="${y + 37}" font-size="10.2" fill="${act ? '#DCE7E0' : '#555D57'}">Bấm đối chiếu SV1 / SV2</text>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 440 282" aria-label="Sơ đồ 2 sinh viên và 4 năng lực sử dụng GenAI">
        <defs>
          <marker id="ch1-sc-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#9E9686"/>
          </marker>
          <marker id="ch1-sc-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#244A3A"/>
          </marker>
        </defs>
        <rect x="8" y="20" width="98" height="96" rx="8" fill="#F5E8E3" stroke="#D8B3A7" stroke-width="1.3"/>
        <text x="57" y="46" text-anchor="middle" font-size="12.2" font-weight="700" fill="#8A3E28">SV 1</text>
        <text x="57" y="65" text-anchor="middle" font-size="10.6" fill="#202521">Copy–paste</text>
        <text x="57" y="81" text-anchor="middle" font-size="10.6" fill="#202521">cho xong bài</text>
        <text x="57" y="102" text-anchor="middle" font-size="9.6" fill="#8A3E28">Dùng AI thụ động</text>

        <rect x="8" y="148" width="98" height="96" rx="8" fill="#E6EEE9" stroke="#9EC0AE" stroke-width="1.3"/>
        <text x="57" y="174" text-anchor="middle" font-size="12.2" font-weight="700" fill="#244A3A">SV 2</text>
        <text x="57" y="193" text-anchor="middle" font-size="10.6" fill="#202521">Có 4 năng lực</text>
        <text x="57" y="209" text-anchor="middle" font-size="10.6" fill="#202521">chủ động</text>
        <text x="57" y="230" text-anchor="middle" font-size="9.6" fill="#244A3A">Kiểm chứng &amp; tự học</text>

        ${lines}
        ${nodes}

        <g class="svg-node" tabindex="0" role="button" aria-label="Biến cần đo CA: Khả năng thích ứng nghề nghiệp" aria-pressed="${isCaAct}" data-story-pick="CA">
          <rect x="342" y="70" width="90" height="124" rx="8"
                fill="${isCaAct ? '#F7F0DE' : '#FCFBF7'}"
                stroke="#75530F" stroke-width="${isCaAct ? 2.5 : 1.5}" stroke-dasharray="5 3"/>
          <text x="387" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="#75530F">CA (?)</text>
          <text x="387" y="116" text-anchor="middle" font-size="10.8" font-weight="600" fill="#202521">Thích ứng</text>
          <text x="387" y="132" text-anchor="middle" font-size="10.8" font-weight="600" fill="#202521">nghề nghiệp</text>
          <text x="387" y="154" text-anchor="middle" font-size="9.8" fill="#555D57">12 mục CAAS-SF</text>
          <text x="387" y="176" text-anchor="middle" font-size="9.8" font-weight="700" fill="#8A3E28">Chờ ≥160 đo</text>
        </g>

        <text x="10" y="272" font-size="11" fill="#555D57">Chạm NA, PLS, AL, CT để so 2 hành vi · Chạm CA (?) để xem giới hạn kết luận.</text>
      </svg>`;
  }

  /* 7. Ch1 Tab 1: Title Anatomy 2x2 Interactive SVG */
  function ch1TitleAnatomySvg(segments, activeId) {
    const slots = [
      { x: 10, y: 10 },
      { x: 226, y: 10 },
      { x: 10, y: 84 },
      { x: 226, y: 84 },
    ];
    const cards = (segments || []).slice(0, 4).map((seg, i) => {
      const p = slots[i];
      const act = activeId === seg.id;
      const badgeColor = seg.changed ? "#8A3E28" : "#244A3A";
      const badgeBg = seg.changed ? "#F5E8E3" : "#E6EEE9";
      const badgeTxt = seg.changed ? "ĐỔI SO VỚI QĐ" : "GIỮ NGUYÊN";
      const shortLine = seg.id === "rel"
        ? "Ảnh hưởng của … đến …"
        : (seg.id === "x"
          ? "Năng lực dùng GenAI"
          : (seg.id === "y" ? "Thích ứng nghề nghiệp" : "SV Khoa Kinh tế ĐHTN"));
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(seg.label)}: ${esc(shortLine)}" aria-pressed="${act}" data-title-pick="${esc(seg.id)}">
          <rect x="${p.x}" y="${p.y}" width="204" height="62" rx="7"
                fill="${act ? '#E6EEE9' : '#FCFBF7'}"
                stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="${act ? 2.5 : 1.3}"/>
          <text x="${p.x + 12}" y="${p.y + 22}" font-size="11.5" font-weight="700" fill="#555D57">${esc(seg.label)}</text>
          <rect x="${p.x + 106}" y="${p.y + 9}" width="88" height="18" rx="3" fill="${badgeBg}"/>
          <text x="${p.x + 150}" y="${p.y + 21.5}" text-anchor="middle" font-size="9.2" font-weight="700" fill="${badgeColor}">${badgeTxt}</text>
          <text x="${p.x + 12}" y="${p.y + 46}" font-size="12.5" font-weight="700" fill="#202521">${esc(shortLine)}</text>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 440 156" aria-label="Giải phẫu 4 cụm tên đề tài CS8b đối chiếu QĐ 2835">
        ${cards}
      </svg>`;
  }

  /* 8. Ch1 Tab 1: 3 Research Gaps -> Responses SVG */
  function ch1ResearchGapsSvg(gaps, activeId) {
    const shortGap = {
      g1: ["Thiếu bộ đo kép", "GenAI-LLs + CAAS-SF"],
      g2: ["Hay gộp AI chung", "hoặc khác bối cảnh"],
      g3: ["Chưa có số liệu", "SV K23–K25 đang học"],
    };
    const shortResp = {
      g1: ["Chuyển ngữ 5 bước", "Pilot n=30 · 28 mục"],
      g2: ["OLS 2 khối tách 4 X", "Kiểm soát GPA hệ 4"],
      g3: ["02 báo cáo thực chứng", "Bàn giao Khoa & CTSV"],
    };
    const rows = (gaps || []).slice(0, 3).map((gp, i) => {
      const y = 10 + i * 74;
      const act = activeId === gp.id;
      const gLines = shortGap[gp.id] || [gp.label, ""];
      const rLines = shortResp[gp.id] || [gp.label, ""];
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(gp.label)}" aria-pressed="${act}" data-gap-pick="${esc(gp.id)}">
          <rect x="6" y="${y - 4}" width="428" height="66" rx="9"
                fill="${act ? '#EFECE2' : 'transparent'}"
                stroke="${act ? '#244A3A' : 'transparent'}" stroke-width="2" pointer-events="all"/>
          <rect x="12" y="${y}" width="186" height="58" rx="6" fill="#FBF6F3" stroke="${act ? '#8A3E28' : '#DFC2B8'}" stroke-width="1.4"/>
          <text x="22" y="${y + 18}" font-size="10.5" font-weight="700" fill="#8A3E28">${esc(gp.label)}</text>
          <text x="22" y="${y + 35}" font-size="11.5" font-weight="600" fill="#202521">${esc(gLines[0])}</text>
          <text x="22" y="${y + 50}" font-size="10.5" fill="#555D57">${esc(gLines[1])}</text>

          <line x1="202" y1="${y + 29}" x2="230" y2="${y + 29}" stroke="${act ? '#244A3A' : '#8E887B'}" stroke-width="2" marker-end="url(#ch1-gap-arr)"/>

          <rect x="234" y="${y}" width="194" height="58" rx="6" fill="${act ? '#E6EEE9' : '#FCFBF7'}" stroke="${act ? '#244A3A' : '#BDD2C6'}" stroke-width="1.4"/>
          <text x="244" y="${y + 18}" font-size="10.5" font-weight="700" fill="#244A3A">Nhóm đáp ứng</text>
          <text x="244" y="${y + 35}" font-size="11.5" font-weight="600" fill="#202521">${esc(rLines[0])}</text>
          <text x="244" y="${y + 50}" font-size="10.5" fill="#555D57">${esc(rLines[1])}</text>
        </g>`;
    }).join("");

    return `
      <svg viewBox="0 0 440 232" aria-label="Bản đồ 3 khoảng trống nghiên cứu và cách đáp ứng">
        <defs>
          <marker id="ch1-gap-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#244A3A"/>
          </marker>
        </defs>
        ${rows}
      </svg>`;
  }

  /* 9. Ch1 Tab 1: 4 Variables + Control Block 1 Map SVG */
  function ch1VariableMapSvg(model, activeId) {
    const xs = (model && model.x) || [];
    const hyps = ["H1 (+)", "H2 (+)", "H3 (+)", "H4 (+)"];
    const xLines = xs.slice(0, 4).map((xItem, i) => {
      const y = 12 + i * 58;
      const cy = y + 23;
      const act = activeId === xItem.id;
      const targetY = 74 + i * 16;
      return `
        <line x1="176" y1="${cy}" x2="254" y2="${targetY}" stroke="${act ? '#244A3A' : '#9E9686'}" stroke-width="${act ? 2.4 : 1.4}" marker-end="url(#${act ? 'ch1-vm-act' : 'ch1-vm-dim'})"/>
        <rect x="192" y="${(cy + targetY) / 2 - 10}" width="44" height="18" rx="3" fill="${act ? '#244A3A' : '#EFECE2'}" stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="1"/>
        <text x="214" y="${(cy + targetY) / 2 + 2.5}" text-anchor="middle" font-size="10" font-weight="700" fill="${act ? '#F7F4EC' : '#202521'}">${hyps[i]}</text>`;
    }).join("");

    const xNodes = xs.slice(0, 4).map((xItem, i) => {
      const y = 12 + i * 58;
      const act = activeId === xItem.id;
      return `
        <g class="svg-node" tabindex="0" role="button" aria-label="${esc(xItem.id)}: ${esc(xItem.label)}" aria-pressed="${act}" data-varmap-pick="${esc(xItem.id)}">
          <rect x="10" y="${y}" width="166" height="46" rx="6" fill="${act ? '#E6EEE9' : '#FCFBF7'}" stroke="${act ? '#244A3A' : '#BFB5A2'}" stroke-width="${act ? 2.4 : 1.3}"/>
          <text x="22" y="${y + 20}" font-size="12" font-weight="700" fill="#244A3A">${esc(xItem.id)} · 4 mục</text>
          <text x="22" y="${y + 36}" font-size="11" fill="#202521">${esc(xItem.label)}</text>
        </g>`;
    }).join("");

    const caAct = activeId === "CA";
    const ctrlAct = activeId === "CTRL";

    return `
      <svg viewBox="0 0 440 296" aria-label="Bản đồ 4 biến độc lập X, biến phụ thuộc CA và Khối 1 kiểm soát">
        <defs>
          <marker id="ch1-vm-dim" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#9E9686"/>
          </marker>
          <marker id="ch1-vm-act" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#244A3A"/>
          </marker>
          <marker id="ch1-vm-dash" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8A3E28"/>
          </marker>
        </defs>

        ${xLines}
        ${xNodes}
        <line x1="343" y1="194" x2="343" y2="158" stroke="#8A3E28" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#ch1-vm-dash)"/>

        <g class="svg-node" tabindex="0" role="button" aria-label="Biến phụ thuộc CA: Khả năng thích ứng nghề nghiệp" aria-pressed="${caAct}" data-varmap-pick="CA">
          <rect x="256" y="40" width="174" height="114" rx="8" fill="${caAct ? '#E6EEE9' : '#FCFBF7'}" stroke="${caAct ? '#244A3A' : '#202521'}" stroke-width="${caAct ? 2.6 : 1.7}"/>
          <text x="268" y="64" font-size="13" font-weight="700" fill="#244A3A">CA · Biến phụ thuộc (Y)</text>
          <text x="268" y="84" font-size="12" font-weight="600" fill="#202521">Khả năng thích ứng</text>
          <text x="268" y="100" font-size="12" font-weight="600" fill="#202521">nghề nghiệp (CAAS-SF)</text>
          <text x="268" y="122" font-size="10.5" fill="#555D57">12 mục · 4 chữ C (CCT)</text>
          <text x="268" y="140" font-size="10" font-weight="600" fill="#244A3A">Bấm xem 4 chữ C</text>
        </g>

        <g class="svg-node" tabindex="0" role="button" aria-label="Khối 1 OLS: 4 nhóm biến kiểm soát" aria-pressed="${ctrlAct}" data-varmap-pick="CTRL">
          <rect x="256" y="194" width="174" height="68" rx="6" fill="${ctrlAct ? '#F5E8E3' : '#EFECE2'}" stroke="#8A3E28" stroke-width="${ctrlAct ? 2.3 : 1.4}" stroke-dasharray="5 3"/>
          <text x="343" y="216" text-anchor="middle" font-size="11.5" font-weight="700" fill="#8A3E28">Khối 1 · Kiểm soát</text>
          <text x="343" y="234" text-anchor="middle" font-size="10.5" fill="#202521">Giới · Khóa · Ngành · GPA 4</text>
          <text x="343" y="250" text-anchor="middle" font-size="10" fill="#555D57">Không trung gian / điều tiết</text>
        </g>

        <text x="10" y="282" font-size="10.8" font-weight="600" fill="#8A3E28">Mũi tên = liên hệ thống kê (không kết luận nhân quả) · Câu 29–34 chỉ mô tả.</text>
      </svg>`;
  }

  return {
    modelSvg,
    spssSvg,
    councilSvg,
    budgetSvg,
    onionSvg,
    ch1StudentContrastSvg,
    ch1TitleAnatomySvg,
    ch1ResearchGapsSvg,
    ch1VariableMapSvg,
    fmtMoney,
    esc,
  };
})();
