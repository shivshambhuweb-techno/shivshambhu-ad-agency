/* Studio step 5: WhatsApp enquiry builder.
   A five-step guided form. The visitor reviews (and can edit) the exact message before WhatsApp opens. */
(() => {
  "use strict";
  const D = window.SS_DATA;
  const SS = window.SS;
  const form = document.getElementById("enq-form");
  if (!form || !D || !SS) return;

  const WA = "https://wa.me/917972345200";
  const MAIL = "shivshambhu.web@gmail.com";
  const GREETING = "Hello ShivShambhu Technologies! I\u2019m interested in your advertising and creative services and would like to discuss a project.";

  const $ = (id) => document.getElementById(id);
  const nameEl = $("e-name"), catEl = $("e-cat"), descEl = $("e-desc"), budgetEl = $("e-budget");
  const msgEl = $("e-msg"), waEl = $("e-wa"), mailEl = $("e-mail");
  const errEl = $("enq-error"), liveEl = $("enq-step-live");
  const backBtn = $("enq-back"), nextBtn = $("enq-next");
  const steps = [...form.querySelectorAll(".enq-step")];
  const crumbs = [...$("enq-progress").children];
  const TITLES = ["Your business", "Services", "Campaign goal", "Details", "Review"];

  /* ---------- Build controls ---------- */
  catEl.append(new Option("Choose a category", ""));
  SS.fillCategorySelect(catEl);
  catEl.append(new Option("Something else (tell us below)", "other"));

  const svcHost = $("e-services");
  D.services.forEach((name, i) => {
    const label = document.createElement("label");
    label.className = "check";
    const input = document.createElement("input");
    input.type = "checkbox"; input.name = "service"; input.value = name; input.id = "svc-" + i;
    const span = document.createElement("span");
    span.textContent = name;
    label.append(input, span);
    svcHost.append(label);
  });

  const objHost = $("e-objective");
  D.enquiryObjectives.forEach((name, i) => {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "radio"; input.name = "objective"; input.value = name; input.id = "obj-" + i;
    const span = document.createElement("span");
    span.textContent = name;
    label.append(input, span);
    objHost.append(label);
  });

  const OBJ_FROM_EXPLORER = {
    awareness: "Build brand awareness",
    enquiries: "Get more enquiries and leads",
    footfall: "Bring people to my store or venue",
    sales: "Increase orders and sales"
  };

  /* ---------- Reading and writing the form ---------- */
  const checked = () => [...svcHost.querySelectorAll("input:checked")].map((i) => i.value);
  const objective = () => { const r = objHost.querySelector("input:checked"); return r ? r.value : ""; };

  /* The shared state is the single source of truth for name and category, so the
     enquiry follows the earlier tools (including their Reset) and they follow it. */
  let catTouched = false, objTouched = false;
  const prefill = () => {
    const s = SS.all();
    if (document.activeElement !== nameEl && nameEl.value !== s.business) nameEl.value = s.business;
    if (catEl.value !== "other" && !(catTouched && catEl.value === "")) {
      const want = (s.adTouched || s.exploreTouched || catTouched) ? s.category : "";
      if (catEl.value !== want) catEl.value = want;
    }
    if (s.services && s.services.length) {
      svcHost.querySelectorAll("input").forEach((i) => { if (s.services.includes(i.value)) i.checked = true; });
    }
    if (!objTouched) {
      let want = "";
      if (s.exploreTouched && OBJ_FROM_EXPLORER[s.objective]) want = OBJ_FROM_EXPLORER[s.objective];
      else if (s.adTouched && s.campaign === "launch") want = "Launch a new business or product";
      else if (s.adTouched && s.campaign === "festival") want = "Promote a festival or seasonal offer";
      if (want) { const r = [...objHost.querySelectorAll("input")].find((i) => i.value === want); if (r) r.checked = true; }
    }
  };
  catEl.addEventListener("change", () => { catTouched = true; if (catEl.value && catEl.value !== "other") SS.set({ category: catEl.value }, "enquiry"); });
  objHost.addEventListener("change", () => { objTouched = true; });
  nameEl.addEventListener("input", () => SS.set({ business: nameEl.value }, "enquiry"));

  /* ---------- Message ---------- */
  const buildMessage = () => {
    const s = SS.all();
    const catLabel = catEl.value === "other" ? "Other" : ((SS.category(catEl.value) || {}).label || "");
    const parts = [GREETING, ""];
    parts.push(`*Business:* ${nameEl.value.trim()}`);
    if (catLabel) parts.push(`*Category:* ${catLabel}`);
    const sv = checked();
    if (sv.length) parts.push(`*Services needed:* ${sv.join(", ")}`);
    if (objective()) parts.push(`*Goal:* ${objective()}`);
    if (descEl.value.trim()) parts.push(`*About the project:* ${descEl.value.trim()}`);
    if (budgetEl.value.trim()) parts.push(`*Approximate budget:* ${budgetEl.value.trim()}`);
    if (s.scope && s.scope.length) parts.push(`*Scope I planned:* ${s.scope.join("; ")}`);
    if (s.adTouched) {
      const cp = D.campaigns[s.campaign], st = D.styles[s.style];
      let line = `*Ad preview I tried:* ${cp.label}, ${st.label} style`;
      if ((s.message || "").trim()) line += `, message \u201C${s.message.trim()}\u201D`;
      parts.push(line);
    }
    if (s.idea) parts.push(`*Campaign idea I liked:* ${s.idea}`);
    parts.push("", "Please let me know the next steps. Thank you!");
    return parts.join("\n");
  };

  let dirty = false;
  const refreshLinks = () => {
    const text = msgEl.value;
    waEl.href = `${WA}?text=${encodeURIComponent(text)}`;
    mailEl.href = `mailto:${MAIL}?subject=${encodeURIComponent("Advertising project enquiry")}&body=${encodeURIComponent(text.replace(/\*/g, ""))}`;
  };
  msgEl.addEventListener("input", () => { dirty = true; refreshLinks(); });
  $("e-rebuild").addEventListener("click", () => {
    msgEl.value = buildMessage(); dirty = false; refreshLinks();
    $("e-copy-status").textContent = "Message rebuilt from your answers.";
  });
  $("e-copy").addEventListener("click", async () => {
    const status = $("e-copy-status");
    try {
      await navigator.clipboard.writeText(msgEl.value);
      status.textContent = "Message copied. You can paste it into WhatsApp or an email.";
    } catch (e) {
      msgEl.focus(); msgEl.select();
      try { status.textContent = document.execCommand("copy") ? "Message copied." : "Press Ctrl+C (or Copy) to copy the selected message."; }
      catch (err) { status.textContent = "Press Ctrl+C (or Copy) to copy the selected message."; }
    }
  });

  /* ---------- Steps ---------- */
  let step = 1;
  const fail = (msg, el) => { errEl.textContent = msg; errEl.hidden = false; if (el) el.focus(); return false; };
  const validate = (n) => {
    errEl.hidden = true;
    if (n === 1 && nameEl.value.trim().length < 2) return fail("Please enter your business name so we know who to reply to.", nameEl);
    if (n === 2 && !checked().length) return fail("Please choose at least one service. If you are not sure, pick Digital Campaign Strategy.", svcHost.querySelector("input"));
    if (n === 3 && !objective()) return fail("Please choose the main goal, or pick \u201CI am not sure yet\u201D.", objHost.querySelector("input"));
    return true;
  };

  const go = (n, focusLegend = true) => {
    step = n;
    steps.forEach((f) => f.classList.toggle("on", Number(f.dataset.step) === n));
    crumbs.forEach((li, i) => {
      li.classList.toggle("done", i + 1 < n);
      if (i + 1 === n) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
    });
    backBtn.hidden = n === 1;
    nextBtn.hidden = n === 5;
    nextBtn.textContent = n === 4 ? "Review my message" : "Next";
    errEl.hidden = true;
    if (n === 5) {
      if (!dirty) msgEl.value = buildMessage();
      refreshLinks();
      $("e-copy-status").textContent = "";
    }
    liveEl.textContent = `Step ${n} of 5: ${TITLES[n - 1]}`;
    if (focusLegend) {
      const lg = steps[n - 1].querySelector("legend");
      lg.setAttribute("tabindex", "-1");
      lg.focus({ preventScroll: true });
      const top = form.getBoundingClientRect().top;
      if (top < 0 || top > window.innerHeight * 0.5) form.scrollIntoView({ block: "start", behavior: "auto" });
    }
  };

  nextBtn.addEventListener("click", () => { if (validate(step)) go(step + 1); });
  backBtn.addEventListener("click", () => go(Math.max(1, step - 1)));
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && e.target.tagName === "INPUT" && e.target.type !== "checkbox" && e.target.type !== "radio") {
      e.preventDefault();
      if (!nextBtn.hidden) nextBtn.click();
    }
  });

  /* Studio tools above push their answers in here */
  SS.on((patch, source) => {
    if (source === "enquiry") return;
    prefill();
    if (step === 5 && !dirty) { msgEl.value = buildMessage(); refreshLinks(); }
  });

  prefill();
  go(1, false);
})();
