/* Full-screen creative preview, shared by the gallery and the Creative Studio.
   Usage: SSPreview.open(["social-coaching", "reel-coaching"], 0, openerElement)
   Needs js/creatives-data.js (window.SS_CREATIVES) and css/preview.css. */
(() => {
  "use strict";

  const WA = "https://wa.me/917972345200";
  const GREETING = "Hello ShivShambhu Technologies! I\u2019m interested in your advertising and creative services and would like to discuss a project.";
  const byId = new Map((window.SS_CREATIVES || []).map((c) => [c.id, c]));

  let dlg, stage, refs, list = [], index = 0, opener = null, startX = null;

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  const field = (label, id) => {
    const wrap = el("div", "pv-field");
    wrap.append(el("dt", "", label));
    const dd = el("dd");
    dd.id = id;
    wrap.append(dd);
    return [wrap, dd];
  };

  function build() {
    dlg = el("dialog", "pv");
    dlg.setAttribute("aria-labelledby", "pv-title");

    const inner = el("div", "pv-in");

    const bar = el("div", "pv-bar");
    const pos = el("p", "pv-pos");
    pos.setAttribute("aria-live", "polite");
    const close = el("button", "pv-close", "Close");
    close.type = "button";
    close.setAttribute("aria-label", "Close preview");
    bar.append(pos, close);

    const body = el("div", "pv-body");
    stage = el("div", "pv-stage");
    const side = el("div", "pv-side");

    const badge = el("p", "pv-badge");
    const cat = el("p", "pv-cat");
    const title = el("h2", "pv-title");
    title.id = "pv-title";
    const brand = el("p", "pv-brand");

    const dl = el("dl", "pv-facts");
    const [fObj, dObj] = field("Campaign objective", "pv-objective");
    const [fAud, dAud] = field("Target audience", "pv-audience");
    const [fCon, dCon] = field("Creative concept", "pv-concept");
    const [fApp, dApp] = field("Design approach", "pv-approach");
    dl.append(fObj, fAud, fCon, fApp);

    const note = el("p", "pv-note");
    const cta = el("a", "btn btn-sun pv-cta", "Ask for something like this");
    cta.target = "_blank";
    cta.rel = "noopener";

    side.append(badge, cat, title, brand, dl, note, cta);
    body.append(stage, side);

    const nav = el("div", "pv-nav");
    const prev = el("button", "pv-prev", "Previous");
    prev.type = "button";
    prev.setAttribute("aria-label", "Previous creative");
    const next = el("button", "pv-next", "Next");
    next.type = "button";
    next.setAttribute("aria-label", "Next creative");
    const cta2 = el("a", "btn btn-sun pv-cta pv-cta-nav", "Ask for something like this");
    cta2.target = "_blank";
    cta2.rel = "noopener";
    nav.append(prev, cta2, next);

    inner.append(bar, body, nav);
    dlg.append(inner);
    document.body.append(dlg);

    refs = { pos, badge, cat, title, brand, dObj, dAud, dCon, dApp, note, cta, cta2, prev, next, close, body };

    close.addEventListener("click", () => dlg.close());
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", onClose);
    dlg.addEventListener("keydown", (e) => {
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
    });
    stage.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (startX === null || e.target.tagName === "VIDEO") return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });
  }

  function stopMedia() {
    const v = stage.querySelector("video");
    if (v) v.pause();
    stage.textContent = "";
  }

  function onClose() {
    stopMedia();
    document.documentElement.classList.remove("pv-open");
    if (opener && document.contains(opener)) opener.focus();
  }

  function show(i) {
    index = (i + list.length) % list.length;
    const c = list[index];
    stopMedia();

    if (c.type === "video") {
      const v = document.createElement("video");
      v.controls = true;
      v.playsInline = true;
      v.preload = "auto";
      v.poster = c.poster;
      v.src = c.video;
      v.width = c.w;
      v.height = c.h;
      v.setAttribute("aria-label", `${c.title}, ${c.brand}`);
      stage.append(v);
      v.play().catch(() => {});
    } else {
      const img = document.createElement("img");
      img.src = c.full;
      img.alt = c.alt;
      img.width = c.w;
      img.height = c.h;
      stage.append(img);
    }
    stage.dataset.orient = c.w > c.h ? "wide" : "tall";

    refs.badge.textContent = c.fictional ? "DEMO / CONCEPT PROJECT" : "OUR OWN BRAND INTRO";
    refs.badge.dataset.kind = c.fictional ? "demo" : "own";
    refs.cat.textContent = c.catLabel;
    refs.title.textContent = c.title;
    refs.brand.textContent = c.fictional ? `${c.brand} (fictional brand)` : c.brand;
    refs.dObj.textContent = c.objective;
    refs.dAud.textContent = c.audience;
    refs.dCon.textContent = c.concept;
    refs.dApp.textContent = c.approach;
    refs.note.textContent = c.fictional
      ? "Made by us to show our style. This is not client work, and no results are claimed."
      : "This is our own introduction video, not a fictional brand.";
    const msg = `${GREETING}\n\nI liked the \u201C${c.title}\u201D concept (${c.catLabel}) in your gallery and would like something similar for my business.`;
    refs.cta.href = refs.cta2.href = `${WA}?text=${encodeURIComponent(msg)}`;
    refs.pos.textContent = `${index + 1} of ${list.length}`;
    refs.prev.disabled = refs.next.disabled = list.length < 2;
    refs.body.scrollTop = 0;
  }

  function step(n) { show(index + n); }

  function open(ids, at, openerEl) {
    list = ids.map((id) => (typeof id === "string" ? byId.get(id) : id)).filter(Boolean);
    if (!list.length) return;
    if (!dlg) build();
    opener = openerEl || document.activeElement;
    document.documentElement.classList.add("pv-open");
    show(at || 0);
    if (!dlg.open) dlg.showModal();
  }

  window.SSPreview = { open, get: (id) => byId.get(id) };
})();
