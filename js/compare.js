/* Studio step 2: Before and after comparison slider.
   The "after" images are our own gallery concepts. The "before" versions are drawn in HTML and CSS. */
(() => {
  "use strict";
  const box = document.getElementById("cmp");
  if (!box) return;

  const PAIRS = [
    { tab: "Coaching admissions", id: "social-coaching", brand: "Orbit Learning Hub",
      brief: "An admission post for a fictional coaching institute.",
      changes: ["One clear headline replaces five competing styles.", "Colours and type follow one brand look, with strong contrast.", "\u201CReserve your seat\u201D becomes a real button, so the next step is obvious."] },
    { tab: "Restaurant offer", id: "social-restaurant", brand: "Spice Lane Kitchen",
      brief: "A weekend offer post for a fictional restaurant.",
      changes: ["The thali plate becomes the hero instead of a plain circle.", "The headline is split in two lines and coloured to guide the eye.", "The offer is easy to read and the booking button is easy to find."] },
    { tab: "Winter sale", id: "poster-sale", brand: "Threadline Store",
      brief: "A sale poster for a fictional clothing store.",
      changes: ["The discount sits on its own band, so it is seen first.", "Fewer fonts and colours give the poster a clear reading order.", "One short supporting line and one action replace the clutter."] }
  ];

  const handle = document.getElementById("cmp-handle");
  const afterImg = document.getElementById("cmp-after");
  const basics = [...box.querySelectorAll(".basic")];
  const tabsHost = document.getElementById("cmp-tabs");
  const brandEl = document.getElementById("cmp-brand");
  const briefEl = document.getElementById("cmp-brief");
  const changesEl = document.getElementById("cmp-changes");

  let pos = 50;
  let current = 0;

  const setPos = (v) => {
    pos = Math.max(0, Math.min(100, Math.round(v)));
    box.style.setProperty("--pos", pos + "%");
    handle.setAttribute("aria-valuenow", String(pos));
    handle.setAttribute("aria-valuetext",
      pos >= 98 ? "Showing the basic design" :
      pos <= 2 ? "Showing our concept" :
      `Basic design on the left, our concept on the right. ${pos} percent basic.`);
  };

  const setPair = (i) => {
    current = i;
    const p = PAIRS[i];
    const c = window.SSPreview && window.SSPreview.get(p.id);
    afterImg.src = c ? c.full : `assets/gallery/images/full/${p.id}.webp`;
    afterImg.alt = c ? "Our concept: " + c.alt : "Our professional concept";
    basics.forEach((b, n) => { b.hidden = n !== i; });
    brandEl.textContent = p.brand;
    briefEl.textContent = p.brief;
    changesEl.replaceChildren(...p.changes.map((t) => { const li = document.createElement("li"); li.textContent = t; return li; }));
    [...tabsHost.children].forEach((b, n) => b.setAttribute("aria-pressed", String(n === i)));
    setPos(50);
  };

  PAIRS.forEach((p, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "f"; b.textContent = p.tab;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => setPair(i));
    tabsHost.append(b);
  });

  /* Pointer dragging (mouse, touch and pen). Vertical swipes still scroll the page. */
  const fromEvent = (e) => {
    const r = box.getBoundingClientRect();
    setPos(((e.clientX - r.left) / r.width) * 100);
  };
  let dragging = false;
  box.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging = true;
    try { box.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ }
    fromEvent(e);
    handle.focus({ preventScroll: true });
  });
  box.addEventListener("pointermove", (e) => { if (dragging) fromEvent(e); });
  const stop = (e) => {
    dragging = false;
    try { if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  };
  box.addEventListener("pointerup", stop);
  box.addEventListener("pointercancel", stop);

  /* Keyboard */
  handle.addEventListener("keydown", (e) => {
    const k = e.key;
    const big = e.shiftKey ? 10 : 5;
    if (k === "ArrowLeft" || k === "ArrowDown") setPos(pos - big);
    else if (k === "ArrowRight" || k === "ArrowUp") setPos(pos + big);
    else if (k === "PageDown") setPos(pos - 20);
    else if (k === "PageUp") setPos(pos + 20);
    else if (k === "Home") setPos(0);
    else if (k === "End") setPos(100);
    else return;
    e.preventDefault();
  });

  document.getElementById("cmp-show-before").addEventListener("click", () => setPos(100));
  document.getElementById("cmp-show-after").addEventListener("click", () => setPos(0));

  setPair(0);
})();
