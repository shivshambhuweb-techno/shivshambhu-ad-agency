/* ShivShambhu Technologies agency site. Progressive enhancement only. */
(() => {
  "use strict";
  document.documentElement.classList.add("js");

  // Mobile navigation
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

  // Hero hoarding preview
  const moods = {
    launch:  { top: "Now open in your city", line: "Come see what is new." },
    festive: { top: "Festive greetings from", line: "Celebrate with us this season." },
    offer:   { top: "A special offer from", line: "Visit or call to know more." }
  };
  const form = document.getElementById("try");
  const input = document.getElementById("biz");
  const board = document.querySelector(".board");
  const el = (id) => document.getElementById(id);
  let timer;

  const render = () => {
    const mood = form.elements.mood.value;
    const name = input.value.trim() || "Your Business";
    board.dataset.theme = mood;
    el("p-top").textContent = moods[mood].top;
    el("p-name").textContent = name;
    el("p-line").textContent = moods[mood].line;
    // Long single words need a smaller size to stay on one line
    const longest = Math.max(...name.split(/\s+/).map((w) => w.length));
    el("p-name").style.fontSize = Math.min(16, 150 / longest) + "cqi";
    clearTimeout(timer);
    timer = setTimeout(() => {
      el("live").textContent = `Preview: ${moods[mood].top} ${name}. ${moods[mood].line}`;
    }, 700);
  };
  form.hidden = false;
  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());

  // Reel pause control
  const pause = document.querySelector(".pause");
  pause.hidden = false;
  pause.addEventListener("click", () => {
    const paused = document.querySelector(".w-reel").classList.toggle("paused");
    pause.setAttribute("aria-pressed", String(paused));
    pause.textContent = paused ? "Play animation" : "Pause animation";
  });

  // Hide the floating button where WhatsApp links are already on screen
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
