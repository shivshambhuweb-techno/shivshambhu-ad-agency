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

  /* Full-screen creative preview (js/preview.js) */
  document.getElementById("grid").addEventListener("click", (e) => {
    const b = e.target.closest(".open");
    if (!b || !window.SSPreview) return;
    const ids = [...document.querySelectorAll(".tile:not([hidden]) .open")].map((n) => n.dataset.id);
    window.SSPreview.open(ids, ids.indexOf(b.dataset.id), b);
  });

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
