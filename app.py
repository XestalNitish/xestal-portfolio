"""
app.py — Streamlit Community Cloud Compatibility Portal for X-ESTAL Neural Canvas
==================================================================================
The primary interactive Next.js 15 portfolio (src/app/) deploys to Vercel.
This lightweight Streamlit entrypoint keeps existing Streamlit Community Cloud
deployments healthy with zero dependency errors, rendering a matching Atmospheric
Midnight Cobalt-Glass hub with live demo launchers and verified resume download.
"""

import base64
from pathlib import Path
import streamlit as st

ROOT = Path(__file__).resolve().parent
LOGO_PATH = ROOT / "public" / "xestal-logo-core.png"
RESUME_PATH = ROOT / "public" / "Nitish_Kumar_CV.pdf"

st.set_page_config(
    page_title="X-ESTAL Neural Canvas — Nitish Kumar | AI & Agentic Systems",
    page_icon=str(LOGO_PATH) if LOGO_PATH.exists() else "⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)

logo_b64 = ""
if LOGO_PATH.exists():
    logo_b64 = base64.b64encode(LOGO_PATH.read_bytes()).decode("ascii")

logo_html = (
    f'<img src="data:image/png;base64,{logo_b64}" alt="X-ESTAL Core Logo" '
    'style="width:92px;height:92px;object-fit:contain;filter:drop-shadow(0 0 18px rgba(6,182,212,0.45));" />'
    if logo_b64
    else '<span style="font-size:2rem;">⚡</span>'
)

st.markdown(
    """<style>
    html, body, .stApp {
        background: linear-gradient(155deg, #0B1120 0%, #0E1629 50%, #111A33 100%) !important;
        color: #F8FAFC !important;
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    #MainMenu, header, footer, [data-testid="stToolbar"], [data-testid="stDecoration"], [data-testid="stStatusWidget"] {
        display: none !important;
        visibility: hidden !important;
    }
    .block-container {
        max-width: 1020px !important;
        padding: 2.5rem 1.25rem 4rem !important;
        margin: 0 auto !important;
    }
    .glass-card {
        background: rgba(19, 28, 54, 0.58);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-top-color: rgba(255, 255, 255, 0.18);
        border-radius: 20px;
        padding: 1.75rem;
        box-shadow: 0 20px 55px rgba(2, 6, 23, 0.45);
        margin-bottom: 1.25rem;
    }
    .core-ring {
        width: 118px; height: 118px; border-radius: 999px;
        background: radial-gradient(circle, rgba(19,32,64,0.95) 0%, rgba(10,16,32,0.98) 100%);
        border: 2px solid rgba(6, 182, 212, 0.55);
        box-shadow: 0 0 42px rgba(6, 182, 212, 0.28);
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 1.25rem;
    }
    .pill {
        display: inline-block; padding: 0.25rem 0.7rem; border-radius: 999px;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 0.72rem; font-weight: 600;
        background: rgba(16, 185, 129, 0.14); color: #6EE7B7;
        border: 1px solid rgba(16, 185, 129, 0.35);
    }
    .grid-3 {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 1rem; margin-top: 1rem;
    }
    .sys-card {
        background: rgba(11, 17, 32, 0.65);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 16px; padding: 1.15rem;
    }
    .sys-btn {
        display: inline-block; margin-top: 0.75rem; margin-right: 0.5rem;
        padding: 0.42rem 0.85rem; border-radius: 10px;
        font-size: 0.78rem; font-weight: 600; text-decoration: none !important;
        background: rgba(6, 182, 212, 0.18); color: #67E8F9 !important;
        border: 1px solid rgba(6, 182, 212, 0.4);
    }
    .sys-btn.alt {
        background: rgba(255, 255, 255, 0.06); color: #E2E8F0 !important;
        border-color: rgba(255, 255, 255, 0.16);
    }
    </style>""",
    unsafe_allow_html=True,
)

st.markdown(
    f"""<div class="glass-card" style="text-align:center;">
<div class="core-ring">{logo_html}</div>
<div class="pill">● SYSTEM ONLINE · OPEN TO AI ENGINEER ROLES</div>
<h1 style="font-size:2.35rem;font-weight:800;margin:0.85rem 0 0.4rem;color:#F8FAFC;">Nitish Kumar — X-ESTAL AI</h1>
<p style="color:#CBD5E1;max-width:680px;margin:0 auto 1rem;font-size:1rem;line-height:1.6;">
Architecting Agentic AI &amp; Zero-Forgetting Systems. Full interactive <strong>X-ESTAL Neural Canvas</strong> (Next.js 15 + Framer Motion) lives in this repository and deploys via Vercel.
</p>
<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.5rem;">
<a class="sys-btn" href="https://github.com/XestalNitish" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
<a class="sys-btn alt" href="https://www.linkedin.com/in/nitish-kumar-ai" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
<a class="sys-btn alt" href="https://hub.docker.com/u/xestalnitish" target="_blank" rel="noopener noreferrer">Docker Hub ↗</a>
<a class="sys-btn alt" href="https://share.streamlit.io/user/xestalnitish" target="_blank" rel="noopener noreferrer">Streamlit Hub ↗</a>
<a class="sys-btn alt" href="https://www.instagram.com/x_estal_nitish" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
</div>
</div>""",
    unsafe_allow_html=True,
)

st.markdown(
    """<div class="glass-card">
<div style="font-family:monospace;font-size:0.74rem;color:#22D3EE;letter-spacing:0.1em;text-transform:uppercase;">Live Deployed Systems &amp; Research</div>
<div class="grid-3">
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;">0.00% Forgetting</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">OS-CMS Continual Learning</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">Frozen Spark-X2.6-4B · P1 99.33% · P2 97.33% · P3.5 100.00% zero-token accuracy.</p>
<a class="sys-btn" href="https://github.com/XestalNitish/os-cms-continual-learning" target="_blank" rel="noopener noreferrer">Research Repo ↗</a>
</div>
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;color:#67E8F9;border-color:rgba(6,182,212,0.4);background:rgba(6,182,212,0.14);">Live Multi-Market</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">Xestal Global Alpha</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">India, US, ETFs &amp; Crypto · $0 free-first · Purged WF-CV · Docker (82 pulls).</p>
<a class="sys-btn" href="https://xestal-global-alpha.streamlit.app" target="_blank" rel="noopener noreferrer">Launch App ↗</a>
<a class="sys-btn alt" href="https://github.com/XestalNitish/xestal-global-alpha" target="_blank" rel="noopener noreferrer">Repo ↗</a>
</div>
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;color:#FDA4AF;border-color:rgba(244,63,94,0.4);background:rgba(244,63,94,0.14);">Docker (140 pulls)</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">Ultimate Coding Agent</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">10-node LangGraph · AST repair · _clean_env scrubbing · LangSmith tracing.</p>
<a class="sys-btn" href="https://ultimate-coding-agent-by-x-estal-nitish.streamlit.app" target="_blank" rel="noopener noreferrer">Launch App ↗</a>
<a class="sys-btn alt" href="https://github.com/XestalNitish/ultimate-coding-agent" target="_blank" rel="noopener noreferrer">Repo ↗</a>
</div>
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;">95.8% Hit Rate</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">Enterprise RAG Engine</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">50/50 BM25 + Chroma MMR · 46/48 arXiv recall · 5/5 OOS refusal.</p>
<a class="sys-btn" href="https://xestal-enterprise-rag-engine-by-x-estal-nitish.streamlit.app" target="_blank" rel="noopener noreferrer">Launch App ↗</a>
<a class="sys-btn alt" href="https://github.com/XestalNitish/xestal-enterprise-rag-engine" target="_blank" rel="noopener noreferrer">Repo ↗</a>
</div>
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;color:#FDA4AF;border-color:rgba(244,63,94,0.4);background:rgba(244,63,94,0.14);">92.00% Test Acc</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">Brain Tumor Classifier</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">TensorFlow + ONNX (~1 MB) across 1,600 MRI scans.</p>
<a class="sys-btn" href="https://brain-tumor-classifier-by-x-estal-nitish.streamlit.app" target="_blank" rel="noopener noreferrer">Launch App ↗</a>
</div>
<div class="sys-card">
<div class="pill" style="font-size:0.65rem;color:#67E8F9;border-color:rgba(6,182,212,0.4);background:rgba(6,182,212,0.14);">Research</div>
<h3 style="margin:0.6rem 0 0.3rem;color:#F8FAFC;">Research Agent</h3>
<p style="color:#94A3B8;font-size:0.84rem;margin:0;">Autonomous LangGraph web &amp; academic synthesis studio.</p>
<a class="sys-btn" href="https://xestal-research-agent-by-x-estal-nitish.streamlit.app/" target="_blank" rel="noopener noreferrer">Launch App ↗</a>
</div>
</div>
</div>""",
    unsafe_allow_html=True,
)

c1, c2 = st.columns([1, 2])
with c1:
    if RESUME_PATH.exists():
        st.download_button(
            "Download Resume (Nitish_Kumar_CV.pdf) ↓",
            data=RESUME_PATH.read_bytes(),
            file_name="Nitish_Kumar_CV.pdf",
            mime="application/pdf",
            use_container_width=True,
        )
with c2:
    st.markdown(
        '<div style="padding:0.55rem 0;color:#94A3B8;font-family:monospace;font-size:0.82rem;">'
        'Contact: <a href="mailto:nkumar22573@gmail.com" style="color:#67E8F9;">nkumar22573@gmail.com</a>'
        ' · Alt: <a href="mailto:estalnitish@gmail.com" style="color:#CBD5E1;">estalnitish@gmail.com</a></div>',
        unsafe_allow_html=True,
    )
