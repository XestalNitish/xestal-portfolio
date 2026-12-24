"""
X-ESTAL Nitish Portal — Streamlit Community Cloud Entrypoint
------------------------------------------------------------
Lightweight Midnight-Cobalt (#090F1F) launcher matching the full
interactive Next.js 15 X-ESTAL Nitish portfolio deployed on Vercel.
"""

import base64
from pathlib import Path
import streamlit as st

ROOT = Path(__file__).resolve().parent
LOGO_PRIMARY = ROOT / "public" / "xestal-logo.png"
LOGO_FALLBACK = ROOT / "public" / "xestal-logo-core.png"
PORTFOLIO_URL = "https://xestal-nitish.vercel.app"

st.set_page_config(
    page_title="Nitish Kumar | X-ESTAL — Agentic AI Engineer",
    page_icon=str(LOGO_FALLBACK) if LOGO_FALLBACK.exists() else "⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)


def load_logo_data_uri() -> str:
    """Return base64 PNG data URI from public/xestal-logo.png if available."""
    for candidate in (LOGO_PRIMARY, LOGO_FALLBACK):
        if candidate.is_file():
            encoded = base64.b64encode(candidate.read_bytes()).decode("ascii")
            return f"data:image/png;base64,{encoded}"
    return ""


logo_uri = load_logo_data_uri()
logo_html = (
    f'<img src="{logo_uri}" alt="X-ESTAL Nitish Logo" class="x-logo-img" />'
    if logo_uri
    else '<span class="x-logo-fallback">X</span>'
)

st.markdown(
    """<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@600;700&display=swap');

:root {
  color-scheme: dark;
  --bg: #090F1F;
  --glass: rgba(17, 27, 51, 0.68);
  --border: rgba(255, 255, 255, 0.10);
  --border-top: rgba(255, 255, 255, 0.20);
  --cyan: #06B6D4;
  --emerald: #10B981;
  --crimson: #F43F5E;
}

html, body, .stApp, [data-testid="stAppViewContainer"] {
  background:
    radial-gradient(640px circle at 12% 10%, rgba(6, 182, 212, 0.12), transparent 65%),
    radial-gradient(560px circle at 88% 85%, rgba(16, 185, 129, 0.09), transparent 65%),
    radial-gradient(420px circle at 82% 18%, rgba(244, 63, 94, 0.06), transparent 62%),
    radial-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px),
    linear-gradient(155deg, #090F1F 0%, #0C1428 52%, #0F172A 100%) !important;
  background-size: auto, auto, auto, 24px 24px, auto !important;
  color: #F8FAFC !important;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif !important;
}

#MainMenu, header, footer, .stDeployButton,
[data-testid="stToolbar"], [data-testid="stDecoration"],
[data-testid="stStatusWidget"], [data-testid="stHeader"] {
  display: none !important;
  visibility: hidden !important;
}

.block-container, [data-testid="stMainBlockContainer"] {
  max-width: 980px !important;
  padding: 2.25rem 1.25rem 3rem !important;
  margin: 0 auto !important;
}

.x-portal-card {
  background: var(--glass);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--border);
  border-top-color: var(--border-top);
  border-radius: 24px;
  padding: 2.25rem 2rem;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.45);
  text-align: center;
}

.x-logo-ring {
  width: 112px;
  height: 112px;
  margin: 0 auto 1.25rem;
  border-radius: 9999px;
  background: rgba(11, 19, 43, 0.92);
  border: 1px solid rgba(34, 211, 238, 0.45);
  box-shadow: 0 0 36px rgba(6, 182, 212, 0.30);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  overflow: hidden;
}

.x-logo-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  display: block;
}

.x-logo-fallback {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.5rem;
  font-weight: 700;
  color: #67E8F9;
}

.x-status {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 5px 13px;
  border-radius: 9999px;
  border: 1px solid rgba(52, 211, 153, 0.32);
  background: rgba(16, 185, 129, 0.10);
  color: #6EE7B7;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  margin-bottom: 1rem;
}

.x-dot {
  width: 8px;
  height: 8px;
  border-radius: 9999px;
  background: #34D399;
  box-shadow: 0 0 10px rgba(52, 211, 153, 0.9);
}

.x-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.025em;
  color: #F8FAFC;
  margin: 0;
}

.x-tagline {
  font-family: 'Space Grotesk', sans-serif;
  font-size: clamp(1.05rem, 2.5vw, 1.35rem);
  font-weight: 600;
  background: linear-gradient(110deg, #F8FAFC 0%, #67E8F9 52%, #6EE7B7 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin: 0.55rem 0 0.85rem;
}

.x-sub {
  max-width: 650px;
  margin: 0 auto 1.6rem;
  font-size: 0.95rem;
  line-height: 1.6;
  color: #CBD5E1;
}

.x-primary-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0.82rem 1.7rem;
  border-radius: 14px;
  background: linear-gradient(90deg, #06B6D4, #10B981);
  color: #020617 !important;
  text-decoration: none !important;
  font-family: 'Inter', sans-serif;
  font-size: 0.95rem;
  font-weight: 700;
  box-shadow: 0 0 28px rgba(6, 182, 212, 0.34);
  transition: transform 0.18s ease, filter 0.18s ease;
}

.x-primary-cta:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}

.x-metrics {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 1.25rem;
}

.x-metric {
  background: rgba(17, 27, 51, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-top-color: rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  padding: 1rem 0.85rem;
  text-align: center;
}

.x-metric-val {
  font-family: 'JetBrains Mono', monospace;
  font-size: 1.55rem;
  font-weight: 700;
  line-height: 1.2;
}

.x-c-emerald { color: #6EE7B7; }
.x-c-cyan { color: #67E8F9; }
.x-c-rose { color: #FDA4AF; }

.x-metric-lbl {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.82rem;
  font-weight: 700;
  color: #F1F5F9;
  margin-top: 0.35rem;
}

.x-metric-sub {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.67rem;
  color: #94A3B8;
  margin-top: 0.18rem;
}

.x-section-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #22D3EE;
  margin: 1.6rem 0 0.75rem;
}

.x-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.x-link-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 10px;
  background: rgba(17, 27, 51, 0.62);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-top-color: rgba(255, 255, 255, 0.18);
  border-radius: 16px;
  padding: 1.1rem 1.2rem;
  text-decoration: none !important;
  color: #F8FAFC !important;
  transition: border-color 0.2s ease, transform 0.2s ease;
}

.x-link-card:hover {
  border-color: rgba(34, 211, 238, 0.48);
  transform: translateY(-2px);
}

.x-badge {
  display: inline-block;
  width: fit-content;
  font-family: 'JetBrains Mono', monospace;
  font-size: 10px;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 9999px;
  border: 1px solid rgba(34, 211, 238, 0.35);
  background: rgba(6, 182, 212, 0.12);
  color: #67E8F9;
}

.x-badge-green {
  border-color: rgba(52, 211, 153, 0.35);
  background: rgba(16, 185, 129, 0.12);
  color: #6EE7B7;
}

.x-badge-rose {
  border-color: rgba(244, 63, 94, 0.35);
  background: rgba(244, 63, 94, 0.12);
  color: #FDA4AF;
}

.x-card-title {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.05rem;
  font-weight: 700;
  color: #F8FAFC;
  margin-top: 2px;
}

.x-card-desc {
  font-size: 0.82rem;
  line-height: 1.48;
  color: #94A3B8;
}

.x-card-go {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  font-weight: 600;
  color: #67E8F9;
}

.x-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-top: 1.4rem;
}

.x-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 0.52rem 1rem;
  border-radius: 9999px;
  background: rgba(17, 27, 51, 0.72);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: #E2E8F0 !important;
  text-decoration: none !important;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11.5px;
  font-weight: 600;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.x-pill:hover {
  border-color: rgba(34, 211, 238, 0.5);
  color: #67E8F9 !important;
}

.x-footer {
  margin-top: 1.8rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px;
  color: #64748B;
}

@media (max-width: 720px) {
  .x-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .x-grid { grid-template-columns: 1fr; }
  .x-portal-card { padding: 1.6rem 1.2rem; }
}
</style>""",
    unsafe_allow_html=True,
)

st.markdown(
    f"""<div class="x-portal-card">
<div class="x-logo-ring">{logo_html}</div>
<div class="x-status"><span class="x-dot"></span>SYSTEM ONLINE &middot; OPEN TO AI &amp; AGENTIC ENGINEER ROLES</div>
<h1 class="x-title">X-ESTAL Nitish &mdash; Nitish Kumar</h1>
<div class="x-tagline">Agentic AI Engineer &mdash; Building Production Multi-Agent &amp; RAG Systems.</div>
<p class="x-sub">
Designing reliable LangGraph workflows, continual learning research, multi-market quant pipelines, and Dockerized AI apps &mdash; backed by real evals and live demos.
Launch the full interactive <strong>X-ESTAL Nitish</strong> portfolio (Neural Topology, Live Trace Simulator, OS-CMS Lab &amp; all 9 Projects) on Vercel.
</p>
<a href="{PORTFOLIO_URL}" target="_blank" rel="noopener noreferrer" class="x-primary-cta">
Open Full Interactive Portfolio (Next.js) &#8599;
</a>
</div>

<div class="x-metrics">
<div class="x-metric">
<div class="x-metric-val x-c-emerald">0.00%</div>
<div class="x-metric-lbl">Forgetting</div>
<div class="x-metric-sub">OS-CMS Phases 1&ndash;3.5</div>
</div>
<div class="x-metric">
<div class="x-metric-val x-c-cyan">95.8%</div>
<div class="x-metric-lbl">RAG Hit Rate</div>
<div class="x-metric-sub">46/48 ArXiv Benchmark</div>
</div>
<div class="x-metric">
<div class="x-metric-val x-c-emerald">6+</div>
<div class="x-metric-lbl">Live AI Apps</div>
<div class="x-metric-sub">Streamlit Cloud Hub</div>
</div>
<div class="x-metric">
<div class="x-metric-val x-c-rose">222+</div>
<div class="x-metric-lbl">Docker Pulls</div>
<div class="x-metric-sub">140 Coding &middot; 82 Alpha</div>
</div>
</div>

<div class="x-section-label">Direct Launch &mdash; Flagship Systems &amp; Research</div>
<div class="x-grid">
<a href="https://xestal-global-alpha.streamlit.app" target="_blank" rel="noopener noreferrer" class="x-link-card">
<div>
<span class="x-badge">LIVE MULTI-MARKET</span>
<div class="x-card-title">Xestal Global Alpha</div>
<div class="x-card-desc">India, US, ETFs &amp; Crypto analytics with dynamic exchange routing, &#36;0 free-first defaults, and purged walk-forward validation.</div>
</div>
<span class="x-card-go">Launch Live App &#8599;</span>
</a>
<a href="https://github.com/XestalNitish/os-cms-continual-learning" target="_blank" rel="noopener noreferrer" class="x-link-card">
<div>
<span class="x-badge x-badge-green">ORIGINAL RESEARCH</span>
<div class="x-card-title">OS-CMS Continual Learning</div>
<div class="x-card-desc">Frozen Spark-X2.6-4B backbone with SHA-256 immutable memory banks: 99.33% P1, 97.33% P2, 100.00% P3.5 zero-token accuracy.</div>
</div>
<span class="x-card-go">Open Research Repo &#8599;</span>
</a>
<a href="https://ultimate-coding-agent-by-x-estal-nitish.streamlit.app" target="_blank" rel="noopener noreferrer" class="x-link-card">
<div>
<span class="x-badge x-badge-rose">DOCKERIZED &middot; 140 PULLS</span>
<div class="x-card-title">Ultimate Coding Agent</div>
<div class="x-card-desc">10-node LangGraph SWE studio pairing deterministic AST repair, _clean_env secret scrubbing, and LangSmith telemetry.</div>
</div>
<span class="x-card-go">Launch Live App &#8599;</span>
</a>
<a href="https://xestal-enterprise-rag-engine-by-x-estal-nitish.streamlit.app" target="_blank" rel="noopener noreferrer" class="x-link-card">
<div>
<span class="x-badge x-badge-green">95.8% HIT RATE</span>
<div class="x-card-title">Enterprise Hybrid RAG Engine</div>
<div class="x-card-desc">50/50 BM25 + ChromaDB MMR retrieval with Hinglish normalization, SSRF IP defenses, and deterministic no_answer gating.</div>
</div>
<span class="x-card-go">Launch Live App &#8599;</span>
</a>
</div>

<div class="x-pills">
<a href="https://github.com/XestalNitish" target="_blank" rel="noopener noreferrer" class="x-pill">GitHub (@XestalNitish) &#8599;</a>
<a href="https://www.linkedin.com/in/nitish-kumar-ai" target="_blank" rel="noopener noreferrer" class="x-pill">LinkedIn &#8599;</a>
<a href="https://hub.docker.com/u/xestalnitish" target="_blank" rel="noopener noreferrer" class="x-pill">Docker Hub &#8599;</a>
<a href="https://share.streamlit.io/user/xestalnitish" target="_blank" rel="noopener noreferrer" class="x-pill">Streamlit Hub &#8599;</a>
<a href="mailto:nkumar22573@gmail.com" class="x-pill">nkumar22573@gmail.com</a>
</div>

<div class="x-footer">
Nitish Kumar &middot; X-ESTAL Nitish &middot; Darbhanga, Bihar, India
</div>""",
    unsafe_allow_html=True,
)
