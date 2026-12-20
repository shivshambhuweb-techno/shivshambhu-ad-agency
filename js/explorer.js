/* Studio step 3: Campaign Concept Explorer.
   Builds starting ideas from predefined content in js/studio-data.js. It makes no predictions. */
(() => {
  "use strict";
  const D = window.SS_DATA;
  const SS = window.SS;
  const out = document.getElementById("ex-out");
  if (!out || !D || !SS) return;

  const catEl = document.getElementById("ex-cat");
  const audEl = document.getElementById("ex-aud");
  const objEl = document.getElementById("ex-obj");

  SS.fillCategorySelect(catEl);
  D.audiences.forEach((a) => audEl.append(new Option(a.label, a.id)));
  D.objectives.forEach((o) => objEl.append(new Option(o.label, o.id)));

  const h = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const row = (term, desc) => {
    const wrap = h("div", "kv");
    wrap.append(h("dt", "", term), h("dd", "", desc));
    return wrap;
  };

  const render = () => {
    const s = SS.all();
    const cat = SS.category(s.category) || D.categories[0];
    const aud = D.audiences.find((a) => a.id === s.audience) || D.audiences[0];
    const obj = D.objectives.find((o) => o.id === s.objective) || D.objectives[0];
    const angles = D.angles[cat.id];

    const frag = document.createDocumentFragment();
    frag.append(h("h3", "ex-sum", `Ideas for ${cat.label.toLowerCase()}, speaking to ${aud.label.toLowerCase()}, to ${obj.label.toLowerCase()}`));

    const cards = h("ul", "ideas");
    angles.forEach((a, i) => {
      const li = h("li", "idea");
      li.append(h("p", "idea-no", `Idea ${i + 1}`), h("h4", "", a.title), h("p", "", a.text));
      const dl = h("dl", "kvs");
      dl.append(
        row("Format", obj.formats[i]),
        row("Tone", aud.tone),
        row("Call to action", obj.cta)
      );
      li.append(dl);
      const b = h("button", "btn btn-line", "Use this idea in my enquiry");
      b.type = "button";
      b.addEventListener("click", () => {
        SS.set({ idea: `${a.title} (${cat.label}, ${aud.label}, ${obj.label})`, exploreTouched: true }, "explorer");
        SS.goTo("enquiry");
      });
      li.append(b);
      cards.append(li);
    });
    frag.append(cards);

    const info = h("div", "ex-info");
    const left = h("div", "ex-box");
    left.append(h("h4", "", `Reaching ${aud.label.toLowerCase()}`));
    const dl2 = h("dl", "kvs");
    dl2.append(row("Where to show up", obj.channels), row("Platforms they use", aud.platforms), row("How to say it", aud.note), row("Language", aud.language));
    left.append(dl2);
    const right = h("div", "ex-box");
    right.append(h("h4", "", "What we would track together"));
    const ul = h("ul", "tick");
    obj.measure.forEach((m) => ul.append(h("li", "", m)));
    right.append(ul);
    if (cat.id === "health") right.append(h("p", "small-note", "Medical and health advertising is regulated. We plan content with your doctors and keep claims modest."));
    info.append(left, right);
    frag.append(info);

    frag.append(h("h4", "ex-demos-title", "Demo creatives for this kind of business"));
    const demos = h("ul", "demos");
    cat.gallery.forEach((id, i) => {
      const c = window.SSPreview && window.SSPreview.get(id);
      if (!c) return;
      const li = h("li", "demo");
      const b = h("button", "demo-btn");
      b.type = "button";
      b.setAttribute("aria-label", `Open full-screen preview: ${c.title}, ${c.brand}`);
      const img = document.createElement("img");
      img.src = c.thumb; img.alt = c.alt; img.loading = "lazy"; img.decoding = "async";
      img.width = 560; img.height = Math.round((560 * c.h) / c.w);
      b.append(img);
      if (c.type === "video") b.append(h("span", "play"));
      b.addEventListener("click", () => window.SSPreview.open(cat.gallery, i, b));
      const cap = h("p", "demo-cap");
      cap.append(h("strong", "", c.title), document.createTextNode(` ${c.brand} `), h("span", "chip", c.fictional ? "Demo concept" : "Our own intro"));
      li.append(b, cap);
      demos.append(li);
    });
    frag.append(demos);

    frag.append(h("p", "small-note", "These are starting ideas from our planning library, not predictions. Results depend on your offer, market, budget and follow-up, and we do not promise any."));
    out.replaceChildren(frag);
  };

  const sync = () => {
    const s = SS.all();
    catEl.value = s.category; audEl.value = s.audience; objEl.value = s.objective;
  };

  document.getElementById("ex-form").addEventListener("submit", (e) => e.preventDefault());
  catEl.addEventListener("change", () => SS.set({ category: catEl.value, exploreTouched: true }, "explorer"));
  audEl.addEventListener("change", () => SS.set({ audience: audEl.value, exploreTouched: true }, "explorer"));
  objEl.addEventListener("change", () => SS.set({ objective: objEl.value, exploreTouched: true }, "explorer"));

  let last = "";
  SS.on((patch, source) => {
    sync();
    const key = [SS.get("category"), SS.get("audience"), SS.get("objective")].join("|");
    if (key !== last) { last = key; render(); }
  });
  sync();
  last = [SS.get("category"), SS.get("audience"), SS.get("objective")].join("|");
  render();
})();
