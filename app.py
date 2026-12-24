"""
app.py — X-ESTAL OS: Interactive AI Systems Control Plane
=========================================================
Streamlit Community Cloud entrypoint for Nitish Kumar (X-ESTAL AI).
Renders the full-viewport zero-latency X-ESTAL OS frontend (HTML5/CSS3/JS/SVG)
hydrated directly from centralized data/portfolio.json, while keeping 100%
Streamlit Cloud compatibility, static /app/static/llms.txt serving, and
raw ?llms=1 crawler support.
"""

import urllib.parse
import streamlit as st
import streamlit.components.v1 as components

from services.portfolio_service import build_app_html, generate_llms_txt, load_portfolio

# 1. Load metadata & configure Streamlit page
PORTFOLIO = load_portfolio()
META = PORTFOLIO["meta"]

st.set_page_config(
    page_title=META["title"],
    page_icon="⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# 2. Machine-readable /llms.txt query fallback (also served statically at /app/static/llms.txt)
query_llms = st.query_params.get("llms", "")
query_view = st.query_params.get("view", "")
if query_llms in ("1", "true", "txt") or query_view in ("llms", "llms.txt"):
    st.markdown(
        """<style>
        html, body, .stApp { background: #09090B; color: #FAFAFA; }
        #MainMenu, footer, header, [data-testid="stToolbar"], [data-testid="stDecoration"] { display: none !important; }
        </style>""",
        unsafe_allow_html=True,
    )
    st.code(generate_llms_txt(PORTFOLIO), language="markdown")
    st.stop()

# 3. Map URL query params -> initial OS state
TAB_TO_SECTION = {
    "home": "top",
    "research": "research",
    "os-cms": "research",
    "systems": "systems",
    "projects": "systems",
    "global-alpha": "global-alpha",
    "coding-agent": "coding-agent",
    "rag": "rag",
    "vault": "vault",
    "decisions": "decisions",
    "case_studies": "decisions",
    "skills": "decisions",
    "about": "contact",
    "contact": "contact",
}

raw_tab = st.query_params.get("section", st.query_params.get("tab", ""))
tab_key = urllib.parse.unquote_plus(raw_tab).strip().lower() if raw_tab else ""
initial_section = TAB_TO_SECTION.get(tab_key, "")

raw_mode = st.query_params.get("mode", "")
initial_mode = raw_mode.strip().lower() if raw_mode.strip().lower() in ("recruiter", "engineer") else ""

raw_cat = st.query_params.get("cat", "")
initial_cat = urllib.parse.unquote_plus(raw_cat).strip() if raw_cat else "All"

initial_state = {
    "section": initial_section,
    "mode": initial_mode,
    "cat": initial_cat,
}

# 4. Strip Streamlit chrome & stretch the X-ESTAL OS iframe edge-to-edge (100vw x 100dvh)
st.markdown(
    """<style>
    html, body, .stApp, [data-testid="stAppViewContainer"] {
        color-scheme: dark !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #09090B !important;
        overflow: hidden !important;
        height: 100vh !important;
        height: 100dvh !important;
    }
    #MainMenu,
    header,
    footer,
    .stDeployButton,
    [data-testid="stToolbar"],
    [data-testid="stDecoration"],
    [data-testid="stStatusWidget"],
    [data-testid="stHeader"] {
        display: none !important;
        visibility: hidden !important;
    }
    .block-container,
    [data-testid="stMainBlockContainer"] {
        margin: 0 !important;
        padding: 0 !important;
        max-width: 100vw !important;
        width: 100vw !important;
    }
    .stApp iframe {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        bottom: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        height: 100dvh !important;
        border: none !important;
        margin: 0 !important;
        padding: 0 !important;
        z-index: 999999 !important;
        background: #09090B !important;
    }
    </style>""",
    unsafe_allow_html=True,
)

# 5. Render self-contained interactive X-ESTAL OS control plane
app_html = build_app_html(initial_state=initial_state, include_resume_b64=True)
components.html(app_html, height=900, scrolling=True)
