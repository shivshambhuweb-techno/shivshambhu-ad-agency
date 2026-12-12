/* ShivShambhu Technologies gallery page. Progressive enhancement: without JavaScript every project is still listed. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  /* Mobile navigation */
  const menu = document.querySelector(".menu");
  const nav = document.getElementById("nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.textContent = open ? "Close" : "Menu";
  };
  menu.hidden = false;
  menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
  });

  /* Category filters */
  const tiles = [...document.querySelectorAll(".tile")];
  const buttons = [...document.querySelectorAll(".f")];
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");
  const applyFilter = (key) => {
    let shown = 0;
    tiles.forEach((t) => {
      const match = key === "all" || t.dataset.cat === key;
      t.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    count.textContent = `Showing ${shown} of ${tiles.length} projects`;
    empty.hidden = shown !== 0;
  };
  buttons.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter)));

  /* Lightbox */
  const lb = document.getElementById("lb");
  const stage = document.getElementById("lb-stage");
  const $ = (id) => document.getElementById(id);
  let index = 0;
  let opener = null;
  const visible = () => [...document.querySelectorAll(".tile:not([hidden]) .open")];

  const show = (list, i) => {
    index = (i + list.length) % list.length;
    const b = list[index];
    const d = b.dataset;
    stage.textContent = "";
    if (d.type === "video") {
      const v = document.createElement("video");
      v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "auto";
      v.poster = d.poster; v.src = d.video;
      v.setAttribute("aria-label", `${d.title}, ${d.brand}`);
      v.width = +d.w; v.height = +d.h;
      stage.appendChild(v);
      v.play().catch(() => {});
    } else {
      const img = document.createElement("img");
      img.src = d.full; img.alt = d.alt; img.width = +d.w; img.height = +d.h;
      stage.appendChild(img);
    }
    $("lb-cat").textContent = `${d.catlabel} · ${d.badge}`;
    $("lb-title").textContent = d.title;
    $("lb-brand").textContent = d.brand;
    $("lb-desc").textContent = d.desc;
    $("lb-pos").textContent = `${index + 1} of ${list.length}`;
    lb.querySelectorAll(".lb-prev, .lb-next").forEach((n) => (n.disabled = list.length < 2));
  };
  const step = (n) => { show(visible(), index + n); };
  const stopMedia = () => { const v = stage.querySelector("video"); if (v) v.pause(); stage.textContent = ""; };

  document.getElementById("grid").addEventListener("click", (e) => {
    const b = e.target.closest(".open");
    if (!b) return;
    const list = visible();
    opener = b;
    show(list, list.indexOf(b));
    lb.showModal();
  });
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  lb.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  lb.querySelector(".lb-next").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener("close", () => { stopMedia(); if (opener) opener.focus(); });
  lb.addEventListener("keydown", (e) => {
    const inVideo = e.target.tagName === "VIDEO";
    if (e.key === "ArrowLeft" && !inVideo) { e.preventDefault(); step(-1); }
    if (e.key === "ArrowRight" && !inVideo) { e.preventDefault(); step(1); }
  });
  let startX = null;
  stage.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (startX === null || e.target.tagName === "VIDEO") return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    startX = null;
  }, { passive: true });

  /* Floating WhatsApp button: hide where other WhatsApp links are on screen */
  const float = document.querySelector(".float");
  if ("IntersectionObserver" in window) {
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      float.classList.toggle("off", seen.size > 0);
    });
    document.querySelectorAll(".hero .actions, #contact, footer").forEach((n) => io.observe(n));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
