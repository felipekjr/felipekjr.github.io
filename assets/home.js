// Home page: PT/EN texts, the app cards (drawn from apps.json) and the AI mode.
(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];

  const EN = {
    "copy": "Copy email: felipekjr@gmail.com", "copied": "Email copied",
    "mode.human": "For humans", "mode.agent": "For AI", "md.file": "agents.en.md", "md.copy": "Copy", "md.copied": "Copied", "md.fail": "Could not load the file. Open it from the link above.",
    "bio.1": "Tech Lead @ <b>Claro S.A.</b> | Building incredible products along the way",
    "apps.title": "My startups",
    "link.site": "Visit the {app} website", "link.appstore": "{app} on the App Store", "link.googleplay": "{app} on Google Play",
    "cv.title": "Experience",
    "x1.when": "2026 – today", "x1.role": "Tech Lead", "x1.d": "Technical leadership in Pix, Open Finance and Credit Cards at Claro.",
    "x2.role": "Software Architect and Tech Lead", "x2.d": "Architecture and technical leadership for a financial platform handling more than <b>11 million</b> Pix transactions a month.",
    "x2.pts": "<li>Technical lead for <b>10</b> senior engineers: architecture standards, design reviews and quality.</li><li>Led <a href=\"iniciativas/pix-automatico.html\">Pix Automático</a> end to end, from architecture to production rollout.</li><li>Designed a <a href=\"iniciativas/multi-tenant.html\">multi-tenant platform</a> that provisions AWS infrastructure as self-service for B2B clients.</li><li>Defined cloud-native architectures for critical services, regulated by Brazil's Central Bank.</li>",
    "x3.role": "Technical Specialist III",
    "x3.pts": "<li>Evolved the digital bank architecture, with secure integration to cards, Pix, top-ups and statements.</li><li>Integrated the credit card wallet into the app.</li>",
    "x4.role": "Technical Specialist",
    "x4.pts": "<li>Designed the <a href=\"iniciativas/multi-package.html\">multi-package architecture</a> of the Claro Pay app.</li><li>Built and launched Conta Turbinada.</li><li>Mentored developers in TDD and Clean Architecture.</li>",
    "x5.role": "Tech Lead", "x5.d": "APIs in .NET and Spring Boot, apps in Flutter, React Native and Xamarin.Forms, and automated store releases.",
    "x6.role": "Full Stack Developer", "x6.d": "Web and mobile applications, end to end.",
    "sk.title": "Skills", "k.micro": "Microservices", "k.dist": "Distributed systems", "k.events": "Event-driven", "k.obs": "Observability", "k.lead": "Leadership", "k.prod": "Product",
    "edu.title": "Education", "e1.t": "B.Sc. in Information Technology", "e2.t": "Technical degree in Computing",
    "art.title": "Articles", "art.note": "(No AI)", "a1.when": "Mar 2022", "a1.t": "Flutter Flavors (Android and iOS) the simple way",
    "place": "Natal, Brazil"
  };
  const PT = {
    "copy": "Copiar e-mail: felipekjr@gmail.com", "copied": "E-mail copiado",
    "mode.human": "Para humanos", "mode.agent": "Para IA", "md.file": "agents.md", "md.copy": "Copiar", "md.copied": "Copiado", "md.fail": "Não deu para carregar o arquivo. Abra pelo link acima.",
    "link.site": "Site: {app}", "link.appstore": "{app} na App Store", "link.googleplay": "{app} no Google Play"
  };
  $$("[data-i18n]").forEach((n) => { PT[n.dataset.i18n] ??= n.innerHTML; });
  let lang = "pt";
  const T = (k, v = {}) => ((lang === "en" ? EN : PT)[k] ?? PT[k]).replace(/\{(\w+)\}/g, (_, x) => v[x]);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

  let data = JSON.parse($("#apps-data").textContent);

  /* ================= App cards ================= */
  const renderApps = () => {
    $("#apps").innerHTML = data.apps.map((a) => {
      const site = a.links.find((l) => l.type === "site") || a.links[0];
      const links = a.links.map((l) => { const label = esc(T("link." + l.type, { app: a.name })); return `<a href="${esc(l.url)}" target="_blank" rel="noopener" aria-label="${label}" title="${label}"><img src="${esc(l.icon)}" alt="" width="24" height="24"></a>`; }).join("");
      const name = `<img src="${esc(a.icon)}" alt="" width="128" height="128">${esc(a.name)}`;
      return `<li class="card app"><h3>${site ? `<a href="${esc(site.url)}" target="_blank" rel="noopener">${name}</a>` : `<span class="name">${name}</span>`}${a.year ? `<span class="when">${esc(a.year)}</span>` : ""}</h3><p>${esc(a.tagline[lang])}</p>${links && `<div class="app-links">${links}</div>`}</li>`;
    }).join("");
  };

  /* ================= AI mode: the site as one Markdown file, agents.md or agents.en.md ================= */
  const root = document.documentElement, files = {};
  const showAgent = async () => {
    const on = root.dataset.view === "agent", file = T("md.file");
    $$(".mode button").forEach((b) => b.setAttribute("aria-pressed", String((b.dataset.mode === "agent") === on)));
    $("#md-copy").textContent = T("md.copy");
    $("#md-file").textContent = file;
    $("#md-file").href = file;
    if (!on) return;
    try { files[file] ??= await fetch(file).then((r) => (r.ok ? r.text() : Promise.reject(r.status))); } catch (e) {}
    if (file !== T("md.file")) return;   // the language changed while it loaded
    $("#md-copy").hidden = !files[file];
    $("#md").innerHTML = esc(files[file] ?? T("md.fail")).replace(/https:[^\s]+/g, '<a href="$&" target="_blank" rel="noopener">$&</a>');
  };
  $$(".mode button").forEach((b) => b.addEventListener("click", () => {
    root.dataset.view = b.dataset.mode;
    showAgent();
    scrollTo(0, 0);
    try { history.replaceState(null, "", b.dataset.mode === "agent" ? "?view=agent" : location.pathname); } catch (e) {}   // not allowed from disk
  }));
  $("#md-copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(files[T("md.file")]); } catch (x) { getSelection().selectAllChildren($("#md")); return; }   // no clipboard here: select it instead
    b.textContent = T("md.copied");
    setTimeout(() => { b.textContent = T("md.copy"); }, 2000);
  });

  /* ================= Language ================= */
  const setLang = (l) => {
    lang = l;
    $$("[data-i18n]").forEach((n) => { n.innerHTML = T(n.dataset.i18n); });
    $$("[data-tip]").forEach((n) => { n.setAttribute("aria-label", T(n.dataset.tip)); if (!n.dataset.mode) n.title = T(n.dataset.tip); });   // the mode buttons draw their own tooltip
    document.documentElement.lang = l === "en" ? "en" : "pt-BR";
    $$(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
    renderApps();
    showAgent();
  };
  $$(".lang button").forEach((b) => b.addEventListener("click", () => {
    setLang(b.dataset.lang);
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }));
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  setLang(saved === "en" || saved === "pt" ? saved : (navigator.language || "pt").toLowerCase().startsWith("pt") ? "pt" : "en");
  $("#year").textContent = new Date().getFullYear();

  fetch("apps.json").then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((d) => { if (JSON.stringify(d) !== JSON.stringify(data)) { data = d; renderApps(); } })
    .catch(() => {}); // keeps the copy inside the page

  /* ================= Copy e-mail ================= */
  const pop = $("#pop");
  let hide;
  $("#copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("felipekjr@gmail.com"); }
    catch (e) { location.href = "mailto:felipekjr@gmail.com"; return; }   // no clipboard here: write the e-mail instead
    pop.textContent = T("copied");
    pop.classList.add("on");
    clearTimeout(hide);
    hide = setTimeout(() => pop.classList.remove("on"), 2000);
  });
})();
