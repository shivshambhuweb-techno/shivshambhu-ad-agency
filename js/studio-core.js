/* Creative Studio core: navigation, shared state and small helpers.
   The state lets one tool prefill the next (ad preview -> ideas -> scope -> enquiry).
   It lives in sessionStorage when available and never leaves the browser. */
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

  /* Shared state */
  const KEY = "ss-studio-v1";
  const defaults = () => ({
    business: "", category: "retail", campaign: "launch", style: "bold", message: "", adTouched: false,
    audience: "families", objective: "enquiries", idea: "", exploreTouched: false,
    scope: [], services: []
  });
  let state = defaults();
  try {
    const saved = JSON.parse(sessionStorage.getItem(KEY) || "null");
    if (saved && typeof saved === "object") state = Object.assign(state, saved);
  } catch (e) { /* storage unavailable: keep state in memory */ }

  const listeners = new Set();
  const SS = {
    get: (k) => state[k],
    all: () => Object.assign({}, state),
    set(patch, source) {
      Object.assign(state, patch);
      try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
      listeners.forEach((fn) => fn(patch, source));
    },
    reset(keys) {
      const d = defaults();
      const patch = {};
      keys.forEach((k) => { patch[k] = d[k]; });
      SS.set(patch, "reset");
    },
    on: (fn) => listeners.add(fn),

    /* helpers shared by the tools */
    category: (id) => window.SS_DATA.categories.find((c) => c.id === id),
    fillCategorySelect(sel) {
      window.SS_DATA.categories.forEach((c) => {
        const o = document.createElement("option");
        o.value = c.id; o.textContent = c.label;
        sel.append(o);
      });
    },
    goTo(id) {
      const target = document.getElementById(id);
      if (!target) return;
      target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
      const h = target.querySelector("h2");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
    },
    announce(msg) {
      const live = document.getElementById("studio-live");
      if (!live) return;
      live.textContent = "";
      window.setTimeout(() => { live.textContent = msg; }, 60);
    }
  };
  window.SS = SS;

  /* Highlight the current step in the sticky step bar */
  const links = [...document.querySelectorAll(".subnav a")];
  if ("IntersectionObserver" in window && links.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((a) => {
          const on = a.getAttribute("href") === "#" + en.target.id;
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  /* Floating WhatsApp button: hide where other WhatsApp links are on screen */
  const float = document.querySelector(".float");
  if (float && "IntersectionObserver" in window) {
    const seen = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      float.classList.toggle("off", seen.size > 0);
    });
    document.querySelectorAll(".hero .actions, #enquiry, footer").forEach((n) => io.observe(n));
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
