/* Studio step 4: Scope planner / indicative estimator.
   Prices come only from js/pricing-config.js. While every price is null, no amount is shown:
   the visitor gets an itemised scope and a route to a written quotation. */
(() => {
  "use strict";
  const SS = window.SS;
  const form = document.getElementById("est-form");
  if (!form || !SS) return;

  const CFG = window.SS_PRICING || { enabled: false, prices: {}, disclaimer: "" };
  const P = CFG.prices || {};
  const linesEl = document.getElementById("est-lines");
  const totalEl = document.getElementById("est-total");
  const discEl = document.getElementById("est-disc");
  const sendBtn = document.getElementById("est-send");
  const msgEl = document.getElementById("est-msg");

  const monthsEl = document.getElementById("a-months");
  for (let m = 1; m <= 12; m++) monthsEl.append(new Option(m === 1 ? "1 month" : `${m} months`, String(m)));
  monthsEl.value = "3";

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  const qty = (id) => {
    const el = document.getElementById(id);
    const n = parseInt(el.value, 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(99, n)) : 0;
  };

  const BRAND = {
    logo: { label: "Branding: logo only", key: "brandingLogo" },
    kit: { label: "Branding: logo with colours and fonts", key: "brandingKit" },
    full: { label: "Branding: full identity with guidelines and templates", key: "brandingFull" }
  };

  /* Build the list of selected lines: { text, service, unit, count } */
  const collect = () => {
    const out = [];
    const add = (n, one, many, key, service) => { if (n > 0) out.push({ text: plural(n, one, many), service, unit: P[key], count: n }); };
    add(qty("q-social"), "social media creative", "social media creatives", "social", "Social Media Creative Design");
    add(qty("q-poster"), "promotional poster or banner", "promotional posters or banners", "poster", "Social Media Creative Design");
    add(qty("q-video"), "video advertisement", "video advertisements", "video", "Video Advertisements and Reels");
    add(qty("q-reel"), "reel or motion graphic", "reels or motion graphics", "reel", "Video Advertisements and Reels");
    const b = BRAND[document.getElementById("q-brand").value];
    if (b) out.push({ text: b.label.replace("Branding: ", "Branding, "), service: "Brand Identity and Logo Design", unit: P[b.key], count: 1 });
    const months = parseInt(monthsEl.value, 10) || 1;
    if (document.getElementById("a-meta").checked) out.push({ text: `Meta Ads management for ${plural(months, "month", "months")}`, service: "Meta Ads Campaign Management", unit: P.metaMonthly, count: months });
    if (document.getElementById("a-google").checked) out.push({ text: `Google Ads management for ${plural(months, "month", "months")}`, service: "Google Ads Campaign Management", unit: P.googleMonthly, count: months });
    return out;
  };

  const range = (unit) => (Array.isArray(unit) ? [Number(unit[0]), Number(unit[1])] : [Number(unit), Number(unit)]);
  const priced = (l) => CFG.enabled && l.unit !== null && l.unit !== undefined && !(Array.isArray(l.unit) && l.unit.some((v) => !Number.isFinite(Number(v)))) && Number.isFinite(range(l.unit)[0]);
  const money = (n) => `${CFG.currency || ""}${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(n)}`;
  const fmtRange = (lo, hi) => (lo === hi ? money(lo) : `${money(lo)} to ${money(hi)}`);

  /* Exposed for testing: returns { lo, hi, pricedCount, unpricedCount } */
  const estimate = (lines) => {
    let lo = 0, hi = 0, pricedCount = 0, unpricedCount = 0;
    lines.forEach((l) => {
      if (priced(l)) { const [a, b] = range(l.unit); lo += a * l.count; hi += b * l.count; pricedCount++; }
      else unpricedCount++;
    });
    return { lo, hi, pricedCount, unpricedCount };
  };

  const render = () => {
    const lines = collect();
    linesEl.replaceChildren();
    if (!lines.length) {
      const li = document.createElement("li");
      li.className = "empty-line";
      li.textContent = "Nothing selected yet. Use the controls to build your scope.";
      linesEl.append(li);
    }
    lines.forEach((l) => {
      const li = document.createElement("li");
      const t = document.createElement("span");
      t.textContent = l.text;
      const a = document.createElement("span");
      a.className = "amt";
      if (priced(l)) { const [x, y] = range(l.unit); a.textContent = fmtRange(x * l.count, y * l.count); }
      else a.textContent = "Quoted in writing";
      li.append(t, a);
      linesEl.append(li);
    });

    const est = estimate(lines);
    totalEl.replaceChildren();
    if (!lines.length) {
      totalEl.textContent = "";
    } else if (est.pricedCount > 0) {
      const k = document.createElement("span"); k.className = "k"; k.textContent = est.unpricedCount ? "Indicative estimate for priced items" : "Indicative estimate";
      const v = document.createElement("strong"); v.textContent = fmtRange(est.lo, est.hi);
      totalEl.append(k, v);
      if (est.unpricedCount) { const n = document.createElement("span"); n.className = "k"; n.textContent = "Other items are quoted on request."; totalEl.append(n); }
    } else {
      const k = document.createElement("span"); k.className = "k"; k.textContent = "Price";
      const v = document.createElement("strong"); v.textContent = "Custom quotation";
      const n = document.createElement("span"); n.className = "k"; n.textContent = "We do not publish fixed packages. Send this scope and you will get a written quote.";
      totalEl.append(k, v, n);
    }
    discEl.textContent = CFG.disclaimer || "The final quotation depends on your project requirements.";

    const services = [...new Set(lines.map((l) => l.service))];
    SS.set({ scope: lines.map((l) => l.text), services }, "estimator");
    if (lines.length) msgEl.hidden = true;
  };

  form.addEventListener("input", render);
  form.addEventListener("change", render);
  form.addEventListener("submit", (e) => e.preventDefault());
  form.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-for]");
    if (!b) return;
    const input = document.getElementById(b.dataset.for);
    const next = Math.max(0, Math.min(99, (parseInt(input.value, 10) || 0) + parseInt(b.dataset.step, 10)));
    input.value = String(next);
    render();
  });
  /* Keep typed quantities within range once the field loses focus */
  form.addEventListener("focusout", (e) => {
    if (e.target.type === "number") { e.target.value = String(qty(e.target.id)); render(); }
  });

  sendBtn.addEventListener("click", () => {
    if (!collect().length) { msgEl.hidden = false; return; }
    SS.goTo("enquiry");
  });

  /* Restore a scope the visitor planned earlier in this browser tab, if any */
  render();
})();
