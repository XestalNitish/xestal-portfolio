"""
app.py — X-ESTAL AI Multi-Page Portfolio (v3.0)
================================================
Streamlit Community Cloud entrypoint for Nitish Kumar (X-ESTAL AI).
Serves the editorial Warm Alabaster multi-page application with custom
X-ESTAL brand logo favicon, query-param deep linking (?route=/research),
static asset serving (/app/static/llms.txt, /app/static/xestal-logo.png),
and raw ?llms=1 crawler fallback.
"""

import urllib.parse
from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

from services.portfolio_service import build_app_html, generate_llms_txt, load_portfolio

ROOT_DIR = Path(__file__).resolve().parent
FAVICON_FILE = ROOT_DIR / "assets" / "xestal-favicon.png"

PORTFOLIO = load_portfolio()
META = PORTFOLIO["meta"]

st.set_page_config(
    page_title=META["title"],
    page_icon=str(FAVICON_FILE) if FAVICON_FILE.exists() else "⚡",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Machine-readable /llms.txt query fallback
query_llms = st.query_params.get("llms", "")
query_view = st.query_params.get("view", "")
if query_llms in ("1", "true", "txt") or query_view in ("llms", "llms.txt"):
    st.markdown(
        """<style>
        html, body, .stApp { background: #F7F6F2; color: #0F172A; }
        #MainMenu, footer, header, [data-testid="stToolbar"], [data-testid="stDecoration"] { display: none !important; }
        </style>""",
        unsafe_allow_html=True,
    )
    st.code(generate_llms_txt(PORTFOLIO), language="markdown")
    st.stop()

# Map URL query params -> multi-page route & lens
ALIAS_TO_ROUTE = {
    "": "/",
    "/": "/",
    "home": "/",
    "/home": "/",
    "research": "/research",
    "/research": "/research",
    "os-cms": "/research",
    "systems": "/systems",
    "/systems": "/systems",
    "projects": "/systems",
    "global-alpha": "/systems/global-alpha",
    "/systems/global-alpha": "/systems/global-alpha",
    "coding-agent": "/systems/ultimate-coding-agent",
    "ultimate-coding-agent": "/systems/ultimate-coding-agent",
    "/systems/ultimate-coding-agent": "/systems/ultimate-coding-agent",
    "rag": "/systems/enterprise-rag",
    "enterprise-rag": "/systems/enterprise-rag",
    "/systems/enterprise-rag": "/systems/enterprise-rag",
    "vault": "/vault",
    "/vault": "/vault",
    "decisions": "/decisions",
    "/decisions": "/decisions",
    "contact": "/decisions",
    "/contact": "/decisions",
}

raw_route = st.query_params.get("route", st.query_params.get("tab", ""))
route_key = urllib.parse.unquote_plus(raw_route).strip().lower() if raw_route else ""
initial_route = ALIAS_TO_ROUTE.get(route_key, "/")

raw_lens = st.query_params.get("lens", st.query_params.get("mode", ""))
initial_lens = raw_lens.strip().lower() if raw_lens.strip().lower() in ("recruiter", "engineer") else ""

raw_cat = st.query_params.get("cat", "")
initial_cat = urllib.parse.unquote_plus(raw_cat).strip() if raw_cat else "All"

initial_state = {
    "route": initial_route,
    "lens": initial_lens,
    "cat": initial_cat,
}

# Remove Streamlit boxy chrome and stretch the app edge-to-edge on Warm Alabaster canvas
st.markdown(
    """<style>
    html, body, .stApp, [data-testid="stAppViewContainer"] {
        color-scheme: light !important;
        margin: 0 !important;
        padding: 0 !important;
        background: #F7F6F2 !important;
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
        background: #F7F6F2 !important;
    }
    </style>""",
    unsafe_allow_html=True,
)

app_html = build_app_html(initial_state=initial_state, include_resume_b64=True)
components.html(app_html, height=900, scrolling=True)
