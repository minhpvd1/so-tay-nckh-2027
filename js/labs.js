/* Explorable Explanations — Interactive Math, Statistics Labs & SPSS Output Decoder (100% pure JS/SVG)
 * Works in both Browser (window.NCKHLabs) and Node.js (module.exports) for unit testing.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.NCKHLabs = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : window, function () {
  "use strict";

  function esc(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtNum(v, digits) {
    const d = digits === undefined ? 3 : digits;
    if (!Number.isFinite(v)) return "—";
    return v.toFixed(d).replace(".", ",");
  }

  /* Seeded PRNG (mulberry32) so simulations are deterministic & reproducible */
  function mulberry32(a) {
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function gaussianPair(rng) {
    let u = 0, v = 0;
    while (u === 0) u = rng();
    while (v === 0) v = rng();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function mean(arr) {
    return arr.reduce((a, b) => a + b, 0) / Math.max(1, arr.length);
  }

  function variance(arr) {
    const m = mean(arr);
    return arr.reduce((a, b) => a + (b - m) * (b - m), 0) / Math.max(1, arr.length - 1);
  }

  function corr(a, b) {
    const ma = mean(a);
    const mb = mean(b);
    let num = 0, da = 0, db = 0;
    for (let i = 0; i < a.length; i++) {
      num += (a[i] - ma) * (b[i] - mb);
      da += (a[i] - ma) ** 2;
      db += (b[i] - mb) ** 2;
    }
    return num / Math.max(1e-9, Math.sqrt(da * db));
  }

  function approxTwoSidedP(tVal, df) {
    const x = Math.abs(tVal);
    if (!Number.isFinite(x)) return 1;
    // Hill-style z approximation adjusted for df >= 20
    const z = df > 4 ? x * (1 - 1 / (4 * df)) / Math.sqrt(1 + (x * x) / (2 * df)) : x;
    const t = 1 / (1 + 0.2316419 * z);
    const d = 0.39894228 * Math.exp((-z * z) / 2);
    const pOneTail = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + 1.330274429 * t))));
    return Math.min(1, Math.max(0, 2 * pOneTail));
  }

  /* 1. Compute real Cronbach's Alpha, CITC & Alpha-if-Item-Deleted */
  function computeAlpha(itemConsistencies) {
    const nObs = 80;
    const k = itemConsistencies.length;
    const rng = mulberry32(202701);
    const latent = Array.from({ length: nObs }, () => gaussianPair(rng));
    const items = itemConsistencies.map((c) => {
      const clampedC = Math.max(-0.95, Math.min(0.98, Number(c) || 0.15));
      const noiseW = Math.sqrt(Math.max(0.01, 1 - clampedC * clampedC));
      return latent.map((z) => clampedC * z + noiseW * gaussianPair(rng));
    });

    function calcAlpha(cols) {
      const m = cols.length;
      if (m < 2) return 0;
      const tot = Array.from({ length: nObs }, (_, i) => cols.reduce((s, col) => s + col[i], 0));
      const sumVar = cols.reduce((s, col) => s + variance(col), 0);
      const totVar = variance(tot);
      const raw = (m / (m - 1)) * (1 - sumVar / Math.max(1e-9, totVar));
      return Math.max(-0.99, Math.min(0.999, raw));
    }

    const total = Array.from({ length: nObs }, (_, i) =>
      items.reduce((s, col) => s + col[i], 0)
    );
    const alpha = calcAlpha(items);

    const citc = items.map((col, idx) => {
      const rest = total.map((t, i) => t - col[i]);
      const withoutCols = items.filter((_, j) => j !== idx);
      return {
        label: `Mục ${idx + 1}`,
        r: corr(col, rest),
        alphaIfDeleted: calcAlpha(withoutCols),
      };
    });
    return { alpha, citc };
  }

  /* 2. Real OLS 2-Block Simulation on 30 synthetic students (Block 1: GPA -> Block 2: GPA + GenAI) */
  function computeOlsLab(betaGenAI, noiseLevel, showBlock2, collinearity) {
    const n = 30;
    const collin = Math.max(0, Math.min(0.93, Number(collinearity) || 0));
    const rng = mulberry32(202702);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const gpa = 2.0 + rng() * 1.9; // 2.0 .. 3.9
      const rawGen = 1.5 + rng() * 3.3; // 1.5 .. 4.8
      // Inject controllable correlation between GPA and GenAI to demonstrate VIF
      const gpaMapped = 1.5 + ((gpa - 2.0) / 1.9) * 3.3;
      const genai = collin * gpaMapped + (1 - collin) * rawGen;
      const err = gaussianPair(rng) * noiseLevel;
      const ca = 1.45 + 0.35 * (gpa - 2.0) + (betaGenAI * 0.55) * (genai - 2.5) + err;
      pts.push({ gpa, genai, ca: Math.max(1.0, Math.min(5.0, ca)) });
    }

    function fitSimple(xs, ys) {
      const m = ys.length;
      const mx = mean(xs);
      const my = mean(ys);
      let num = 0, den = 0;
      for (let i = 0; i < m; i++) {
        num += (xs[i] - mx) * (ys[i] - my);
        den += (xs[i] - mx) ** 2;
      }
      const b1 = num / Math.max(1e-9, den);
      const b0 = my - b1 * mx;
      const res = ys.map((y, i) => y - (b0 + b1 * xs[i]));
      const ssTot = ys.reduce((s, y) => s + (y - my) ** 2, 0);
      const ssRes = res.reduce((s, e) => s + e * e, 0);
      const r2 = 1 - ssRes / Math.max(1e-9, ssTot);
      const adjR2 = 1 - (1 - r2) * ((m - 1) / (m - 2)); // preserve negative adjR2 honestly
      const seB1 = Math.sqrt((ssRes / Math.max(1, m - 2)) / Math.max(1e-9, den));
      const tB1 = b1 / Math.max(1e-9, seB1);
      const pB1 = approxTwoSidedP(tB1, m - 2);
      const betaStd = b1 * (Math.sqrt(variance(xs)) / Math.max(1e-9, Math.sqrt(variance(ys))));
      return { b0, b1, r2, adjR2, seB1, tB1, pB1, betaStd, ssRes, ssTot };
    }

    // Multiple OLS (intercept + x1(gpa) + x2(genai)) via 3x3 normal equations + inverse for SE
    function fitTwo(x1, x2, y) {
      const m = y.length;
      const XTX = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
      const XTy = [0, 0, 0];
      for (let i = 0; i < m; i++) {
        const row = [1, x1[i], x2[i]];
        for (let r = 0; r < 3; r++) {
          XTy[r] += row[r] * y[i];
          for (let c = 0; c < 3; c++) XTX[r][c] += row[r] * row[c];
        }
      }
      // Gauss-Jordan on [XTX | I | XTy]
      const A = XTX.map((r, i) => [
        ...r,
        i === 0 ? 1 : 0,
        i === 1 ? 1 : 0,
        i === 2 ? 1 : 0,
        XTy[i],
      ]);
      for (let i = 0; i < 3; i++) {
        let piv = i;
        for (let r = i + 1; r < 3; r++) {
          if (Math.abs(A[r][i]) > Math.abs(A[piv][i])) piv = r;
        }
        [A[i], A[piv]] = [A[piv], A[i]];
        const div = Math.abs(A[i][i]) < 1e-12 ? 1e-9 : A[i][i];
        for (let c = 0; c < 7; c++) A[i][c] /= div;
        for (let r = 0; r < 3; r++) {
          if (r === i) continue;
          const f = A[r][i];
          for (let c = 0; c < 7; c++) A[r][c] -= f * A[i][c];
        }
      }
      const b0 = A[0][6], b1 = A[1][6], b2 = A[2][6];
      const inv11 = A[1][4], inv22 = A[2][5];
      const my = mean(y);
      const res = y.map((v, i) => v - (b0 + b1 * x1[i] + b2 * x2[i]));
      const ssTot = y.reduce((s, v) => s + (v - my) ** 2, 0);
      const ssRes = res.reduce((s, e) => s + e * e, 0);
      const mse = ssRes / Math.max(1, m - 3);
      const r2 = Math.max(0, 1 - ssRes / Math.max(1e-9, ssTot));
      const adjR2 = 1 - (1 - r2) * ((m - 1) / (m - 3)); // preserve negative values
      const seB1 = Math.sqrt(Math.max(0, mse * inv11));
      const seB2 = Math.sqrt(Math.max(0, mse * inv22));
      const tB1 = b1 / Math.max(1e-9, seB1);
      const tB2 = b2 / Math.max(1e-9, seB2);
      const pB1 = approxTwoSidedP(tB1, m - 3);
      const pB2 = approxTwoSidedP(tB2, m - 3);

      const sdY = Math.sqrt(variance(y));
      const beta1Std = b1 * (Math.sqrt(variance(x1)) / Math.max(1e-9, sdY));
      const beta2Std = b2 * (Math.sqrt(variance(x2)) / Math.max(1e-9, sdY));

      const r12 = corr(x1, x2);
      const vif = 1 / Math.max(1e-4, 1 - r12 * r12);

      let dwNum = 0;
      for (let i = 1; i < res.length; i++) dwNum += (res[i] - res[i - 1]) ** 2;
      const dw = dwNum / Math.max(1e-9, ssRes);

      return { b0, b1, b2, r2, adjR2, seB1, seB2, tB1, tB2, pB1, pB2, beta1Std, beta2Std, vif, dw, ssRes };
    }

    const xsGpa = pts.map((p) => p.gpa);
    const xsGen = pts.map((p) => p.genai);
    const ys = pts.map((p) => p.ca);

    const b1Fit = fitSimple(xsGpa, ys);
    const b2Fit = fitTwo(xsGpa, xsGen, ys);
    const deltaR2 = Math.max(0, b2Fit.r2 - b1Fit.r2);
    const fChange = (deltaR2 / Math.max(1e-9, (1 - b2Fit.r2) / (n - 3)));
    const meanGpa = mean(xsGpa);

    // SVG plot: Block 1 plots GPA vs CA; Block 2 plots GenAI vs CA with GPA-ADJUSTED partial prediction line!
    const W = 560, H = 272, padL = 46, padB = 42, padT = 22, padR = 16;
    const xMin = showBlock2 ? 1.2 : 1.8;
    const xMax = showBlock2 ? 5.0 : 4.1;
    const yMin = 1.0, yMax = 5.0;
    const sx = (v) => padL + ((v - xMin) / (xMax - xMin)) * (W - padL - padR);
    const sy = (v) => H - padB - ((v - yMin) / (yMax - yMin)) * (H - padB - padT);

    // Y-axis grid ticks
    const yTicks = [1, 2, 3, 4, 5].map((tick) => `
      <line x1="${padL}" y1="${sy(tick).toFixed(1)}" x2="${W - padR}" y2="${sy(tick).toFixed(1)}" stroke="#E6E0D3" stroke-width="1"/>
      <text x="${padL - 8}" y="${(sy(tick) + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#555D57">${tick}</text>
    `).join("");

    // Regression line: Block 2 uses GPA-adjusted multiple OLS slice at GPA = meanGpa!
    const lineSlope = showBlock2 ? b2Fit.b2 : b1Fit.b1;
    const lineIntercept = showBlock2 ? (b2Fit.b0 + b2Fit.b1 * meanGpa) : b1Fit.b0;
    const ly1 = lineIntercept + lineSlope * xMin;
    const ly2 = lineIntercept + lineSlope * xMax;

    const residualLines = pts.map((p) => {
      const xv = showBlock2 ? p.genai : p.gpa;
      const yHat = showBlock2 ? (b2Fit.b0 + b2Fit.b1 * p.gpa + b2Fit.b2 * p.genai) : (b1Fit.b0 + b1Fit.b1 * p.gpa);
      return `<line x1="${sx(xv).toFixed(1)}" y1="${sy(p.ca).toFixed(1)}" x2="${sx(xv).toFixed(1)}" y2="${sy(yHat).toFixed(1)}" stroke="${showBlock2 ? '#244A3A' : '#8A3E28'}" stroke-width="1" opacity="0.28"/>`;
    }).join("");

    const dots = pts.map((p) =>
      `<circle cx="${sx(showBlock2 ? p.genai : p.gpa).toFixed(1)}" cy="${sy(p.ca).toFixed(1)}" r="4.5" fill="${showBlock2 ? '#244A3A' : '#8A3E28'}" opacity="0.86"><title>GPA: ${p.gpa.toFixed(2)} | GenAI: ${p.genai.toFixed(2)} | CA: ${p.ca.toFixed(2)}</title></circle>`
    ).join("");

    const svg = `
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Biểu đồ hồi quy OLS mô phỏng">
        ${yTicks}
        <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#202521" stroke-width="1.2"/>
        <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#202521" stroke-width="1.2"/>
        ${residualLines}
        <line x1="${sx(xMin).toFixed(1)}" y1="${sy(ly1).toFixed(1)}" x2="${sx(xMax).toFixed(1)}" y2="${sy(ly2).toFixed(1)}" stroke="${showBlock2 ? '#244A3A' : '#8A3E28'}" stroke-width="2.6"/>
        ${dots}
        <text x="${W / 2 + 10}" y="${H - 10}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#4E5650">
          ${showBlock2 ? `Năng lực GenAI · Đường dự báo Khối 2 (giữ GPA TB = ${fmtNum(meanGpa, 2)})` : "GPA hệ 4 · Đường hồi quy Khối 1 (mô phỏng)"}
        </text>
        <text x="14" y="${H / 2}" text-anchor="middle" font-size="11.5" font-weight="600" fill="#4E5650" transform="rotate(-90 14 ${H / 2})">CA (thích ứng)</text>
      </svg>`;

    return {
      svg,
      n,
      meanGpa,
      r2Block1: b1Fit.r2,
      adjR2Block1: b1Fit.adjR2,
      r2Block2: b2Fit.r2,
      adjR2: b2Fit.adjR2,
      deltaR2,
      fChange,
      // Unstandardized B & Standardized Beta
      bGpa1: b1Fit.b1,
      betaGpa1: b1Fit.betaStd,
      tGpa1: b1Fit.tB1,
      pGpa1: b1Fit.pB1,
      bGpa2: b2Fit.b1,
      betaGpa2: b2Fit.beta1Std,
      tGpa2: b2Fit.tB1,
      pGpa2: b2Fit.pB1,
      bGen: b2Fit.b2,
      betaGen: b2Fit.beta2Std,
      tGen: b2Fit.tB2,
      pGen: b2Fit.pB2,
      vif: b2Fit.vif,
      dw: b2Fit.dw,
    };
  }

  /* 3. Render EFA PAF+Promax Factor Loading Matrix Heatmap (magnitude-safe, preserves signs) */
  function renderEfaHeatmap(sc, threshold) {
    const minLoad = Number(threshold) || 0.5;
    const clsFor = (v, row) => {
      const a1 = Math.abs(row.f1);
      const a2 = Math.abs(row.f2);
      const av = Math.abs(v);
      const cross = a1 >= 0.35 && a2 >= 0.35 && (Math.min(a1, a2) >= 0.45 || Math.abs(a1 - a2) < 0.2);
      if (cross && av >= 0.35) return "efa-cross";
      if (av >= minLoad) return "efa-good";
      return "efa-low";
    };
    const badgeCls = sc.status === "ok" ? "lvl-basic" : (sc.status === "warn" ? "lvl-deep" : "lvl-trap");
    return `
      <div class="paper-block ${sc.status === "ok" ? "accent-forest" : (sc.status === "warn" ? "accent-amber" : "accent-terra")}">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <strong style="font-family:var(--font-serif);font-size:1.05rem;">${esc(sc.title)}</strong>
          <span class="lvl-badge ${badgeCls}">KMO = ${esc(sc.kmo)} · Bartlett = ${esc(sc.bartlett)} · TVE = ${esc(sc.tve)}</span>
        </div>
        <div class="tbl-wrap" style="margin:8px 0;">
          <table class="ed-table">
            <thead><tr><th>Biến quan sát</th><th class="num">Nhân tố 1 (NA)</th><th class="num">Nhân tố 2 (CT)</th><th>Chẩn đoán (ngưỡng |tải| ≥ ${fmtNum(minLoad, 2)})</th></tr></thead>
            <tbody>
              ${sc.rows.map((r) => {
                const a1 = Math.abs(r.f1);
                const a2 = Math.abs(r.f2);
                const cross = a1 >= 0.35 && a2 >= 0.35 && (Math.min(a1, a2) >= 0.45 || Math.abs(a1 - a2) < 0.2);
                const weak = a1 < minLoad && a2 < minLoad;
                const diag = cross
                  ? "Tải chéo (chênh < 0,20 · rà & chạy lại)"
                  : (weak ? `Tải yếu (< ${fmtNum(minLoad, 2)})` : "Bám rõ 1 nhân tố ✓");
                return `<tr>
                  <td><strong>${esc(r.item)}</strong></td>
                  <td class="num ${clsFor(r.f1, r)}">${fmtNum(r.f1, 2)}</td>
                  <td class="num ${clsFor(r.f2, r)}">${fmtNum(r.f2, 2)}</td>
                  <td style="font-size:0.82rem;color:${cross || weak ? "var(--terra)" : "var(--forest)"};font-weight:600;">${diag}</td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
        <p style="margin:6px 0 3px;"><strong>Quyết định xử lý:</strong> ${esc(sc.verdict)}</p>
        <p style="margin:0;font-size:0.88rem;color:var(--ink-muted);">${esc(sc.note)}</p>
      </div>`;
  }

  /* 4. Render Interactive SPSS Output Decoder */
  function renderSpssDecoder(dec, activeCellId) {
    if (!dec) return "";
    const activeCell = (dec.cells || []).find((c) => c.id === activeCellId) || (dec.cells || [])[0];
    return `
      <div class="paper-block accent-forest">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <strong style="font-family:var(--font-serif);font-size:1.05rem;">${esc(dec.title)}</strong>
          <span class="mono-anchor warn">Mô phỏng học tập — KHÔNG phải kết quả thật</span>
        </div>
        <p style="margin:0 0 10px;font-size:0.9rem;color:var(--ink-muted);">${esc(dec.prompt)}</p>
        <div class="tbl-wrap" style="margin:8px 0;">
          <table class="ed-table spss-table">
            <thead><tr>${dec.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
            <tbody>
              ${dec.rows.map((row) => `
                <tr>
                  ${row.map((cell) => {
                    if (cell && typeof cell === "object" && cell.id) {
                      const isAct = activeCell && activeCell.id === cell.id;
                      return `<td><button type="button" class="spss-cell-btn ${isAct ? "active" : ""}" data-spss-cell="${esc(cell.id)}" aria-pressed="${isAct}">${esc(cell.text)}</button></td>`;
                    }
                    return `<td>${esc(cell)}</td>`;
                  }).join("")}
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
        ${activeCell ? `
          <div class="paper-block accent-amber" style="margin:10px 0 0;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:4px;">
              <strong style="color:var(--forest);">${esc(activeCell.label)}</strong>
              <span class="lvl-badge ${activeCell.ok ? "lvl-basic" : "lvl-trap"}">${activeCell.ok ? "Đạt chuẩn tham khảo" : "Cảnh báo / Điểm dừng"}</span>
            </div>
            <p style="margin:0 0 5px;"><strong>Đọc hiểu:</strong> ${esc(activeCell.explain)}</p>
            <p style="margin:0;font-size:0.88rem;color:var(--ink-muted);"><strong>Cách nói trước Hội đồng:</strong> ${esc(activeCell.defense)}</p>
          </div>
        ` : ""}
      </div>`;
  }

  return {
    computeAlpha,
    computeOlsLab,
    renderEfaHeatmap,
    renderSpssDecoder,
    fmtNum,
    esc,
  };
});
