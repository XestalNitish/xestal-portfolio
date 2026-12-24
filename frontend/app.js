/* ==========================================================================
   X-ESTAL AI — Multi-Page Editorial Portfolio Controller (v3.0)
   Routes:
     /                              → Home (Split Hero + 4 Bento Portals)
     /research                      → OS-CMS Research Lab (Interactive Nodes + Charts)
     /systems                       → Flagship Systems Directory
     /systems/global-alpha          → Case Study 01
     /systems/ultimate-coding-agent → Case Study 02
     /systems/enterprise-rag        → Case Study 03
     /vault                         → Filterable & Searchable Vault + Slide-Over Drawer
     /decisions                     → ADR Playbook + Fast-Track Contact
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.__XESTAL_DATA__ || {};
  const LLMS_TXT = window.__XESTAL_LLMS_TXT__ || "";
  const INITIAL = window.__XESTAL_INITIAL__ || {};
  const RESUME_B64 = window.__XESTAL_RESUME_B64__ || "";
  const LOGO_URI = window.__XESTAL_LOGO_URI__ || "";

  // ---------------- Utilities ----------------
  function esc(val) {
    return String(val ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmt(val) {
    return esc(val).replace(/`([^`]+)`/g, '<code class="ic">$1</code>');
  }

  function safeUrl(url) {
    if (!url) return "#";
    const s = String(url).trim();
    return /^(https?:\/\/|mailto:|\/|#)/i.test(s) ? esc(s) : "#";
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2500);
  }

  function copyText(text, label) {
    const ok = () => showToast(`Copied ${label || "to clipboard"}`);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(ok).catch(() => fallbackCopy(text, ok));
    } else {
      fallbackCopy(text, ok);
    }
  }

  function fallbackCopy(text, onOk) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      if (document.execCommand("copy")) onOk();
      else showToast(`Copy: ${text}`);
      document.body.removeChild(ta);
    } catch (_) {
      showToast(`Copy: ${text}`);
    }
  }

  function downloadResume() {
    const fileName = DATA.identity?.resume?.file_name || "Nitish_Kumar_CV.pdf";
    if (!RESUME_B64) {
      const url = DATA.identity?.resume?.static_url;
      if (url) window.open(url, "_blank", "noopener,noreferrer");
      else showToast("Email nkumar22573@gmail.com for resume PDF");
      return;
    }
    try {
      const bin = atob(RESUME_B64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(`Downloading ${fileName} (2-page PDF)`);
    } catch (_) {
      const a = document.createElement("a");
      a.href = `data:application/pdf;base64,${RESUME_B64}`;
      a.download = fileName;
      a.click();
    }
  }

  // Animated number counter
  function animateCounters(root) {
    const els = (root || document).querySelectorAll("[data-count-to]");
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    els.forEach((el) => {
      const target = Number(el.getAttribute("data-count-to"));
      const decimals = Number(el.getAttribute("data-decimals") || 0);
      const prefix = el.getAttribute("data-prefix") || "";
      const suffix = el.getAttribute("data-suffix") || "";
      if (reduce || !Number.isFinite(target)) {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
        return;
      }
      const start = performance.now();
      const dur = 520;
      function tick(now) {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${prefix}${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  // ---------------- State ----------------
  let currentTheme = "light";
  try {
    const savedTheme = localStorage.getItem("xestal_theme");
    if (savedTheme === "slate" || savedTheme === "light") currentTheme = savedTheme;
  } catch (_) {}

  let currentLens = INITIAL.lens === "engineer" ? "engineer" : "recruiter";
  if (!INITIAL.lens) {
    try {
      const savedLens = localStorage.getItem("xestal_lens");
      if (savedLens === "engineer" || savedLens === "recruiter") currentLens = savedLens;
    } catch (_) {}
  }

  let currentRoute = normalizeRoute(INITIAL.route || parseHashRoute());
  let heroTabIdx = 0;
  let researchNodeId = "frozen-base";
  let researchChartKey = "phase1";
  const selectedPipelineNode = {};
  let vaultCat = INITIAL.cat || "All";
  let vaultQuery = "";
  let openAdrId = "adr-01";
  let cmdIndex = 0;
  let filteredCmds = [];

  function normalizeRoute(r) {
    const clean = String(r || "/").replace(/^#/, "").split("?")[0].trim() || "/";
    const valid = [
      "/",
      "/research",
      "/systems",
      "/systems/global-alpha",
      "/systems/ultimate-coding-agent",
      "/systems/enterprise-rag",
      "/vault",
      "/decisions",
    ];
    if (valid.includes(clean)) return clean;
    if (clean === "/home") return "/";
    if (clean === "/contact") return "/decisions";
    return "/";
  }

  function parseHashRoute() {
    const h = window.location.hash || "";
    return h.startsWith("#/") ? h.slice(1) : "/";
  }

  function navigate(route, pushHash = true) {
    currentRoute = normalizeRoute(route);
    if (pushHash) {
      const targetHash = `#${currentRoute}`;
      if (window.location.hash !== targetHash) {
        try { window.location.hash = targetHash; } catch (_) {}
      }
    }
    closeMobileDrawer();
    closeDrawer();
    updateNavActive();
    renderCurrentPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function applyTheme(theme, notify) {
    currentTheme = theme === "slate" ? "slate" : "light";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try { localStorage.setItem("xestal_theme", currentTheme); } catch (_) {}
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = currentTheme === "slate" ? "☀" : "☾";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", currentTheme === "slate" ? "#0F172A" : "#F7F6F2");
    if (notify) showToast(`Theme → ${currentTheme === "slate" ? "Slate-Navy Editorial" : "Warm Alabaster Light"}`);
  }

  function applyLens(lens, notify) {
    currentLens = lens === "engineer" ? "engineer" : "recruiter";
    document.documentElement.setAttribute("data-lens", currentLens);
    try { localStorage.setItem("xestal_lens", currentLens); } catch (_) {}
    if (currentRoute.startsWith("/systems/")) renderCurrentPage();
    if (notify) showToast(`Lens → ${currentLens === "engineer" ? "Engineer (Architecture & Docker)" : "Recruiter (Executive Impact)"}`);
  }

  function updateNavActive() {
    document.querySelectorAll("[data-route].nav-link, [data-route].mobile-link").forEach((el) => {
      const r = el.getAttribute("data-route");
      const active = r === currentRoute || (r === "/systems" && currentRoute.startsWith("/systems/"));
      el.classList.toggle("active", active);
    });
  }

  // ---------------- Page 1: Home ----------------
  function renderHome() {
    const id = DATA.identity || {};
    const links = id.links || {};
    const showcases = DATA.hero_showcase || [];
    const activeShow = showcases[heroTabIdx] || showcases[0];
    const portals = DATA.bento_portals || [];

    const toneClass = (t) => t === "emerald" ? "badge-emerald" : t === "coral" ? "badge-coral" : t === "slate" ? "badge-slate" : "badge-cobalt";

    const view = `
      <section class="hero-wrap">
        <div class="container hero-grid">
          <div>
            <div class="availability-pill">
              <span class="pulse-dot"></span>
              <span>${esc(id.availability)}</span>
            </div>

            <h1 class="hero-display">
              Nitish Kumar<span class="coral-dot">.</span><br/>
              Building Verifiable <span class="accent-cobalt">Agentic AI</span> &amp; Continual Learning Systems
            </h1>

            <p class="hero-value">${esc(id.value_prop)}</p>

            <div class="hero-ctas">
              <a href="#/systems" data-route="/systems" class="btn btn-cobalt">Explore Systems →</a>
              <a href="#/research" data-route="/research" class="btn btn-secondary">Read Research</a>
              <button type="button" class="btn btn-dark" data-action="download-resume">Download Resume ↓</button>
            </div>

            <div class="icon-links">
              <a href="${safeUrl(links.github)}" target="_blank" rel="noopener noreferrer" class="icon-pill">GitHub ↗</a>
              <a href="${safeUrl(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="icon-pill">LinkedIn ↗</a>
              <a href="${safeUrl(links.streamlit)}" target="_blank" rel="noopener noreferrer" class="icon-pill">Streamlit Hub ↗</a>
              <a href="${safeUrl(links.docker)}" target="_blank" rel="noopener noreferrer" class="icon-pill">Docker Hub ↗</a>
              <a href="${safeUrl(links.instagram)}" target="_blank" rel="noopener noreferrer" class="icon-pill">Instagram ↗</a>
            </div>
          </div>

          <!-- Interactive Visual Showcase Card (Embossed X-ESTAL Logo + Live Mini-Preview) -->
          <div class="showcase-card">
            <div class="showcase-logo-stage" id="logoTiltStage">
              <div class="logo-embossed-badge" id="logoBadge">
                <img src="${LOGO_URI}" alt="X-ESTAL AI Brand Emblem" width="96" height="96" />
              </div>
              <div>
                <h2 class="logo-meta-title">X-ESTAL AI Lab</h2>
                <p class="logo-meta-sub">xestalnitish · Research &amp; Systems v3.0</p>
                <div class="accent-triad">
                  <span class="triad-dot" style="background:var(--cobalt)"></span>Systems
                  <span class="triad-dot" style="background:var(--emerald);margin-left:4px"></span>Verified
                  <span class="triad-dot" style="background:var(--coral);margin-left:4px"></span>Edge
                </div>
              </div>
            </div>

            <div class="preview-tabs" role="tablist" aria-label="System preview selector">
              ${showcases.map((s, idx) => `
                <button type="button" role="tab" aria-selected="${idx === heroTabIdx}" class="preview-tab ${idx === heroTabIdx ? "active" : ""}" data-hero-tab="${idx}">
                  ${esc(s.tab_label)}
                </button>`).join("")}
            </div>

            <div class="preview-panel" id="heroPreviewPanel">
              <span class="badge ${toneClass(activeShow.badge_tone)}">
                <span class="pulse-dot" style="background:currentColor;animation:none"></span>
                ${esc(activeShow.badge)}
              </span>
              <h3 class="preview-title">${esc(activeShow.title)}</h3>
              <p class="preview-sub">${esc(activeShow.subtitle)}</p>

              <div class="preview-metrics">
                ${activeShow.metrics.map((m) => `
                  <div class="pm-box">
                    <div class="pm-val" data-count-to="${m.num}" data-decimals="${m.decimals || 0}" data-prefix="${esc(m.prefix || "")}" data-suffix="${esc(m.suffix || "")}">${esc(m.prefix || "")}${m.num.toFixed(m.decimals || 0)}${esc(m.suffix || "")}</div>
                    <div class="pm-lbl">${esc(m.label)}</div>
                  </div>`).join("")}
              </div>

              <div class="mini-flow" aria-label="Architecture flow preview">
                ${activeShow.stages.map((st, i) => `
                  <span class="mf-node">${esc(st)}</span>${i < activeShow.stages.length - 1 ? '<span class="mf-arr">→</span>' : ""}
                `).join("")}
              </div>

              <a href="#${esc(activeShow.route)}" data-route="${esc(activeShow.route)}" class="btn btn-secondary preview-cta">
                <span>${esc(activeShow.cta)}</span>
                <span class="mono" style="font-size:0.7rem;color:var(--ink-soft)">${esc(activeShow.route)}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section class="bento-wrap">
        <div class="container">
          <div class="bento-head">
            <div>
              <div class="eyebrow">Explore the Portfolio</div>
              <h2 class="block-title" style="font-size:1.65rem;margin:0;">Four dedicated pages — zero clutter.</h2>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="heroCmdHint">Press <kbd>Ctrl+K</kbd> to jump anywhere</button>
          </div>

          <div class="bento-grid">
            ${portals.map((b) => `
              <button type="button" class="card card-lift bento-card ${b.span === "wide" ? "wide" : ""}" data-route="${esc(b.route)}">
                <div>
                  <div class="bento-top">
                    <span class="bento-eyebrow">${esc(b.eyebrow)}</span>
                    <span class="badge ${toneClass(b.tone)}">${esc(b.badge)}</span>
                  </div>
                  <h3 class="bento-title">${esc(b.title)}</h3>
                  <p class="bento-desc">${esc(b.desc)}</p>
                  <div class="mini-flow" style="margin-top:14px;margin-bottom:0;">
                    ${b.mini_nodes.map((n, i) => `<span class="mf-node">${esc(n)}</span>${i < b.mini_nodes.length - 1 ? '<span class="mf-arr">→</span>' : ""}`).join("")}
                  </div>
                </div>
                <div class="bento-bottom">
                  <div>
                    <div class="bento-stat ${esc(b.tone)}">${esc(b.stat)}</div>
                    <div class="bento-stat-lbl">${esc(b.stat_label)}</div>
                  </div>
                  <span class="bento-link">${esc(b.cta)}</span>
                </div>
              </button>`).join("")}
          </div>
        </div>
      </section>`;

    const root = document.getElementById("pageView");
    root.innerHTML = view;
    animateCounters(root);
    bindHeroLogoTilt();
    document.getElementById("heroCmdHint")?.addEventListener("click", openCmdPalette);
  }

  function bindHeroLogoTilt() {
    const stage = document.getElementById("logoTiltStage");
    const badge = document.getElementById("logoBadge");
    if (!stage || !badge) return;
    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      badge.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg) scale(1.04)`;
    });
    stage.addEventListener("mouseleave", () => {
      badge.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
    });
  }

  // ---------------- Page 2: /research ----------------
  function renderResearch() {
    const r = DATA.research;
    const activeNode = r.arch_nodes.find((n) => n.id === researchNodeId) || r.arch_nodes[0];
    const chart = r.charts[researchChartKey] || r.charts.phase1;

    const view = `
      <section class="page-section">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/" data-route="/">Home</a><span>/</span><span>Research Lab</span>
          </div>

          <div class="case-header">
            <div>
              <div class="card-badges" style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
                <span class="badge badge-emerald"><span class="pulse-dot"></span>${esc(r.badge)}</span>
                <span class="badge badge-cobalt">${esc(r.status)}</span>
              </div>
              <h1 class="page-title">${esc(r.title)}</h1>
              <p class="page-lead">${esc(r.subtitle)}</p>
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a href="${safeUrl(r.repo_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-cobalt">View GitHub Repo ↗</a>
            </div>
          </div>

          <div class="kpi-strip">
            ${r.kpis.map((k) => `
              <div class="card kpi-card">
                <div class="kpi-val ${esc(k.tone)}">${esc(k.val)}</div>
                <div class="kpi-label">${esc(k.label)}</div>
                <div class="kpi-sub">${esc(k.sub)}</div>
              </div>`).join("")}
          </div>

          <!-- Interactive Clickable Architecture Flow -->
          <div class="section-block">
            <h2 class="block-title">Interactive Architecture Flow</h2>
            <p class="block-sub">Click any stage below to inspect how it works and why it prevents catastrophic forgetting.</p>

            <div class="graph-inspector-grid">
              <div class="card node-flow-card">
                <div class="node-stack">
                  ${r.arch_nodes.map((n, idx) => `
                    <button type="button" class="flow-node ${n.id === activeNode.id ? "active" : ""}" data-res-node="${esc(n.id)}" aria-pressed="${n.id === activeNode.id}">
                      <div class="fn-left">
                        <span class="fn-step">${esc(n.step)}</span>
                        <div>
                          <div class="fn-title">${esc(n.label)}</div>
                          <div class="fn-sub">${esc(n.sublabel)}</div>
                        </div>
                      </div>
                      <span class="fn-arrow-pill">${n.id === activeNode.id ? "INSPECTING" : "INSPECT →"}</span>
                    </button>
                    ${idx < r.arch_nodes.length - 1 ? '<div class="flow-connector" aria-hidden="true">↓</div>' : ""}
                  `).join("")}
                </div>
              </div>

              <div class="card inspector-card" id="researchInspector">
                <div class="inspector-kicker">Node ${esc(activeNode.step)} · Inspector</div>
                <h3 class="inspector-title">${esc(activeNode.label)}</h3>
                <div class="inspector-label">How It Works</div>
                <p class="inspector-text">${fmt(activeNode.how)}</p>
                <div class="inspector-label">Why It Prevents Catastrophic Forgetting</div>
                <p class="inspector-text">${fmt(activeNode.why)}</p>
                <div class="inspector-spec">${esc(activeNode.spec)}</div>
                <div class="inspector-label" style="margin-top:12px;">Source Modules</div>
                <p class="inspector-text mono" style="font-size:0.75rem;">${esc(activeNode.module)}</p>
              </div>
            </div>
          </div>

          <!-- Interactive Animated Benchmark Charts -->
          <div class="section-block">
            <h2 class="block-title">Interactive Benchmark Results</h2>
            <p class="block-sub">Switch phases to compare OS-CMS directly against Zero-Shot Base, EWC, Flat Prompt Stuffing, and Naive SeqLoRA.</p>

            <div class="card chart-card">
              <div class="chart-tabs" role="tablist" aria-label="Benchmark phase selector">
                <button type="button" role="tab" aria-selected="${researchChartKey === "phase1"}" class="chart-tab ${researchChartKey === "phase1" ? "active" : ""}" data-chart-tab="phase1">Phase 1 · 99.33% Acc</button>
                <button type="button" role="tab" aria-selected="${researchChartKey === "phase2"}" class="chart-tab ${researchChartKey === "phase2" ? "active" : ""}" data-chart-tab="phase2">Phase 2 · Gen &amp; 15-Task</button>
                <button type="button" role="tab" aria-selected="${researchChartKey === "phase35"}" class="chart-tab ${researchChartKey === "phase35" ? "active" : ""}" data-chart-tab="phase35">Phase 3.5 · 100% Zero-Token</button>
              </div>

              <h3 class="block-title" style="font-size:1.1rem;margin:0 0 4px;">${esc(chart.title)}</h3>
              <p class="block-sub" style="margin-bottom:14px;">${esc(chart.subtitle)}</p>

              <div class="chart-bars" id="chartBars">
                ${chart.bars.map((b) => `
                  <div class="bar-row">
                    <div class="bar-meta">
                      <span class="bar-label">${esc(b.label)}</span>
                      <span class="bar-stats">
                        <strong style="color:${b.highlight ? "var(--emerald)" : "var(--ink-2)"}">${b.accuracy.toFixed(2)}% acc</strong>
                        <span class="badge ${b.forgetting > 0 ? "badge-coral" : "badge-emerald"}">${b.forgetting.toFixed(2)}% forget</span>
                      </span>
                    </div>
                    <div class="bar-track" title="${esc(b.label)}: ${b.accuracy.toFixed(2)}% accuracy, ${b.forgetting.toFixed(2)}% forgetting">
                      <div class="bar-fill ${b.highlight ? "win" : ""}" data-bar-width="${b.accuracy}"></div>
                    </div>
                    <div class="bar-note">${esc(b.note)}</div>
                  </div>`).join("")}
              </div>
            </div>
          </div>

          <!-- Reproducibility & Honest Hardware Notes -->
          <div class="section-block">
            <div class="card" style="padding:24px;">
              <h2 class="block-title">Reproducibility &amp; Honest Constraints</h2>
              <p class="block-sub" style="margin-bottom:10px;">${esc(r.hardware_summary)}</p>
              <div class="code-box">
                <div class="code-head">
                  <span>PowerShell / CLI Reproduction</span>
                  <button type="button" class="copy-dark-btn" data-copy="${esc(r.repro_commands)}" data-copy-lbl="OS-CMS commands">Copy</button>
                </div>
                <pre class="code-pre">${esc(r.repro_commands)}</pre>
              </div>
              <ul class="clean-list" style="margin-top:14px;">
                ${r.limitations.map((l) => `<li>${fmt(l)}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </section>`;

    const root = document.getElementById("pageView");
    root.innerHTML = view;
    requestAnimationFrame(() => {
      root.querySelectorAll("[data-bar-width]").forEach((el) => {
        el.style.width = `${el.getAttribute("data-bar-width")}%`;
      });
    });
  }

  // ---------------- Page 3A: /systems Directory ----------------
  function renderSystemsDir() {
    const flagships = DATA.flagships || [];
    const toneClass = (t) => t === "emerald" ? "badge-emerald" : t === "coral" ? "badge-coral" : "badge-cobalt";

    const view = `
      <section class="page-section">
        <div class="container">
          <div class="breadcrumb"><a href="#/" data-route="/">Home</a><span>/</span><span>Systems</span></div>
          <div class="eyebrow">Flagship Production Systems</div>
          <h1 class="page-title">Three Deployed Case Studies</h1>
          <p class="page-lead">Open any flagship system to inspect its dedicated case study page with a Recruiter / Engineer lens toggle, interactive pipeline diagram, Docker deployment commands, and real failure modes.</p>

          <div class="systems-grid">
            ${flagships.map((f) => `
              <article class="card card-lift system-dir-card">
                <div>
                  <div class="thumb-diagram" aria-hidden="true">
                    ${f.pipeline.slice(0, 4).map((p, idx) => `
                      <span class="td-node ${p.type === "llm" ? "llm" : "det"}">${esc(p.label)}</span>
                      ${idx < 3 ? '<span class="td-arr">→</span>' : ""}
                    `).join("")}
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    <span class="badge ${toneClass(f.tone)}">${esc(f.badge)}</span>
                    <span class="badge badge-slate">SYS-${esc(f.rank)}</span>
                  </div>
                  <h2 class="sys-card-title">${esc(f.name)}</h2>
                  <p class="sys-card-desc">${esc(f.executive_impact)}</p>
                  <div class="outcomes-mini">
                    ${f.outcomes.map((o) => `
                      <div class="om-box">
                        <div class="om-v">${esc(o.v)}</div>
                        <div class="om-l">${esc(o.l)}</div>
                      </div>`).join("")}
                  </div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;padding-top:14px;border-top:1px solid var(--border);">
                  <a href="#/systems/${esc(f.slug)}" data-route="/systems/${esc(f.slug)}" class="btn btn-cobalt btn-sm" style="flex:1;">Open Case Study →</a>
                  ${f.live_demo_url ? `<a href="${safeUrl(f.live_demo_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Live ↗</a>` : ""}
                </div>
              </article>`).join("")}
          </div>
        </div>
      </section>`;
    document.getElementById("pageView").innerHTML = view;
  }

  // ---------------- Page 3B: /systems/[slug] Case Study ----------------
  function renderCaseStudy(slug) {
    const flagships = DATA.flagships || [];
    const f = flagships.find((x) => x.slug === slug) || flagships[0];
    const activeNodeId = selectedPipelineNode[f.slug] || f.pipeline[0].id;
    const activeStage = f.pipeline.find((p) => p.id === activeNodeId) || f.pipeline[0];
    const toneClass = (t) => t === "emerald" ? "badge-emerald" : t === "coral" ? "badge-coral" : "badge-cobalt";

    const view = `
      <section class="page-section">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/" data-route="/">Home</a><span>/</span>
            <a href="#/systems" data-route="/systems">Systems</a><span>/</span>
            <span>${esc(f.name)}</span>
          </div>

          <div class="case-header">
            <div style="max-width:720px;">
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
                <span class="badge ${toneClass(f.tone)}">${esc(f.badge)}</span>
                <span class="badge badge-emerald"><span class="pulse-dot"></span>${esc(f.status)}</span>
              </div>
              <h1 class="page-title">${esc(f.name)}</h1>
              <p class="page-lead">${esc(f.tagline)}</p>
            </div>

            <!-- Recruiter / Engineer Lens Toggle -->
            <div class="lens-toggle" role="group" aria-label="Case study lens toggle">
              <button type="button" class="lens-btn ${currentLens === "recruiter" ? "active" : ""}" data-set-lens="recruiter" aria-pressed="${currentLens === "recruiter"}">Recruiter Lens</button>
              <button type="button" class="lens-btn ${currentLens === "engineer" ? "active" : ""}" data-set-lens="engineer" aria-pressed="${currentLens === "engineer"}">Engineer Lens</button>
            </div>
          </div>

          <!-- Prominent Live Demo Action Bar -->
          <div class="action-bar">
            <div class="mono" style="font-size:0.76rem;color:var(--ink-soft);">
              ${f.docker_image ? `Docker: <strong style="color:var(--ink)">${esc(f.docker_image)}</strong>` : "Deployment: Streamlit Community Cloud"}
            </div>
            <div class="action-bar-links">
              ${f.live_demo_url ? `<a href="${safeUrl(f.live_demo_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald btn-sm">Launch Live App ↗</a>` : ""}
              <a href="${safeUrl(f.github_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-cobalt btn-sm">Inspect GitHub ↗</a>
              ${f.docker_url ? `<a href="${safeUrl(f.docker_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">${f.docker_image ? "Docker Hub ↗" : "Streamlit Hub ↗"}</a>` : ""}
            </div>
          </div>

          <div class="kpi-strip">
            ${f.outcomes.map((o) => `
              <div class="card kpi-card">
                <div class="kpi-val emerald">${esc(o.v)}</div>
                <div class="kpi-label">${esc(o.l)}</div>
              </div>`).join("")}
          </div>

          ${currentLens === "recruiter" ? `
            <div class="card" style="padding:28px;">
              <div class="eyebrow">Executive Impact</div>
              <h2 class="block-title">Why This System Matters</h2>
              <p class="page-lead" style="max-width:none;margin-bottom:20px;">${esc(f.executive_impact)}</p>
              <h3 class="block-title" style="font-size:1.05rem;">Verified Capabilities</h3>
              <ul class="clean-list" style="margin-bottom:20px;">
                ${f.highlights.map((h) => `<li>${fmt(h)}</li>`).join("")}
              </ul>
              <div class="tags-row">${f.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
              <div style="margin-top:22px;padding-top:16px;border-top:1px solid var(--border);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                <span style="font-size:0.86rem;color:var(--ink-soft);">Want architecture diagrams, Docker pull commands, and failure modes?</span>
                <button type="button" class="btn btn-cobalt btn-sm" data-set-lens="engineer">Switch to Engineer Lens →</button>
              </div>
            </div>
          ` : `
            <!-- Engineer Lens: Interactive Deterministic vs LLM Pipeline + Docker + Failure Modes -->
            <div class="card" style="padding:26px;margin-bottom:20px;">
              <div class="eyebrow">Interactive Pipeline Diagram</div>
              <h2 class="block-title">Deterministic Code vs. LLM Reasoning Nodes</h2>
              <div class="pipe-legend">
                <span><span class="leg-dot" style="background:var(--cobalt)"></span>Deterministic Code / Guardrail</span>
                <span><span class="leg-dot" style="background:var(--coral)"></span>LLM / Model Reasoning</span>
              </div>

              <div class="pipeline-nodes">
                ${f.pipeline.map((p) => `
                  <button type="button" class="pipe-node ${p.type === "llm" ? "llm" : "det"} ${p.id === activeStage.id ? "active" : ""}" data-pipe-slug="${esc(f.slug)}" data-pipe-id="${esc(p.id)}">
                    <div class="pipe-step">${esc(p.step)} · ${p.type === "llm" ? "MODEL" : "CODE"}</div>
                    <div class="pipe-label">${esc(p.label)}</div>
                    <span class="badge ${p.type === "llm" ? "badge-coral" : "badge-cobalt"}" style="font-size:0.6rem;padding:2px 7px;">${p.type === "llm" ? "Probabilistic" : "Deterministic"}</span>
                  </button>`).join("")}
              </div>

              <div class="card" style="padding:18px;background:var(--surface-subtle);box-shadow:none;">
                <div class="inspector-kicker" style="color:${activeStage.type === "llm" ? "var(--coral)" : "var(--cobalt)"};">Stage ${esc(activeStage.step)} · ${esc(activeStage.label)}</div>
                <p class="inspector-text" style="margin-bottom:8px;">${fmt(activeStage.detail)}</p>
                <p class="inspector-text mono" style="font-size:0.74rem;color:var(--emerald);"><strong>Boundary / Guarantee:</strong> ${fmt(activeStage.boundary)}</p>
              </div>
            </div>

            <div class="card" style="padding:26px;">
              <h2 class="block-title">Deployment &amp; Container Command</h2>
              <div class="code-box">
                <div class="code-head">
                  <span>${f.docker_image ? "Docker Run (runtime .env only)" : "Local Launch Command"}</span>
                  <button type="button" class="copy-dark-btn" data-copy="${esc(f.docker_cmd)}" data-copy-lbl="${esc(f.name)} command">Copy</button>
                </div>
                <pre class="code-pre">${esc(f.docker_cmd)}</pre>
              </div>

              <h3 class="block-title" style="font-size:1.05rem;margin-top:20px;">Failure Modes &amp; Verified Caveats</h3>
              <ul class="clean-list">
                ${f.failure_modes.map((m) => `<li>${fmt(m)}</li>`).join("")}
              </ul>

              <div class="tradeoff-callout">
                <strong>Engineering Tradeoff:</strong> ${fmt(f.tradeoffs)}
              </div>

              <div class="tags-row" style="margin-top:18px;">${f.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
            </div>
          `}

          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:22px;">
            <a href="#/systems" data-route="/systems" class="btn btn-secondary btn-sm">← All Flagship Systems</a>
            <a href="#/vault" data-route="/vault" class="btn btn-secondary btn-sm">Browse Systems Vault →</a>
          </div>
        </div>
      </section>`;
    document.getElementById("pageView").innerHTML = view;
  }

  // ---------------- Page 4: /vault ----------------
  function renderVault() {
    const all = DATA.vault || [];
    const cats = ["All", "Agentic AI", "Quant & Finance", "Deep Learning"];
    if (!cats.includes(vaultCat)) vaultCat = "All";

    const view = `
      <section class="page-section">
        <div class="container">
          <div class="breadcrumb"><a href="#/" data-route="/">Home</a><span>/</span><span>Systems Vault</span></div>
          <div class="eyebrow">Lab Archive</div>
          <h1 class="page-title">Interactive Systems Vault</h1>
          <p class="page-lead">Filter by domain or search instantly. Click any card to open the Quick-Inspect Slide-Over Drawer without losing your place.</p>

          <div class="vault-toolbar">
            <div class="filter-pills" role="tablist" aria-label="Vault category filter">
              ${cats.map((c) => {
                const count = c === "All" ? all.length : all.filter((v) => v.category === c).length;
                return `<button type="button" role="tab" aria-selected="${vaultCat === c}" class="pill ${vaultCat === c ? "active" : ""}" data-vault-cat="${esc(c)}">${esc(c)} (${count})</button>`;
              }).join("")}
            </div>
            <div class="search-box">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              <input type="text" id="vaultSearchInput" value="${esc(vaultQuery)}" placeholder="Search projects, ONNX, HKEX..." aria-label="Search systems vault" />
            </div>
          </div>

          <div class="vault-grid" id="vaultGrid"></div>

          <div class="card archive-panel">
            <div class="archive-head">ADDITIONAL PUBLIC REPOSITORIES (FOUNDATIONS &amp; DETERMINISTIC PIPELINES)</div>
            ${(DATA.archive_repos || []).map((a) => `
              <div class="archive-row">
                <strong class="mono" style="font-size:0.82rem;overflow-wrap:anywhere;">${esc(a.name)}</strong>
                <span class="mono arch-cat" style="font-size:0.7rem;color:var(--ink-soft);">${esc(a.category)}</span>
                <span class="arch-note" style="color:var(--ink-muted);font-size:0.82rem;">${fmt(a.note)}</span>
                <a href="${safeUrl(a.url)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </div>`).join("")}
          </div>
        </div>
      </section>`;

    document.getElementById("pageView").innerHTML = view;
    renderVaultCards();

    const inp = document.getElementById("vaultSearchInput");
    inp?.addEventListener("input", () => {
      vaultQuery = inp.value;
      renderVaultCards();
    });
  }

  function renderVaultCards() {
    const grid = document.getElementById("vaultGrid");
    if (!grid) return;
    const all = DATA.vault || [];
    const q = vaultQuery.trim().toLowerCase();
    const shown = all.filter((v) => {
      const catOk = vaultCat === "All" || v.category === vaultCat;
      const qOk = !q || `${v.name} ${v.category} ${v.description} ${v.metrics} ${(v.stack || []).join(" ")}`.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!shown.length) {
      grid.innerHTML = `<div class="card" style="padding:36px;text-align:center;grid-column:1/-1;color:var(--ink-soft);">No systems match "${esc(vaultQuery)}" in ${esc(vaultCat)}.</div>`;
      return;
    }

    const toneClass = (t) => t === "emerald" ? "badge-emerald" : t === "coral" ? "badge-coral" : "badge-cobalt";
    grid.innerHTML = shown.map((v) => `
      <button type="button" class="card card-lift vault-card" data-open-vault="${esc(v.id)}">
        <div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="badge badge-slate">${esc(v.category)}</span>
            <span class="badge ${toneClass(v.tone)}">${esc(v.badge)}</span>
          </div>
          <h2 class="vault-name">${esc(v.name)}</h2>
          <p class="vault-desc">${esc(v.description)}</p>
          <div class="vault-metric">${esc(v.metrics)}</div>
          <div class="tags-row">${v.stack.slice(0, 4).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
        </div>
        <div class="vault-foot">
          <span>Quick Inspect →</span>
          ${v.demo_url ? '<span style="color:var(--emerald)">● Live</span>' : '<span style="color:var(--ink-soft)">Repo</span>'}
        </div>
      </button>`).join("");
  }

  function openVaultDrawer(id) {
    const v = (DATA.vault || []).find((x) => x.id === id);
    if (!v) return;
    const toneClass = (t) => t === "emerald" ? "badge-emerald" : t === "coral" ? "badge-coral" : "badge-cobalt";
    document.getElementById("drawerHeadMeta").innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
        <span class="badge badge-slate">${esc(v.category)}</span>
        <span class="badge ${toneClass(v.tone)}">${esc(v.badge)}</span>
      </div>
      <h2 style="font-family:var(--font-mono);font-size:1.15rem;margin:0;overflow-wrap:anywhere;">${esc(v.name)}</h2>`;

    document.getElementById("drawerBody").innerHTML = `
      <p style="font-size:0.94rem;color:var(--ink-2);line-height:1.65;margin-top:0;">${esc(v.description)}</p>
      <div class="inspector-spec" style="margin-bottom:16px;">${esc(v.metrics)}</div>
      <div class="inspector-label">Engineering Notes &amp; Caveats</div>
      <p style="font-size:0.88rem;color:var(--ink-muted);line-height:1.6;margin:4px 0 18px;">${fmt(v.engineer_note)}</p>
      <div class="inspector-label">Stack</div>
      <div class="tags-row" style="margin:6px 0 22px;">${v.stack.map((s) => `<span class="tag">${esc(s)}</span>`).join("")}</div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        ${v.demo_url ? `<a href="${safeUrl(v.demo_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-emerald">Launch Live App ↗</a>` : ""}
        <a href="${safeUrl(v.github_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-cobalt">Open GitHub Repository ↗</a>
      </div>`;

    document.getElementById("drawerBackdrop").hidden = false;
  }

  function closeDrawer() {
    const bd = document.getElementById("drawerBackdrop");
    if (bd) bd.hidden = true;
  }

  // ---------------- Page 5: /decisions & Contact ----------------
  function renderDecisions() {
    const id = DATA.identity || {};
    const links = id.links || {};
    const adrs = DATA.decisions || [];

    const view = `
      <section class="page-section">
        <div class="container">
          <div class="breadcrumb"><a href="#/" data-route="/">Home</a><span>/</span><span>Decisions &amp; Contact</span></div>
          <div class="case-header">
            <div>
              <div class="eyebrow">Engineering Playbook</div>
              <h1 class="page-title">Architectural Tradeoffs &amp; Contact</h1>
              <p class="page-lead">Real engineering decisions extracted from building OS-CMS, multi-agent systems, and containerized AI demos.</p>
            </div>
            <a href="https://github.com/XestalNitish/xestal-portfolio/blob/main/DECISIONS.md" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Read DECISIONS.md ↗</a>
          </div>

          <div class="accordion-list">
            ${adrs.map((d) => {
              const open = openAdrId === d.id;
              return `
                <div class="card acc-item" data-open="${open}">
                  <button type="button" class="acc-trigger" aria-expanded="${open}" data-acc-id="${esc(d.id)}">
                    <div>
                      <div style="display:flex;gap:8px;flex-wrap:wrap;">
                        <span class="badge badge-cobalt">${esc(d.code)}</span>
                        <span class="badge badge-slate">${esc(d.tag)}</span>
                      </div>
                      <h2 class="acc-title">${esc(d.title)}</h2>
                      <p class="acc-sum">${fmt(d.summary)}</p>
                    </div>
                    <span class="acc-plus" aria-hidden="true">+</span>
                  </button>
                  <div class="acc-body" ${open ? "" : "hidden"}>
                    ${d.body.map((p) => `<p>${fmt(p)}</p>`).join("")}
                    <div class="acc-ev">Evidence: ${esc(d.evidence)}</div>
                  </div>
                </div>`;
            }).join("")}
          </div>

          <!-- Fast-Track Contact Section -->
          <div class="contact-grid" id="contact">
            <div class="card contact-card">
              <div class="eyebrow">Fast-Track Contact</div>
              <h2 class="block-title" style="font-size:1.65rem;">Let's build reliable AI systems together.</h2>
              <p class="page-lead" style="font-size:0.94rem;margin:8px 0 16px;">${esc(id.bio_full)}</p>
              <p class="mono" style="font-size:0.74rem;color:var(--ink-soft);margin:0 0 20px;">
                ${esc(id.location)} · Secondary: ${esc(id.email_secondary)}
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:10px;">
                <button type="button" class="btn btn-cobalt" data-action="copy-email">Copy Email (${esc(id.email)})</button>
                <button type="button" class="btn btn-dark" data-action="download-resume">Download Resume (PDF) ↓</button>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(id.email)}&su=AI%20Engineering%20Inquiry%20-%20Nitish%20Kumar" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">Compose in Gmail ↗</a>
              </div>
            </div>

            <div class="card contact-card">
              <div class="eyebrow">Verified Channels</div>
              <div class="social-list" style="margin-top:10px;">
                <a href="${safeUrl(links.github)}" target="_blank" rel="noopener noreferrer" class="social-row"><span>GitHub</span><span class="social-handle">@XestalNitish ↗</span></a>
                <a href="${safeUrl(links.linkedin)}" target="_blank" rel="noopener noreferrer" class="social-row"><span>LinkedIn</span><span class="social-handle">/in/nitish-kumar-ai ↗</span></a>
                <a href="${safeUrl(links.streamlit)}" target="_blank" rel="noopener noreferrer" class="social-row"><span>Streamlit Hub</span><span class="social-handle">user/xestalnitish ↗</span></a>
                <a href="${safeUrl(links.docker)}" target="_blank" rel="noopener noreferrer" class="social-row"><span>Docker Hub</span><span class="social-handle">u/xestalnitish ↗</span></a>
                <a href="${safeUrl(links.instagram)}" target="_blank" rel="noopener noreferrer" class="social-row"><span>Instagram</span><span class="social-handle">@x_estal_nitish ↗</span></a>
              </div>
            </div>
          </div>
        </div>
      </section>`;
    document.getElementById("pageView").innerHTML = view;
  }

  function renderCurrentPage() {
    if (currentRoute === "/") renderHome();
    else if (currentRoute === "/research") renderResearch();
    else if (currentRoute === "/systems") renderSystemsDir();
    else if (currentRoute.startsWith("/systems/")) renderCaseStudy(currentRoute.split("/")[2]);
    else if (currentRoute === "/vault") renderVault();
    else if (currentRoute === "/decisions") renderDecisions();
    else renderHome();
  }

  // ---------------- Command Palette ----------------
  function renderCmdResults(q) {
    const list = document.getElementById("cmdResults");
    if (!list) return;
    const norm = String(q || "").trim().toLowerCase();
    const all = DATA.commands || [];
    filteredCmds = norm
      ? all.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(norm))
      : all;
    cmdIndex = Math.min(cmdIndex, Math.max(0, filteredCmds.length - 1));
    if (!filteredCmds.length) {
      list.innerHTML = `<div class="cmd-empty">No matches for "${esc(norm)}".</div>`;
      return;
    }
    let html = "";
    let lastG = "";
    filteredCmds.forEach((c, i) => {
      if (c.group !== lastG) { lastG = c.group; html += `<div class="cmd-group">${esc(lastG)}</div>`; }
      html += `<button type="button" role="option" aria-selected="${i === cmdIndex}" class="cmd-item ${i === cmdIndex ? "selected" : ""}" data-cmd-idx="${i}">
        <span>${esc(c.label)}</span><span class="cmd-hint">${esc(c.hint)}</span>
      </button>`;
    });
    list.innerHTML = html;
  }

  function execCmd(c) {
    if (!c) return;
    closeCmdPalette();
    if (c.route) navigate(c.route);
    else if (c.action === "toggleLens") applyLens(currentLens === "engineer" ? "recruiter" : "engineer", true);
    else if (c.action === "toggleTheme") applyTheme(currentTheme === "slate" ? "light" : "slate", true);
    else if (c.action === "downloadResume") downloadResume();
    else if (c.action === "openLlms") openLlms();
    else if (c.action === "copy") copyText(c.value, c.label);
    else if (c.url) window.open(c.url, "_blank", "noopener,noreferrer");
  }

  function openCmdPalette() {
    document.getElementById("cmdBackdrop").hidden = false;
    cmdIndex = 0;
    const inp = document.getElementById("cmdSearch");
    inp.value = "";
    renderCmdResults("");
    setTimeout(() => inp.focus(), 10);
  }
  function closeCmdPalette() { document.getElementById("cmdBackdrop").hidden = true; }
  function openLlms() { document.getElementById("llmsBackdrop").hidden = false; }
  function closeLlms() { document.getElementById("llmsBackdrop").hidden = true; }
  function closeMobileDrawer() {
    const d = document.getElementById("mobileDrawer");
    const b = document.getElementById("mobileMenuBtn");
    if (d && b) { d.hidden = true; b.setAttribute("aria-expanded", "false"); }
  }

  // ---------------- Event Delegation ----------------
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const routeEl = e.target.closest("[data-route]");
      if (routeEl) {
        e.preventDefault();
        navigate(routeEl.getAttribute("data-route"));
        return;
      }

      const heroTab = e.target.closest("[data-hero-tab]");
      if (heroTab) {
        heroTabIdx = Number(heroTab.getAttribute("data-hero-tab"));
        renderHome();
        return;
      }

      const resNode = e.target.closest("[data-res-node]");
      if (resNode) {
        researchNodeId = resNode.getAttribute("data-res-node");
        renderResearch();
        return;
      }

      const chartTab = e.target.closest("[data-chart-tab]");
      if (chartTab) {
        researchChartKey = chartTab.getAttribute("data-chart-tab");
        renderResearch();
        return;
      }

      const lensBtn = e.target.closest("[data-set-lens]");
      if (lensBtn) {
        applyLens(lensBtn.getAttribute("data-set-lens"), true);
        return;
      }

      const pipeBtn = e.target.closest("[data-pipe-id]");
      if (pipeBtn) {
        selectedPipelineNode[pipeBtn.getAttribute("data-pipe-slug")] = pipeBtn.getAttribute("data-pipe-id");
        renderCurrentPage();
        return;
      }

      const vCat = e.target.closest("[data-vault-cat]");
      if (vCat) {
        vaultCat = vCat.getAttribute("data-vault-cat");
        renderVault();
        return;
      }

      const vOpen = e.target.closest("[data-open-vault]");
      if (vOpen) {
        openVaultDrawer(vOpen.getAttribute("data-open-vault"));
        return;
      }

      const acc = e.target.closest("[data-acc-id]");
      if (acc) {
        const id = acc.getAttribute("data-acc-id");
        openAdrId = openAdrId === id ? null : id;
        renderDecisions();
        return;
      }

      const act = e.target.closest("[data-action]");
      if (act) {
        const name = act.getAttribute("data-action");
        if (name === "download-resume") downloadResume();
        else if (name === "copy-email") copyText(DATA.identity?.email || "nkumar22573@gmail.com", "nkumar22573@gmail.com");
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.getAttribute("data-copy"), copyBtn.getAttribute("data-copy-lbl"));
        return;
      }

      const cmdItem = e.target.closest("[data-cmd-idx]");
      if (cmdItem) {
        execCmd(filteredCmds[Number(cmdItem.getAttribute("data-cmd-idx"))]);
        return;
      }
    });

    document.getElementById("themeToggle")?.addEventListener("click", () => applyTheme(currentTheme === "slate" ? "light" : "slate", true));
    document.getElementById("cmdTrigger")?.addEventListener("click", openCmdPalette);
    document.getElementById("cmdClose")?.addEventListener("click", closeCmdPalette);
    document.getElementById("cmdBackdrop")?.addEventListener("click", (e) => { if (e.target.id === "cmdBackdrop") closeCmdPalette(); });

    document.getElementById("drawerClose")?.addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop")?.addEventListener("click", (e) => { if (e.target.id === "drawerBackdrop") closeDrawer(); });

    document.getElementById("openLlmsBtn")?.addEventListener("click", openLlms);
    document.getElementById("llmsClose")?.addEventListener("click", closeLlms);
    document.getElementById("llmsBackdrop")?.addEventListener("click", (e) => { if (e.target.id === "llmsBackdrop") closeLlms(); });
    document.getElementById("copyLlmsBtn")?.addEventListener("click", () => copyText(LLMS_TXT, "/llms.txt"));

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      const d = document.getElementById("mobileDrawer");
      const b = document.getElementById("mobileMenuBtn");
      const open = d.hidden;
      d.hidden = !open;
      b.setAttribute("aria-expanded", String(open));
    });

    const cmdSearch = document.getElementById("cmdSearch");
    cmdSearch?.addEventListener("input", () => { cmdIndex = 0; renderCmdResults(cmdSearch.value); });
    cmdSearch?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); cmdIndex = Math.min(filteredCmds.length - 1, cmdIndex + 1); renderCmdResults(cmdSearch.value); }
      else if (e.key === "ArrowUp") { e.preventDefault(); cmdIndex = Math.max(0, cmdIndex - 1); renderCmdResults(cmdSearch.value); }
      else if (e.key === "Enter") { e.preventDefault(); execCmd(filteredCmds[cmdIndex]); }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const bd = document.getElementById("cmdBackdrop");
        if (bd.hidden) openCmdPalette(); else closeCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        closeDrawer();
        closeLlms();
        closeMobileDrawer();
      }
    });

    window.addEventListener("hashchange", () => {
      const r = normalizeRoute(parseHashRoute());
      if (r !== currentRoute) navigate(r, false);
    });
  }

  function boot() {
    if (LOGO_URI) {
      document.querySelectorAll("[data-brand-logo]").forEach((img) => { img.src = LOGO_URI; });
    }
    applyTheme(currentTheme, false);
    applyLens(currentLens, false);
    document.getElementById("llmsContent").textContent = LLMS_TXT;
    document.getElementById("footerYear").textContent = String(new Date().getFullYear());
    updateNavActive();
    renderCurrentPage();
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
