/* Studio step 1: Ad Creator.
   Draws an original advertisement template on a canvas from the visitor's choices. No uploads, no network. */
(() => {
  "use strict";
  const D = window.SS_DATA;
  const SS = window.SS;
  const canvas = document.getElementById("ac-canvas");
  if (!canvas || !D || !SS) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;

  const nameEl = document.getElementById("ac-name");
  const catEl = document.getElementById("ac-cat");
  const msgEl = document.getElementById("ac-msg");
  const countEl = document.getElementById("ac-count");
  const statusEl = document.getElementById("ac-status");
  const liveEl = document.getElementById("ac-live");
  const ANTON = "Anton, Impact, 'Arial Narrow', sans-serif";
  const SANS = "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";

  /* ---------- Controls ---------- */
  SS.fillCategorySelect(catEl);

  const radios = (host, name, items) => {
    Object.entries(items).forEach(([id, it]) => {
      const label = document.createElement("label");
      const input = document.createElement("input");
      input.type = "radio"; input.name = name; input.value = id;
      const span = document.createElement("span");
      if (it.bg) {
        const sw = document.createElement("i");
        sw.className = "sw";
        sw.style.setProperty("--c1", it.bg);
        sw.style.setProperty("--c2", it.name);
        sw.setAttribute("aria-hidden", "true");
        span.append(sw);
      }
      span.append(document.createTextNode(it.label));
      label.append(input, span);
      host.append(label);
    });
  };
  radios(document.getElementById("ac-campaign"), "ac-campaign", D.campaigns);
  radios(document.getElementById("ac-style"), "ac-style", D.styles);

  const syncUI = () => {
    const s = SS.all();
    if (document.activeElement !== nameEl) nameEl.value = s.business;
    catEl.value = s.category;
    if (document.activeElement !== msgEl) msgEl.value = s.message;
    countEl.textContent = String(msgEl.value.length);
    const c = document.querySelector(`input[name="ac-campaign"][value="${s.campaign}"]`);
    const st = document.querySelector(`input[name="ac-style"][value="${s.style}"]`);
    if (c) c.checked = true;
    if (st) st.checked = true;
    msgEl.placeholder = "Leave empty to use: " + D.campaigns[s.campaign].line;
  };

  /* ---------- Drawing helpers ---------- */
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  /* Split text into lines that fit maxW. Words longer than the line are broken. */
  const wrap = (text, maxW) => {
    const words = text.split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = "";
    words.forEach((w0) => {
      let w = w0;
      while (ctx.measureText(w).width > maxW && w.length > 1) {
        let i = w.length - 1;
        while (i > 1 && ctx.measureText(w.slice(0, i)).width > maxW) i--;
        if (cur) { lines.push(cur); cur = ""; }
        lines.push(w.slice(0, i));
        w = w.slice(i);
      }
      const t = cur ? cur + " " + w : w;
      if (ctx.measureText(t).width <= maxW) cur = t;
      else { if (cur) lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    return lines;
  };

  const layoutName = (text) => {
    const t = text.toUpperCase();
    const maxW = 900;
    let s1 = 60;
    for (let s = 210; s >= 60; s -= 2) {
      ctx.font = `${s}px ${ANTON}`;
      if (ctx.measureText(t).width <= maxW) { s1 = s; break; }
    }
    if (s1 >= 120 || !/\s/.test(t)) return { lines: [t], size: s1 };
    for (let s = 150; s > s1; s -= 2) {
      ctx.font = `${s}px ${ANTON}`;
      const lines = wrap(t, maxW);
      if (lines.length <= 2) return { lines, size: s };
    }
    return { lines: [t], size: s1 };
  };

  const layoutMsg = (text) => {
    const maxW = 880;
    for (let s = 56; s >= 38; s -= 2) {
      ctx.font = `700 ${s}px ${SANS}`;
      const lines = wrap(text, maxW);
      if (lines.length <= 4) return { lines, size: s, lh: Math.round(s * 1.28) };
    }
    ctx.font = `700 38px ${SANS}`;
    const lines = wrap(text, maxW).slice(0, 4);
    lines[3] = lines[3].replace(/.{0,3}$/, "...");
    return { lines, size: 38, lh: 49 };
  };

  /* ---------- Backgrounds, one per style ---------- */
  const art = (st, cx, cy, r) => {
    ctx.save();
    if (st.art === "rays") {
      ctx.translate(cx, cy);
      ctx.fillStyle = "rgba(229, 9, 104, .16)";
      for (let i = 0; i < 24; i++) {
        const a = (i * 2 * Math.PI) / 24;
        ctx.beginPath(); ctx.moveTo(0, 0);
        ctx.arc(0, 0, 1500, a, a + Math.PI / 24);
        ctx.closePath(); ctx.fill();
      }
    } else if (st.art === "glow") {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r * 2.4);
      g.addColorStop(0, "rgba(255, 179, 0, .42)");
      g.addColorStop(1, "rgba(255, 179, 0, 0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(255, 179, 0, .85)"; ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, W - 72, H - 72);
    } else if (st.art === "circles") {
      ctx.fillStyle = "rgba(255, 255, 255, .10)";
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.6, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, .07)";
      ctx.beginPath(); ctx.arc(120, H - 160, 260, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(W - 90, 330, 190, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = "#f4eff6";
      ctx.beginPath(); ctx.arc(cx, cy, r * 1.4, 0, 7); ctx.fill();
      ctx.strokeStyle = "#27082f"; ctx.lineWidth = 18;
      ctx.strokeRect(9, 9, W - 18, H - 18);
    }
    ctx.restore();
  };

  /* ---------- Category motifs, original vector shapes drawn in a -100..100 box ---------- */
  const motifs = {
    plate(p) {
      ctx.fillStyle = p.m1; ctx.beginPath(); ctx.arc(0, 0, 95, 0, 7); ctx.fill();
      ctx.fillStyle = p.bg; ctx.beginPath(); ctx.arc(0, 0, 72, 0, 7); ctx.fill();
      ctx.fillStyle = p.m2;
      [[0, -38], [36, -12], [22, 32], [-22, 32], [-36, -12]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 17, 0, 7); ctx.fill(); });
      ctx.fillStyle = p.m1; ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); ctx.fill();
    },
    book(p) {
      ctx.fillStyle = p.m1;
      ctx.beginPath(); ctx.moveTo(-6, -62); ctx.bezierCurveTo(-30, -84, -72, -84, -98, -68); ctx.lineTo(-98, 52); ctx.bezierCurveTo(-72, 36, -30, 38, -6, 60); ctx.closePath(); ctx.fill();
      ctx.fillStyle = p.m2;
      ctx.beginPath(); ctx.moveTo(6, -62); ctx.bezierCurveTo(30, -84, 72, -84, 98, -68); ctx.lineTo(98, 52); ctx.bezierCurveTo(72, 36, 30, 38, 6, 60); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = p.bg; ctx.lineWidth = 5; ctx.lineCap = "round";
      [-24, 0, 24].forEach((y) => { ctx.beginPath(); ctx.moveTo(-82, y - 8); ctx.lineTo(-22, y + 2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(82, y - 8); ctx.lineTo(22, y + 2); ctx.stroke(); });
    },
    bag(p) {
      ctx.strokeStyle = p.m2; ctx.lineWidth = 14; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(0, -26, 36, Math.PI, 0); ctx.stroke();
      ctx.fillStyle = p.m1;
      ctx.beginPath(); ctx.moveTo(-72, -28); ctx.lineTo(72, -28); ctx.lineTo(84, 92); ctx.lineTo(-84, 92); ctx.closePath(); ctx.fill();
      ctx.fillStyle = p.m2;
      ctx.beginPath(); ctx.arc(-26, -10, 8, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(26, -10, 8, 0, 7); ctx.fill();
    },
    gem(p) {
      ctx.fillStyle = p.m1;
      ctx.beginPath(); ctx.moveTo(-58, -62); ctx.lineTo(58, -62); ctx.lineTo(96, -14); ctx.lineTo(0, 96); ctx.lineTo(-96, -14); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = p.m2; ctx.lineWidth = 7; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(-96, -14); ctx.lineTo(96, -14);
      ctx.moveTo(-58, -62); ctx.lineTo(-30, -14); ctx.lineTo(0, 96); ctx.lineTo(30, -14); ctx.lineTo(58, -62);
      ctx.moveTo(-30, -14); ctx.lineTo(0, -62); ctx.lineTo(30, -14); ctx.stroke();
    },
    house(p) {
      ctx.fillStyle = p.m2;
      ctx.beginPath(); ctx.moveTo(-104, -6); ctx.lineTo(0, -94); ctx.lineTo(104, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = p.m1; ctx.fillRect(-76, -6, 152, 96);
      ctx.fillStyle = p.bg; ctx.fillRect(-18, 28, 36, 62);
      ctx.fillRect(-62, 14, 28, 28); ctx.fillRect(34, 14, 28, 28);
    },
    cross(p) {
      ctx.fillStyle = p.m1; ctx.beginPath(); ctx.arc(0, 0, 96, 0, 7); ctx.fill();
      ctx.fillStyle = p.m2; ctx.fillRect(-18, -58, 36, 116); ctx.fillRect(-58, -18, 116, 36);
    },
    leaf(p) {
      ctx.fillStyle = p.m1;
      ctx.beginPath(); ctx.moveTo(0, -96); ctx.bezierCurveTo(80, -58, 94, 28, 0, 96); ctx.bezierCurveTo(-94, 28, -80, -58, 0, -96); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = p.bg; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(0, 86);
      ctx.moveTo(0, -10); ctx.lineTo(34, -40); ctx.moveTo(0, 22); ctx.lineTo(-34, -8); ctx.moveTo(0, 48); ctx.lineTo(28, 24); ctx.stroke();
      ctx.fillStyle = p.m2; ctx.beginPath(); ctx.arc(66, 70, 14, 0, 7); ctx.fill();
    },
    bars(p) {
      ctx.fillStyle = p.m1;
      ctx.fillRect(-90, 14, 42, 76); ctx.fillRect(-21, -26, 42, 116); ctx.fillRect(48, -66, 42, 156);
      ctx.strokeStyle = p.m2; ctx.lineWidth = 11; ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(-96, -20); ctx.lineTo(-30, -62); ctx.lineTo(10, -42); ctx.lineTo(82, -96); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(54, -98); ctx.lineTo(84, -98); ctx.lineTo(84, -68); ctx.stroke();
    }
  };

  /* ---------- Draw ---------- */
  const draw = (announce) => {
    const s = SS.all();
    const st = D.styles[s.style] || D.styles.bold;
    const cp = D.campaigns[s.campaign] || D.campaigns.launch;
    const cat = SS.category(s.category) || D.categories[0];
    const name = (s.business || "").trim() || "Your Business";
    const msg = (s.message || "").trim() || cp.line;

    ctx.save();
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = st.bg; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";

    const nm = layoutName(name);
    const nameLH = Math.round(nm.size * 1.06);
    const nameTop = 196;
    const nameBottom = nameTop + nm.lines.length * nameLH;
    const ms = layoutMsg(msg);
    const msgBottom = 1122;
    const msgTop = msgBottom - ms.lines.length * ms.lh;
    const zoneTop = nameBottom + 24, zoneBottom = msgTop - 36;
    const r = Math.max(70, Math.min(200, (zoneBottom - zoneTop) / 2));
    const cx = W / 2, cy = (zoneTop + zoneBottom) / 2;

    art(st, cx, cy, r);

    /* eyebrow */
    ctx.fillStyle = st.ink;
    ctx.font = `700 40px ${SANS}`;
    ctx.fillText(cp.eyebrow.toUpperCase(), cx, 148);

    /* business name */
    ctx.fillStyle = st.name;
    ctx.font = `${nm.size}px ${ANTON}`;
    nm.lines.forEach((line, i) => ctx.fillText(line, cx, nameTop + i * nameLH + nm.size * 0.86));

    /* motif */
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(r / 100, r / 100);
    (motifs[cat.motif] || motifs.bars)({ m1: st.m1, m2: st.m2, bg: st.art === "frame" ? "#f4eff6" : st.bg });
    ctx.restore();

    /* sticker */
    if (cp.badge) {
      const bx = cx + r * 0.95, by = cy - r * 0.62, br = 96;
      ctx.save();
      ctx.translate(bx, by); ctx.rotate(-0.21);
      ctx.fillStyle = st.pill;
      ctx.beginPath();
      for (let i = 0; i < 32; i++) {
        const rad = i % 2 ? br * 0.86 : br;
        const a = (i * Math.PI) / 16;
        ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
      }
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = st.pillInk;
      ctx.font = `${cp.badge.length > 3 ? 46 : 60}px ${ANTON}`;
      ctx.fillText(cp.badge, 0, cp.badge.length > 3 ? 16 : 22);
      ctx.restore();
    }

    /* message */
    ctx.fillStyle = st.ink;
    ctx.font = `700 ${ms.size}px ${SANS}`;
    ms.lines.forEach((line, i) => ctx.fillText(line, cx, msgTop + i * ms.lh + ms.size));

    /* call to action */
    ctx.font = `700 36px ${SANS}`;
    const tw = ctx.measureText(cp.cta).width;
    const bw = tw + 120, bh = 88, by = 1170;
    ctx.fillStyle = st.pill;
    rr(cx - bw / 2, by, bw, bh, 8); ctx.fill();
    ctx.fillStyle = st.pillInk;
    ctx.fillText(cp.cta, cx, by + 57);

    /* credit */
    ctx.globalAlpha = 0.75;
    ctx.fillStyle = st.ink;
    ctx.font = `700 22px ${SANS}`;
    ctx.fillText("CONCEPT PREVIEW  \u00B7  SHIVSHAMBHU TECHNOLOGIES", cx, 1316);
    ctx.restore();

    canvas.setAttribute("aria-label",
      `Advertisement preview. ${cp.label} campaign in the ${st.label} style. ${cp.eyebrow} ${name}. ${msg}. Button: ${cp.cta}.`);
    if (announce === true) queueLive(`Preview updated: ${cp.eyebrow} ${name}. ${msg}`);
  };

  let raf = 0, liveTimer = 0;
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => draw(true)); };
  function queueLive(text) {
    clearTimeout(liveTimer);
    liveTimer = setTimeout(() => { liveEl.textContent = text; }, 900);
  }
  const setStatus = (t) => { statusEl.textContent = t; };

  /* ---------- Events ---------- */
  nameEl.addEventListener("input", () => SS.set({ business: nameEl.value, adTouched: true }, "ad"));
  catEl.addEventListener("change", () => SS.set({ category: catEl.value, adTouched: true }, "ad"));
  msgEl.addEventListener("input", () => { countEl.textContent = String(msgEl.value.length); SS.set({ message: msgEl.value, adTouched: true }, "ad"); });
  document.getElementById("ac-form").addEventListener("change", (e) => {
    if (e.target.name === "ac-campaign") SS.set({ campaign: e.target.value, adTouched: true }, "ad");
    if (e.target.name === "ac-style") SS.set({ style: e.target.value, adTouched: true }, "ad");
  });
  document.getElementById("ac-form").addEventListener("submit", (e) => e.preventDefault());

  const slug = (t) => (t || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "your-business";

  document.getElementById("ac-download").addEventListener("click", () => {
    draw();
    const file = `${slug(SS.get("business"))}-ad-preview.png`;
    try {
      canvas.toBlob((blob) => {
        if (!blob) { setStatus("The image could not be created here. Press and hold, or right-click, the preview to save it."); return; }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url; a.download = file;
        document.body.append(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        setStatus(`Downloaded ${file}.`);
      }, "image/png");
    } catch (err) {
      setStatus("The image could not be created here. Press and hold, or right-click, the preview to save it.");
    }
  });

  document.getElementById("ac-reset").addEventListener("click", () => {
    SS.reset(["business", "category", "campaign", "style", "message", "adTouched"]);
    nameEl.value = ""; msgEl.value = "";
    setStatus("Preview reset to the starting design.");
    nameEl.focus();
  });

  document.getElementById("ac-send").addEventListener("click", () => {
    SS.set({ adTouched: true }, "ad");
    SS.goTo("enquiry");
  });

  const AD_KEYS = ["business", "category", "campaign", "style", "message"];
  SS.on((patch) => {
    syncUI();
    if (AD_KEYS.some((k) => k in patch)) schedule();
  });

  syncUI();
  draw();
  if (document.fonts && document.fonts.load) {
    Promise.all([document.fonts.load(`200px Anton`), document.fonts.load(`700 40px "DM Sans"`)]).then(() => { draw(); }).catch(() => {});
  }
})();
