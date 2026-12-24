/* ==========================================================================
   X-ESTAL OS — Interactive Control Plane Controller (Zero Dependencies)
   Features:
   - Recruiter vs. Engineer Mode toggle (live lens across entire OS)
   - Ctrl+K / Cmd+K Command Palette with keyboard navigation & fuzzy filter
   - Zero-latency "Ask X-ESTAL" Hero Terminal with clickable chips & CLI
   - Crisp inline SVG Architecture Diagrams (OS-CMS, Global Alpha, UCA, RAG)
   - Research Lab Spotlight interactive tabs (Problem | Architecture | Benchmarks | Code)
   - Flagship tab switchers (Overview | Architecture | Metrics & Stack)
   - Systems Vault filterable grid (All | Agentic AI | Quant & Finance | Deep Learning)
   - DECISIONS.md expandable accordions
   - 1-click Copy Email/Docker + toast + Blob Resume PDF download
   - /llms.txt modal viewer + mobile drawer
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.__XESTAL_DATA__ || {};
  const LLMS_TXT = window.__XESTAL_LLMS_TXT__ || "";
  const INITIAL = window.__XESTAL_INITIAL__ || {};
  const RESUME_B64 = window.__XESTAL_RESUME_B64__ || "";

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
    // XSS-safe inline backtick formatter (always escapes first)
    return esc(val).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
  }

  function safeUrl(url) {
    if (!url) return "#";
    const s = String(url).trim();
    if (/^(https?:\/\/|mailto:|\/|#)/i.test(s)) return esc(s);
    return "#";
  }

  let toastTimer = null;
  function showToast(msg, isError) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.style.color = isError ? "#f59e0b" : "#10b981";
    el.style.borderColor = isError ? "rgba(245,158,11,0.45)" : "rgba(16,185,129,0.4)";
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  function copyText(text, label) {
    const done = () => showToast(`Copied ${label || "to clipboard"}`);
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, onSuccess) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      if (ok) onSuccess();
      else showToast(`Copy manually: ${text}`, true);
    } catch (_) {
      showToast(`Copy manually: ${text}`, true);
    }
  }

  function downloadResume() {
    const fileName = (DATA.identity && DATA.identity.resume && DATA.identity.resume.file_name) || "Nitish_Kumar_CV.pdf";
    if (!RESUME_B64) {
      const staticUrl = DATA.identity?.resume?.static_url;
      if (staticUrl) {
        window.open(staticUrl, "_blank", "noopener,noreferrer");
      } else {
        showToast("Resume file unavailable — email nkumar22573@gmail.com", true);
      }
      return;
    }
    try {
      const binary = atob(RESUME_B64);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);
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
      showToast(`Downloading ${fileName}`);
    }
  }

  function scrollToTarget(selector) {
    const el = selector ? document.querySelector(selector) : null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      closeMobileDrawer();
    }
  }

  function closeMobileDrawer() {
    const drawer = document.getElementById("mobileDrawer");
    const btn = document.getElementById("mobileMenuBtn");
    if (drawer && btn) {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
    }
  }

  // ---------------- Inline SVG Architecture Diagrams ----------------
  function svgBox(x, y, w, h, tag, line1, line2, color) {
    const stroke = color || "#27272a";
    const tagCol = color || "#06b6d4";
    return `
      <g>
        <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#111114" stroke="${stroke}" stroke-width="1.2"/>
        <text x="${x + 12}" y="${y + 18}" font-family="'JetBrains Mono',monospace" font-size="9.5" fill="${tagCol}" font-weight="700">${esc(tag)}</text>
        <text x="${x + 12}" y="${y + 34}" font-family="'Inter',sans-serif" font-size="11.5" fill="#fafafa" font-weight="600">${esc(line1)}</text>
        ${line2 ? `<text x="${x + 12}" y="${y + 49}" font-family="'JetBrains Mono',monospace" font-size="9.2" fill="#a1a1aa">${esc(line2)}</text>` : ""}
      </g>`;
  }

  function svgArrow(x1, y1, x2, y2, color, dashed) {
    const c = color || "#06b6d4";
    const dash = dashed ? ' stroke-dasharray="4 3"' : "";
    const marker = c === "#10b981" ? "arr-em" : c === "#f59e0b" ? "arr-am" : "arr-cy";
    return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="1.5"${dash} marker-end="url(#${marker})"/>`;
  }

  function getDiagramSvg(id) {
    const defs = `
      <defs>
        <marker id="arr-cy" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L8 5L0 9z" fill="#06b6d4"/></marker>
        <marker id="arr-em" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L8 5L0 9z" fill="#10b981"/></marker>
        <marker id="arr-am" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L8 5L0 9z" fill="#f59e0b"/></marker>
      </defs>`;

    if (id === "oscms") {
      return `<svg viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="OS-CMS Dual-State Architecture">${defs}
        ${svgBox(10, 26, 150, 62, "INPUT", "Query + Step t", "0 extra prompt tokens", "#06b6d4")}
        ${svgArrow(160, 57, 192, 57, "#06b6d4")}
        ${svgBox(194, 18, 175, 78, "SLOW CORE (FROZEN)", "Spark-X2.6-4B", "GGUF Q4_K_M · 0% drift", "#10b981")}
        ${svgArrow(369, 44, 405, 44, "#06b6d4")}
        ${svgArrow(369, 72, 405, 134, "#10b981")}
        ${svgBox(407, 16, 165, 62, "DUAL-STATE z_t", "h_t + 4.0·h_mean", "dim 2560 · B_pos[s]", "#06b6d4")}
        ${svgBox(407, 108, 165, 68, "OOD GATE", "Base Passthrough", "logit_bias = None", "#f59e0b")}
        ${svgArrow(572, 47, 600, 47, "#10b981")}
        ${svgArrow(572, 142, 600, 142, "#f59e0b", true)}
        ${svgBox(602, 16, 148, 72, "FROZEN BANKS", "Orthogonal A_k", "rank=32 · SHA-256", "#10b981")}
        ${svgBox(602, 110, 148, 66, "OUTPUT LOGITS", "100% T0–T3 Acc", "0.00% Forgetting", "#06b6d4")}
        ${svgArrow(676, 88, 676, 108, "#10b981")}
        <text x="14" y="196" font-family="'JetBrains Mono',monospace" font-size="10" fill="#71717a">Track B: llama-server (--pooling none --embd-normalize -1) · Peak RAM 4,401.6 MB · SHA-256 verify_all_frozen_banks()</text>
      </svg>`;
    }
    if (id === "global-alpha") {
      return `<svg viewBox="0 0 760 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Xestal Global Alpha Architecture">${defs}
        ${svgBox(10, 30, 138, 62, "01 // ROUTER", "Exchange Resolve", "NSE/US/HK/KR/BTC", "#06b6d4")}
        ${svgArrow(148, 61, 174, 61, "#06b6d4")}
        ${svgBox(176, 22, 154, 78, "02 // INGEST ($0)", "Free News + OHLC", "yfinance · EDGAR · RSS", "#10b981")}
        ${svgArrow(330, 61, 356, 61, "#06b6d4")}
        ${svgBox(358, 22, 152, 78, "03 // VALIDATE", "Purged WF-CV", "Scale-free · Anti-leak", "#06b6d4")}
        ${svgArrow(510, 61, 536, 61, "#10b981")}
        ${svgBox(538, 22, 210, 78, "04 // VERDICT ENGINE", "BUY / SELL / WAIT", "±1σ OOS RMSE band", "#f59e0b")}
        ${svgArrow(643, 100, 643, 122, "#06b6d4")}
        ${svgBox(176, 122, 250, 50, "DOCKER / STREAMLIT CLOUD", "app.py · --env-file .env (82 pulls)", "", "#10b981")}
        ${svgBox(448, 122, 300, 50, "FASTAPI INSTITUTIONAL UI", "main.py --serve --port 8000 (local)", "", "#06b6d4")}
        <line x1="643" y1="112" x2="301" y2="112" stroke="#06b6d4" stroke-width="1.2" stroke-dasharray="3 3"/>
        <line x1="301" y1="112" x2="301" y2="122" stroke="#06b6d4" stroke-width="1.2"/>
      </svg>`;
    }
    if (id === "coding-agent") {
      return `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ultimate Coding Agent StateGraph">${defs}
        ${svgBox(10, 22, 128, 60, "01 // ANALYZE", "Research + RAG", "Chroma + BM25", "#06b6d4")}
        ${svgArrow(138, 52, 160, 52, "#06b6d4")}
        ${svgBox(162, 22, 128, 60, "02 // PLAN", "Task Graph", "_toposort deps", "#06b6d4")}
        ${svgArrow(290, 52, 312, 52, "#06b6d4")}
        ${svgBox(314, 22, 130, 60, "03 // WRITE", "Multi-File Gen", "GGUF / Cloud", "#06b6d4")}
        ${svgArrow(444, 52, 466, 52, "#10b981")}
        ${svgBox(468, 22, 136, 60, "04 // AST + SEC", "Static Fix", "_clean_env guard", "#10b981")}
        ${svgArrow(604, 52, 626, 52, "#10b981")}
        ${svgBox(628, 22, 122, 60, "05 // EXEC", "Sandbox Run", "15s timeout", "#f59e0b")}
        ${svgArrow(689, 82, 689, 114, "#f59e0b")}
        ${svgBox(468, 116, 282, 60, "06 // REVIEWER & DEBUGGER", "Trace check → LangSmith telemetry", "PASS? Export : Bounded Self-Heal", "#f59e0b")}
        <path d="M 468 146 L 226 146 L 226 84" fill="none" stroke="#f59e0b" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#arr-am)"/>
        <text x="275" y="139" font-family="'JetBrains Mono',monospace" font-size="9.5" fill="#f59e0b">REPAIR LOOP (max retry bound)</text>
        ${svgBox(10, 116, 196, 60, "PACKAGING", "Docker Hub (140 pulls)", "ultimate_coding_agent", "#10b981")}
      </svg>`;
    }
    return `<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Enterprise Hybrid RAG Architecture">${defs}
      ${svgBox(10, 22, 146, 62, "01 // INGEST", "PDF/Web/YT/CSV", "NFKC · 1000/200", "#06b6d4")}
      ${svgArrow(156, 53, 180, 53, "#06b6d4")}
      ${svgBox(182, 14, 152, 78, "02 // DUAL INDEX", "Chroma MMR + BM25", "workspace_id isolated", "#10b981")}
      ${svgArrow(334, 53, 358, 53, "#06b6d4")}
      ${svgBox(360, 22, 146, 62, "03 // ENSEMBLE", "50/50 Hybrid Top-6", "Hinglish stop-words", "#06b6d4")}
      ${svgArrow(506, 53, 532, 53, "#10b981")}
      ${svgBox(534, 22, 214, 62, "04 // CONTEXT GATE", "Chunks found?", "NO → no_answer node", "#f59e0b")}
      ${svgArrow(641, 84, 641, 118, "#10b981")}
      ${svgBox(434, 120, 314, 58, "05 // GENERATE + FALLBACK", "Groq / Gemini / OpenAI → local llama.cpp", "429 auto-fallback · 53Q eval harness", "#06b6d4")}
      ${svgBox(10, 120, 396, 58, "SECURITY & BENCHMARK", "SSRF IP blocker + 25 MB cap (tools/_safe.py)", "Hit rate 46/48 (95.8%) · OOS 5/5 · 28 gen / 2 ret", "#10b981")}
    </svg>`;
  }

  // ---------------- State ----------------
  let currentMode = INITIAL.mode === "engineer" ? "engineer" : "recruiter";
  if (!INITIAL.mode) {
    try {
      const saved = localStorage.getItem("xestal_os_mode");
      if (saved === "engineer" || saved === "recruiter") currentMode = saved;
    } catch (_) {}
  }

  let researchTab = "problem";
  const flagshipTabs = { "global-alpha": "overview", "coding-agent": "overview", "rag": "overview" };
  let vaultCategory = INITIAL.cat || "All";
  let openDecisionId = "adr-01";
  let cmdIndex = 0;
  let filteredCommands = [];

  // ---------------- Mode Toggle ----------------
  function applyMode(mode, notify) {
    currentMode = mode === "engineer" ? "engineer" : "recruiter";
    document.documentElement.setAttribute("data-mode", currentMode);
    try { localStorage.setItem("xestal_os_mode", currentMode); } catch (_) {}

    document.querySelectorAll(".mode-btn").forEach((btn) => {
      const active = btn.getAttribute("data-set-mode") === currentMode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const lbl = document.getElementById("modeStatusLabel");
    const desc = document.getElementById("modeStatusDesc");
    const inlineBtn = document.getElementById("modeInlineBtn");
    if (currentMode === "engineer") {
      if (lbl) lbl.textContent = "ENGINEER MODE";
      if (desc) desc.textContent = "— Revealing architecture SVGs, Docker commands, benchmarks, failure modes & tradeoffs.";
      if (inlineBtn) inlineBtn.textContent = "Switch to Recruiter Mode →";
    } else {
      if (lbl) lbl.textContent = "RECRUITER MODE";
      if (desc) desc.textContent = "— Showing concise impact summaries, live demos & 1-click resume/contact.";
      if (inlineBtn) inlineBtn.textContent = "Switch to Engineer Mode →";
    }

    if (notify) {
      showToast(`Lens switched → ${currentMode === "engineer" ? "ENGINEER MODE (Architecture & Metrics)" : "RECRUITER MODE (Impact Summaries)"}`);
    }
  }

  // ---------------- Hero & Telemetry ----------------
  function renderHeroMeta() {
    const id = DATA.identity || {};
    const avail = document.getElementById("heroAvailability");
    const hl = document.getElementById("heroHeadline");
    const sub = document.getElementById("heroSub");
    if (avail) avail.textContent = id.availability || "";
    if (hl) hl.textContent = id.headline || "";
    if (sub) sub.textContent = id.subheadline || "";

    const strip = document.getElementById("telemetryStrip");
    if (strip && Array.isArray(DATA.telemetry_strip)) {
      strip.innerHTML = DATA.telemetry_strip.map((t) => `
        <div class="telemetry-card">
          <div class="tel-label mono">${esc(t.label)}</div>
          <div class="tel-val">${esc(t.value)}</div>
          <div class="tel-detail">${esc(t.detail)}</div>
        </div>`).join("");
    }
  }

  // ---------------- Interactive Terminal ----------------
  function appendTermEntry(cmdText, lines, links) {
    const out = document.getElementById("termOutput");
    if (!out) return;
    const entry = document.createElement("div");
    entry.className = "term-entry";
    const linesHtml = (lines || []).map((l) => {
      const cls = typeof l === "string" ? "" : (l.cls || "");
      const txt = typeof l === "string" ? l : l.text;
      return `<div class="term-out-line ${esc(cls)}">${esc(txt)}</div>`;
    }).join("");
    const linksHtml = (links || []).map((lnk) => {
      if (lnk.target) {
        return `<button type="button" class="term-out-link mono" data-term-jump="${esc(lnk.target)}">${esc(lnk.label)}</button>`;
      }
      if (lnk.action) {
        return `<button type="button" class="term-out-link mono" data-term-action="${esc(lnk.action)}">${esc(lnk.label)}</button>`;
      }
      return `<a class="term-out-link mono" href="${safeUrl(lnk.url)}" target="_blank" rel="noopener noreferrer">${esc(lnk.label)}</a>`;
    }).join("");

    entry.innerHTML = `
      ${cmdText ? `<div class="term-cmd-line"><span class="p-sym">❯</span>${esc(cmdText)}</div>` : ""}
      ${linesHtml}
      ${linksHtml ? `<div>${linksHtml}</div>` : ""}`;
    out.appendChild(entry);
    out.scrollTop = out.scrollHeight;
  }

  function runTerminalCommand(raw) {
    const cmd = String(raw || "").trim();
    if (!cmd) return;
    const low = cmd.toLowerCase();

    if (low === "clear" || low === "cls") {
      const out = document.getElementById("termOutput");
      if (out) out.innerHTML = "";
      return;
    }

    if (low.includes("global-alpha")) {
      appendTermEntry(cmd, [
        { text: "[FLAGSHIP 01] Xestal Global Alpha — LIVE PRODUCTION", cls: "ok" },
        "Global multi-market AI analytics (NSE India, US, HK, KR, ETFs, Crypto).",
        "Default mode: $0 / ₹0 free-first (yfinance, RSS, SEC EDGAR, HKEXnews).",
        "Validation: Purged walk-forward CV · OOS verdict (BUY/SELL/WAIT) ±1σ band.",
        "Packaging: Streamlit Cloud + Docker Hub (xestalnitish/xestal-global-alpha, 82 pulls)."
      ], [
        { label: "Jump to Card ↓", target: "#global-alpha" },
        { label: "Live Demo ↗", url: "https://xestal-global-alpha.streamlit.app" },
        { label: "GitHub ↗", url: "https://github.com/XestalNitish/xestal-global-alpha" }
      ]);
      return;
    }

    if (low.includes("os-cms") || low.includes("research")) {
      appendTermEntry(cmd, [
        { text: "[ORIGINAL RESEARCH] OS-CMS Continual Learning (Spark-X2.6-4B)", cls: "accent" },
        "Zero-forgetting continual learning on strictly frozen base weights (0% drift).",
        "Phase 1: 99.33% acc | 0.00% forgetting (vs. SeqLoRA 18.89%, EWC 26.67%).",
        "Phase 2: 97.33% gen acc | 100.00% 15-task overlap | 4.48% flat-prompt tokens.",
        "Phase 3.5: 100.00% acc | 0 extra prompt tokens | SHA-256 frozen dual-state."
      ], [
        { label: "Open Research Spotlight ↓", target: "#research" },
        { label: "GitHub Repo ↗", url: "https://github.com/XestalNitish/os-cms-continual-learning" }
      ]);
      return;
    }

    if (low.includes("stack") || low.includes("production")) {
      appendTermEntry(cmd, [
        { text: "[PRODUCTION STACK] X-ESTAL AI Control Plane", cls: "accent" },
        "Agents:   LangGraph StateGraph · LangChain · LangSmith · AST repair",
        "Models:   llama.cpp / GGUF (Spark-X2.6-4B) · Groq/Gemini/OpenAI fallback",
        "RAG:      ChromaDB MMR · BM25 · bge-small-en-v1.5 · FlashRank · pgvector",
        "Serving:  Python 3.10–3.14 · FastAPI · Streamlit Cloud · Docker Compose",
        "Quant/ML: Purged WF-CV · yfinance · TensorFlow / ONNX Runtime (92% MRI)"
      ], [
        { label: "Open Flagships ↓", target: "#systems" },
        { label: "Read DECISIONS.md ↓", target: "#decisions" }
      ]);
      return;
    }

    if (low.includes("hire") || low === "whoami" || low === "contact") {
      appendTermEntry(cmd, [
        { text: "[CANDIDATE] Nitish Kumar (X-ESTAL AI) — OPEN TO OPPORTUNITIES", cls: "ok" },
        "Target: AI Engineer Intern · Agentic AI · Junior LLM / Python AI roles",
        "Location: Patna / Darbhanga, Bihar, India (Remote / Relocation open)",
        "Email: nkumar22573@gmail.com | Alt: estalnitish@gmail.com",
        "Proof: 0.00% forgetting OS-CMS research + 6 live apps + 222+ Docker pulls."
      ], [
        { label: "Download CV ↓", action: "download-resume" },
        { label: "Copy Email", action: "copy-email" },
        { label: "LinkedIn ↗", url: "https://www.linkedin.com/in/nitish-kumar-ai" }
      ]);
      return;
    }

    if (low.includes("coding-agent") || low.includes("uca")) {
      appendTermEntry(cmd, [
        { text: "[FLAGSHIP 02] Ultimate Coding Agent — LIVE + DOCKER", cls: "ok" },
        "10-node LangGraph StateGraph: Research + RAG + Code + AST Fix + Security.",
        "Dual local GGUF inference + cloud fallback + LangSmith tracing.",
        "Docker Hub: xestalnitish/ultimate_coding_agent (140 pulls)."
      ], [
        { label: "Jump to Card ↓", target: "#coding-agent" },
        { label: "Live Demo ↗", url: "https://ultimate-coding-agent-by-x-estal-nitish.streamlit.app" }
      ]);
      return;
    }

    if (low.includes("rag")) {
      appendTermEntry(cmd, [
        { text: "[FLAGSHIP 03] Xestal Enterprise RAG Engine", cls: "accent" },
        "50/50 BM25 + Chroma MMR (top-6) · Hinglish NFKC norm · SSRF defenses.",
        "53Q arXiv eval: 95.8% hit (46/48) · OOS 5/5 · 28 gen vs 2 retrieval misses."
      ], [
        { label: "Jump to Card ↓", target: "#rag" },
        { label: "Live Demo ↗", url: "https://xestal-enterprise-rag-engine-by-x-estal-nitish.streamlit.app" }
      ]);
      return;
    }

    if (low === "mode engineer" || low === "engineer") {
      applyMode("engineer", true);
      appendTermEntry(cmd, [{ text: "Switched active lens → ENGINEER MODE.", cls: "accent" }]);
      return;
    }

    if (low === "mode recruiter" || low === "recruiter") {
      applyMode("recruiter", true);
      appendTermEntry(cmd, [{ text: "Switched active lens → RECRUITER MODE.", cls: "ok" }]);
      return;
    }

    if (low === "copy email" || low === "email") {
      copyText(DATA.identity?.email || "nkumar22573@gmail.com", "primary email");
      appendTermEntry(cmd, [{ text: `Copied: ${DATA.identity?.email || "nkumar22573@gmail.com"}`, cls: "ok" }]);
      return;
    }

    if (low === "llms" || low === "cat /llms.txt") {
      openLlmsModal();
      appendTermEntry(cmd, [{ text: "Opened /llms.txt AI-recruiter manifest.", cls: "accent" }]);
      return;
    }

    if (low === "ls" || low === "help" || low === "?") {
      appendTermEntry(cmd, [
        { text: "Available commands:", cls: "accent" },
        "  explain --project global-alpha   | coding-agent | rag",
        "  read --research os-cms           | stack --production",
        "  hire --nitish                    | copy email",
        "  mode engineer | mode recruiter   | cat /llms.txt | clear"
      ], [{ label: "Open Ctrl+K Palette", action: "open-cmd" }]);
      return;
    }

    appendTermEntry(cmd, [
      { text: `Command not recognized: "${cmd}"`, cls: "warn" },
      "Try `help`, `explain --project global-alpha`, `read --research os-cms`, `stack --production`, or `hire --nitish`."
    ]);
  }

  function initTerminal() {
    const welcome = (DATA.terminal && DATA.terminal.welcome) || [];
    appendTermEntry("", welcome.map((t, i) => ({ text: t, cls: i === 0 ? "ok" : "" })));

    const chipsEl = document.getElementById("termChips");
    if (chipsEl && DATA.terminal && Array.isArray(DATA.terminal.chips)) {
      chipsEl.innerHTML = DATA.terminal.chips.map((c) =>
        `<button type="button" class="term-chip" data-term-chip="${esc(c.cmd)}">${esc(c.label)}</button>`
      ).join("");
    }

    const form = document.getElementById("termForm");
    const input = document.getElementById("termInput");
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        runTerminalCommand(input.value);
        input.value = "";
      });
    }
    const clearBtn = document.getElementById("termClear");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => runTerminalCommand("clear"));
    }
  }

  // ---------------- Research Lab Spotlight ----------------
  function renderResearch() {
    const root = document.getElementById("researchRoot");
    const r = DATA.research;
    if (!root || !r) return;

    const tabDefs = [
      { id: "problem", label: "Problem" },
      { id: "architecture", label: "Architecture" },
      { id: "benchmarks", label: "Key Benchmarks" },
      { id: "code", label: "Code & Repro" }
    ];

    let panelHtml = "";
    const tabData = r.tabs[researchTab] || r.tabs.problem;

    if (researchTab === "problem") {
      const rows = (tabData.comparison || []).map((row) => `
        <tr class="${row.highlight ? "row-highlight" : ""}">
          <td>${esc(row.method)}</td>
          <td class="mono ${row.highlight ? "metric-win" : ""}">${esc(row.phase1)}</td>
          <td class="mono ${row.highlight ? "metric-win" : ""}">${esc(row.forgetting)}</td>
          <td class="mono">${esc(row.tokens)}</td>
          <td>${esc(row.note)}</td>
        </tr>`).join("");
      panelHtml = `
        <div class="tab-panel">
          <h4 class="panel-heading">${esc(tabData.title)}</h4>
          <p class="panel-text">${esc(tabData.body)}</p>
          <div class="table-scroll">
            <table class="data-table">
              <thead><tr><th>Method (3-Seed Mean)</th><th>Phase 1 Acc</th><th>Forgetting</th><th>Extra Tokens</th><th>Observation</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <p class="caveat">${esc(tabData.caveat)}</p>
        </div>`;
    } else if (researchTab === "architecture") {
      const comps = (tabData.components || []).map((c) => `
        <div class="mini-card">
          <div class="mini-card-title">${esc(c.name)}</div>
          <p class="mini-card-desc">${esc(c.desc)}</p>
        </div>`).join("");
      panelHtml = `
        <div class="tab-panel">
          <h4 class="panel-heading">${esc(tabData.title)}</h4>
          <p class="panel-text">${esc(tabData.body)}</p>
          <div class="eq-box mono">${esc(tabData.equation)}</div>
          <div class="diagram-box">
            ${getDiagramSvg("oscms")}
            <div class="diagram-caption">// Dual-State Weight-OS-CMS inference path (frozen base model + orthogonal low-rank banks)</div>
          </div>
          <div class="mini-grid">${comps}</div>
        </div>`;
    } else if (researchTab === "benchmarks") {
      const phases = (tabData.phases || []).map((p) => `
        <div class="phase-card">
          <div class="phase-tag">${esc(p.phase)}</div>
          <h5 class="phase-name">${esc(p.name)}</h5>
          <div class="phase-dataset">${esc(p.dataset)}</div>
          <ul class="clean-list tight">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>`).join("");
      panelHtml = `
        <div class="tab-panel">
          <h4 class="panel-heading">${esc(tabData.title)}</h4>
          <div class="phase-grid">${phases}</div>
        </div>`;
    } else {
      panelHtml = `
        <div class="tab-panel">
          <h4 class="panel-heading">${esc(tabData.title)}</h4>
          <div class="code-block">
            <div class="code-head">
              <span>PowerShell / CLI Reproducibility</span>
              <button type="button" class="btn btn-ghost btn-xs mono" data-copy-text="${esc(tabData.commands)}" data-copy-label="OS-CMS commands">Copy</button>
            </div>
            <pre class="code-pre">${esc(tabData.commands)}</pre>
          </div>
          <ul class="clean-list">${(tabData.notes || []).map((n) => `<li>${esc(n)}</li>`).join("")}</ul>
        </div>`;
    }

    root.innerHTML = `
      <article class="os-card research-card">
        <div class="card-top">
          <div>
            <div class="card-badges">
              <span class="badge badge-cyan">${esc(r.badge)}</span>
              <span class="badge badge-emerald"><span class="status-pulse"></span>${esc(r.status)}</span>
            </div>
            <h3 class="card-title">${esc(r.title)}</h3>
            <p class="card-subtitle recruiter-only">${esc(r.recruiter_impact)}</p>
            <p class="card-subtitle engineer-only">${esc(r.subtitle)} — ${esc(r.summary)}</p>
          </div>
          <div class="card-actions">
            <a href="${safeUrl(r.repo_url)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">GitHub Repo ↗</a>
          </div>
        </div>

        <div class="kpi-row">
          ${(r.headline_metrics || []).map((m) => `
            <div class="kpi-box">
              <div class="kpi-val">${esc(m.value)}</div>
              <div class="kpi-label">${esc(m.label)}</div>
              <div class="kpi-sub">${esc(m.sub)}</div>
            </div>`).join("")}
        </div>

        <div class="tabs-bar" role="tablist" aria-label="OS-CMS research tabs">
          ${tabDefs.map((t) => `
            <button type="button" role="tab" aria-selected="${researchTab === t.id}" class="tab-btn ${researchTab === t.id ? "active" : ""}" data-research-tab="${t.id}">
              ${esc(t.label)}
            </button>`).join("")}
        </div>

        ${panelHtml}
      </article>`;
  }

  // ---------------- Flagship Production Systems ----------------
  function renderFlagships() {
    const root = document.getElementById("flagshipsRoot");
    const items = DATA.flagships || [];
    if (!root) return;

    root.innerHTML = items.map((p) => {
      const activeTab = flagshipTabs[p.id] || "overview";
      let panelHtml = "";
      if (activeTab === "overview") {
        panelHtml = `
          <div class="tab-panel">
            <ul class="clean-list">${(p.overview || []).map((o) => `<li>${esc(o)}</li>`).join("")}</ul>
          </div>`;
      } else if (activeTab === "architecture") {
        panelHtml = `
          <div class="tab-panel">
            <p class="panel-text mono" style="font-size:0.76rem;color:var(--cyan);">${esc(p.architecture_summary)}</p>
            <div class="diagram-box">
              ${getDiagramSvg(p.diagram_svg_id)}
              <div class="diagram-caption">// Verified flow mapped from repository implementation</div>
            </div>
          </div>`;
      } else {
        panelHtml = `
          <div class="tab-panel">
            <div class="metrics-grid">
              ${(p.metrics || []).map((m) => `
                <div class="metric-chip">
                  <div class="metric-k">${esc(m.k)}</div>
                  <div class="metric-v">${esc(m.v)}</div>
                </div>`).join("")}
            </div>
            <div class="tags-row">
              ${(p.stack || []).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
            </div>
          </div>`;
      }

      const actionsHtml = (p.links || []).map((lnk) => {
        const cls = lnk.kind === "primary" ? "btn btn-primary btn-sm" : "btn btn-ghost btn-sm";
        return `<a href="${safeUrl(lnk.url)}" target="_blank" rel="noopener noreferrer" class="${cls}">${esc(lnk.label)} ↗</a>`;
      }).join("");

      return `
        <article class="os-card" id="${esc(p.id)}">
          <div class="card-top">
            <div>
              <div class="card-badges">
                <span class="flagship-rank">SYS-${esc(p.rank)}</span>
                <span class="badge badge-cyan">${esc(p.badge)}</span>
                <span class="badge badge-emerald"><span class="status-pulse"></span>${esc(p.status)}</span>
              </div>
              <h3 class="card-title">${esc(p.name)}</h3>
              <p class="card-subtitle recruiter-only">${esc(p.recruiter_summary)}</p>
              <p class="card-subtitle engineer-only">${esc(p.tagline)}</p>
            </div>
            <div class="card-actions">${actionsHtml}</div>
          </div>

          <div class="tabs-bar" role="tablist" aria-label="${esc(p.name)} views">
            <button type="button" role="tab" aria-selected="${activeTab === "overview"}" class="tab-btn ${activeTab === "overview" ? "active" : ""}" data-flagship-id="${esc(p.id)}" data-flagship-tab="overview">Overview</button>
            <button type="button" role="tab" aria-selected="${activeTab === "architecture"}" class="tab-btn ${activeTab === "architecture" ? "active" : ""}" data-flagship-id="${esc(p.id)}" data-flagship-tab="architecture">Architecture</button>
            <button type="button" role="tab" aria-selected="${activeTab === "metrics"}" class="tab-btn ${activeTab === "metrics" ? "active" : ""}" data-flagship-id="${esc(p.id)}" data-flagship-tab="metrics">Metrics &amp; Stack</button>
          </div>

          ${panelHtml}

          <!-- Engineer Mode Deep Panel (Always visible in Engineer Mode) -->
          <div class="eng-panel engineer-only">
            <div class="eng-panel-head">
              <span>// ENGINEER MODE TELEMETRY &amp; DEPLOYMENT</span>
              ${p.docker_image ? `<span class="badge badge-emerald">${esc(p.docker_image)}</span>` : `<span class="badge">Local / Streamlit Cloud</span>`}
            </div>
            <div class="code-block">
              <div class="code-head">
                <span>${p.docker_image ? "Docker Run Command (runtime .env only)" : "Local Run Command"}</span>
                <button type="button" class="btn btn-ghost btn-xs mono" data-copy-text="${esc(p.docker_cmd)}" data-copy-label="${esc(p.name)} command">Copy</button>
              </div>
              <pre class="code-pre">${esc(p.docker_cmd)}</pre>
            </div>
            <div class="panel-heading" style="font-size:0.86rem;color:var(--cyan);margin-top:12px;">Failure Modes &amp; Verified Caveats</div>
            <ul class="clean-list tight">
              ${(p.failure_modes || []).map((f) => `<li>${fmt(f)}</li>`).join("")}
            </ul>
            <div class="tradeoff-box">
              <strong>Engineering Tradeoff:</strong> ${fmt(p.tradeoffs)}
            </div>
          </div>
        </article>`;
    }).join("");
  }

  // ---------------- The Systems Vault ----------------
  function renderVault() {
    const filtersEl = document.getElementById("vaultFilters");
    const gridEl = document.getElementById("vaultRoot");
    const archiveEl = document.getElementById("archiveRoot");
    const all = DATA.vault || [];
    if (!filtersEl || !gridEl) return;

    const cats = ["All", "Agentic AI", "Quant & Finance", "Deep Learning"];
    if (!cats.includes(vaultCategory)) vaultCategory = "All";

    filtersEl.innerHTML = cats.map((cat) => {
      const count = cat === "All" ? all.length : all.filter((v) => v.category === cat).length;
      return `<button type="button" role="tab" aria-selected="${vaultCategory === cat}" class="pill ${vaultCategory === cat ? "active" : ""}" data-vault-cat="${esc(cat)}">${esc(cat)} (${count})</button>`;
    }).join("");

    const shown = vaultCategory === "All" ? all : all.filter((v) => v.category === vaultCategory);
    gridEl.innerHTML = shown.map((v) => `
      <article class="vault-card">
        <div>
          <div class="card-badges" style="margin-bottom:0;">
            <span class="badge badge-cyan">${esc(v.category)}</span>
            <span class="badge badge-emerald">${esc(v.badge)}</span>
          </div>
          <h3 class="vault-name">${esc(v.name)}</h3>
          <p class="vault-desc">${esc(v.description)}</p>
          <div class="vault-eng engineer-only">${esc(v.engineer_note)}</div>
          <div class="tags-row">
            ${(v.stack || []).map((s) => `<span class="tag">${esc(s)}</span>`).join("")}
          </div>
        </div>
        <div class="vault-links">
          <a href="${safeUrl(v.github_url)}" target="_blank" rel="noopener noreferrer" class="vault-link">GitHub ↗</a>
          ${v.demo_url ? `<a href="${safeUrl(v.demo_url)}" target="_blank" rel="noopener noreferrer" class="vault-link live">Live App ↗</a>` : ""}
        </div>
      </article>`).join("");

    if (archiveEl && Array.isArray(DATA.archive_repos)) {
      archiveEl.innerHTML = DATA.archive_repos.map((a) => `
        <div class="archive-row">
          <span class="archive-row-name">${esc(a.name)}</span>
          <span class="archive-row-cat">${esc(a.category)}</span>
          <span class="archive-row-note">${esc(a.note)}</span>
          <a href="${safeUrl(a.url)}" target="_blank" rel="noopener noreferrer" class="archive-row-link">Repo ↗</a>
        </div>`).join("");
    }
  }

  // ---------------- Engineering Decisions & Skills ----------------
  function renderDecisionsAndSkills() {
    const root = document.getElementById("decisionsRoot");
    if (root && Array.isArray(DATA.decisions)) {
      root.innerHTML = DATA.decisions.map((d) => {
        const isOpen = openDecisionId === d.id;
        return `
          <div class="accordion-item" data-open="${isOpen}">
            <button type="button" class="accordion-trigger" aria-expanded="${isOpen}" data-acc-id="${esc(d.id)}">
              <div>
                <div class="acc-meta">
                  <span class="badge badge-cyan">${esc(d.code)}</span>
                  <span class="badge">${esc(d.tag)}</span>
                </div>
                <h3 class="acc-title">${esc(d.title)}</h3>
                <p class="acc-summary">${esc(d.summary)}</p>
              </div>
              <span class="acc-chevron" aria-hidden="true">+</span>
            </button>
            <div class="accordion-body" ${isOpen ? "" : "hidden"}>
              ${(d.body || []).map((p) => `<p>${fmt(p)}</p>`).join("")}
              <div class="acc-evidence mono">Verified evidence: ${esc(d.evidence)}</div>
            </div>
          </div>`;
      }).join("");
    }

    const skillsRoot = document.getElementById("skillsRoot");
    if (skillsRoot && Array.isArray(DATA.skills_matrix)) {
      skillsRoot.innerHTML = DATA.skills_matrix.map((g) => `
        <div class="skill-group-card">
          <div class="skill-group-title">${esc(g.group)}</div>
          <div class="tags-row">
            ${(g.items || []).map((it) => `<span class="tag">${esc(it)}</span>`).join("")}
          </div>
        </div>`).join("");
    }
  }

  // ---------------- Footer / Contact ----------------
  function renderContact() {
    const id = DATA.identity || {};
    const links = id.links || {};
    const bio = document.getElementById("contactBio");
    const meta = document.getElementById("contactMeta");
    const btn = document.getElementById("copyPrimaryEmailBtn");
    const grid = document.getElementById("contactLinksGrid");

    if (bio) bio.textContent = id.bio_full || "";
    if (meta) meta.textContent = `${id.location || ""} · Alt Email: ${id.email_secondary || ""} · Updated ${DATA.meta?.updated || "2026"}`;
    if (btn && id.email) btn.textContent = `Copy Email (${id.email})`;

    const rows = [
      { label: "GitHub", handle: "@XestalNitish", url: links.github },
      { label: "LinkedIn", handle: "/in/nitish-kumar-ai", url: links.linkedin },
      { label: "Streamlit Hub", handle: "user/xestalnitish", url: links.streamlit },
      { label: "Docker Hub", handle: "u/xestalnitish", url: links.docker },
      { label: "Instagram (Build-in-Public)", handle: "@x_estal_nitish", url: links.instagram }
    ];
    if (grid) {
      grid.innerHTML = rows.map((r) => `
        <a href="${safeUrl(r.url)}" target="_blank" rel="noopener noreferrer" class="contact-link-row">
          <span class="contact-link-label">${esc(r.label)}</span>
          <span class="contact-link-handle">${esc(r.handle)} ↗</span>
        </a>`).join("");
    }

    const yr = document.getElementById("footerYear");
    if (yr) yr.textContent = String(new Date().getFullYear());

    const llmsEl = document.getElementById("llmsContent");
    if (llmsEl) llmsEl.textContent = LLMS_TXT;
  }

  // ---------------- Command Palette ----------------
  function renderCmdResults(query) {
    const list = document.getElementById("cmdResults");
    if (!list) return;
    const q = String(query || "").trim().toLowerCase();
    const all = DATA.commands || [];
    filteredCommands = q
      ? all.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q))
      : all;
    cmdIndex = Math.min(cmdIndex, Math.max(0, filteredCommands.length - 1));

    if (!filteredCommands.length) {
      list.innerHTML = `<div class="cmd-empty">No commands matching "${esc(q)}".</div>`;
      return;
    }

    let html = "";
    let lastGroup = "";
    filteredCommands.forEach((c, idx) => {
      if (c.group !== lastGroup) {
        lastGroup = c.group;
        html += `<div class="cmd-group-label">${esc(lastGroup)}</div>`;
      }
      html += `
        <button type="button" role="option" aria-selected="${idx === cmdIndex}" class="cmd-item ${idx === cmdIndex ? "selected" : ""}" data-cmd-idx="${idx}">
          <span>${esc(c.label)}</span>
          <span class="cmd-item-hint">${esc(c.hint)}</span>
        </button>`;
    });
    list.innerHTML = html;
  }

  function executeCommand(c) {
    if (!c) return;
    closeCmdPalette();
    if (c.target) {
      scrollToTarget(c.target);
    } else if (c.action === "toggleMode") {
      applyMode(currentMode === "engineer" ? "recruiter" : "engineer", true);
    } else if (c.action === "downloadResume") {
      downloadResume();
    } else if (c.action === "copy") {
      copyText(c.value, c.label);
    } else if (c.url) {
      window.open(c.url, "_blank", "noopener,noreferrer");
    }
  }

  function openCmdPalette() {
    const bd = document.getElementById("cmdBackdrop");
    const inp = document.getElementById("cmdSearch");
    if (!bd || !inp) return;
    bd.hidden = false;
    cmdIndex = 0;
    inp.value = "";
    renderCmdResults("");
    setTimeout(() => inp.focus(), 10);
  }

  function closeCmdPalette() {
    const bd = document.getElementById("cmdBackdrop");
    if (bd) bd.hidden = true;
  }

  function openLlmsModal() {
    const bd = document.getElementById("llmsBackdrop");
    if (bd) bd.hidden = false;
  }

  function closeLlmsModal() {
    const bd = document.getElementById("llmsBackdrop");
    if (bd) bd.hidden = true;
  }

  // ---------------- Event Delegation ----------------
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const modeBtn = e.target.closest("[data-set-mode]");
      if (modeBtn) {
        applyMode(modeBtn.getAttribute("data-set-mode"), true);
        return;
      }

      const scrollEl = e.target.closest("[data-scroll]");
      if (scrollEl) {
        e.preventDefault();
        scrollToTarget(scrollEl.getAttribute("data-scroll"));
        return;
      }

      const actionEl = e.target.closest("[data-action]");
      if (actionEl) {
        const act = actionEl.getAttribute("data-action");
        if (act === "toggle-mode") applyMode(currentMode === "engineer" ? "recruiter" : "engineer", true);
        else if (act === "download-resume") downloadResume();
        else if (act === "copy-email") copyText(DATA.identity?.email || "nkumar22573@gmail.com", "nkumar22573@gmail.com");
        return;
      }

      const copyEl = e.target.closest("[data-copy-text]");
      if (copyEl) {
        copyText(copyEl.getAttribute("data-copy-text"), copyEl.getAttribute("data-copy-label") || "command");
        return;
      }

      const chipEl = e.target.closest("[data-term-chip]");
      if (chipEl) {
        runTerminalCommand(chipEl.getAttribute("data-term-chip"));
        return;
      }

      const termJump = e.target.closest("[data-term-jump]");
      if (termJump) {
        scrollToTarget(termJump.getAttribute("data-term-jump"));
        return;
      }

      const termAct = e.target.closest("[data-term-action]");
      if (termAct) {
        const act = termAct.getAttribute("data-term-action");
        if (act === "download-resume") downloadResume();
        else if (act === "copy-email") copyText(DATA.identity?.email || "nkumar22573@gmail.com", "nkumar22573@gmail.com");
        else if (act === "open-cmd") openCmdPalette();
        return;
      }

      const rTab = e.target.closest("[data-research-tab]");
      if (rTab) {
        researchTab = rTab.getAttribute("data-research-tab");
        renderResearch();
        return;
      }

      const fTab = e.target.closest("[data-flagship-tab]");
      if (fTab) {
        const id = fTab.getAttribute("data-flagship-id");
        flagshipTabs[id] = fTab.getAttribute("data-flagship-tab");
        renderFlagships();
        return;
      }

      const vCat = e.target.closest("[data-vault-cat]");
      if (vCat) {
        vaultCategory = vCat.getAttribute("data-vault-cat");
        renderVault();
        return;
      }

      const accBtn = e.target.closest("[data-acc-id]");
      if (accBtn) {
        const id = accBtn.getAttribute("data-acc-id");
        openDecisionId = openDecisionId === id ? null : id;
        renderDecisionsAndSkills();
        return;
      }

      const cmdItem = e.target.closest("[data-cmd-idx]");
      if (cmdItem) {
        executeCommand(filteredCommands[Number(cmdItem.getAttribute("data-cmd-idx"))]);
        return;
      }
    });

    // Navbar & Modals
    document.getElementById("cmdTrigger")?.addEventListener("click", openCmdPalette);
    document.getElementById("cmdClose")?.addEventListener("click", closeCmdPalette);
    document.getElementById("cmdBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "cmdBackdrop") closeCmdPalette();
    });

    document.getElementById("llmsBtn")?.addEventListener("click", openLlmsModal);
    document.getElementById("llmsClose")?.addEventListener("click", closeLlmsModal);
    document.getElementById("llmsBackdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "llmsBackdrop") closeLlmsModal();
    });
    document.getElementById("copyLlmsBtn")?.addEventListener("click", () => copyText(LLMS_TXT, "/llms.txt"));

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => {
      const drawer = document.getElementById("mobileDrawer");
      const btn = document.getElementById("mobileMenuBtn");
      if (!drawer || !btn) return;
      const open = drawer.hidden;
      drawer.hidden = !open;
      btn.setAttribute("aria-expanded", String(open));
    });

    const cmdSearch = document.getElementById("cmdSearch");
    if (cmdSearch) {
      cmdSearch.addEventListener("input", () => {
        cmdIndex = 0;
        renderCmdResults(cmdSearch.value);
      });
      cmdSearch.addEventListener("keydown", (e) => {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          cmdIndex = Math.min(filteredCommands.length - 1, cmdIndex + 1);
          renderCmdResults(cmdSearch.value);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          cmdIndex = Math.max(0, cmdIndex - 1);
          renderCmdResults(cmdSearch.value);
        } else if (e.key === "Enter") {
          e.preventDefault();
          executeCommand(filteredCommands[cmdIndex]);
        }
      });
    }

    // Global Keyboard Shortcuts (Ctrl+K / Cmd+K / Escape)
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const bd = document.getElementById("cmdBackdrop");
        if (bd && !bd.hidden) closeCmdPalette();
        else openCmdPalette();
      } else if (e.key === "Escape") {
        closeCmdPalette();
        closeLlmsModal();
        closeMobileDrawer();
      }
    });
  }

  // ---------------- Boot ----------------
  function boot() {
    applyMode(currentMode, false);
    renderHeroMeta();
    initTerminal();
    renderResearch();
    renderFlagships();
    renderVault();
    renderDecisionsAndSkills();
    renderContact();
    bindEvents();

    // Handle initial deep-link section from Streamlit query params
    if (INITIAL.section) {
      setTimeout(() => scrollToTarget(`#${INITIAL.section.replace(/^#/, "")}`), 120);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
