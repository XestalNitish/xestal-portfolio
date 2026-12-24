"""
app.py — Streamlit Community Cloud Full-Viewport Mirror of X-ESTAL Nitish
=========================================================================
Renders the exact Atmospheric Midnight Cobalt-Glass "X-ESTAL Nitish"
experience (Living Neural Topology, Live Agent Trace Simulator, Floating
Bottom Dock, Research Lab, Flagship Case Studies, Vault Drawer, Contact &
Ctrl+K Command Palette) edge-to-edge on Streamlit Community Cloud so it
looks identical to the local Next.js 15 app.
"""

import base64
import json
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

LEGACY_DIR = Path(__file__).resolve().parent
REPO_ROOT = LEGACY_DIR.parent
LOGO_PATH = REPO_ROOT / "public" / "xestal-logo-core.png"
RESUME_PATH = REPO_ROOT / "public" / "Nitish_Kumar_CV.pdf"
HTML_PATH = LEGACY_DIR / "streamlit_portal.html"

st.set_page_config(
    page_title="X-ESTAL Nitish — Nitish Kumar | AI & Agentic Systems",
    page_icon=str(LOGO_PATH) if LOGO_PATH.exists() else "⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown(
    """<style>
    html, body, .stApp, [data-testid="stAppViewContainer"] {
        color-scheme: dark !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #0B1120 !important;
        overflow: hidden !important;
        height: 100vh !important;
        height: 100dvh !important;
    }
    #MainMenu, header, footer, .stDeployButton,
    [data-testid="stToolbar"], [data-testid="stDecoration"],
    [data-testid="stStatusWidget"], [data-testid="stHeader"] {
        display: none !important;
        visibility: hidden !important;
    }
    .block-container, [data-testid="stMainBlockContainer"] {
        margin: 0 !important;
        padding: 0 !important;
        max-width: 100vw !important;
        width: 100vw !important;
    }
    .stApp iframe {
        position: fixed !important;
        inset: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        height: 100dvh !important;
        border: none !important;
        margin: 0 !important;
        padding: 0 !important;
        z-index: 999999 !important;
        background: #0B1120 !important;
    }
    </style>""",
    unsafe_allow_html=True,
)

logo_uri = (
    f"data:image/png;base64,{base64.b64encode(LOGO_PATH.read_bytes()).decode('ascii')}"
    if LOGO_PATH.exists()
    else ""
)
resume_b64 = (
    base64.b64encode(RESUME_PATH.read_bytes()).decode("ascii")
    if RESUME_PATH.exists()
    else ""
)

template = HTML_PATH.read_text(encoding="utf-8")
rendered = (
    template.replace("__LOGO_URI_JSON__", json.dumps(logo_uri))
    .replace("__RESUME_B64_JSON__", json.dumps(resume_b64))
)

components.html(rendered, height=900, scrolling=True)
