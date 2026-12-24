"""
portfolio_service.py
Single-source loader, /llms.txt generator, and HTML bundler for X-ESTAL AI (v3.0).
Embeds optimized X-ESTAL brand logo + favicon, builds both Streamlit Cloud (app.py)
and standalone static output (public/index.html).
"""

import base64
import html
import json
from pathlib import Path
from typing import Any, Dict, Optional

ROOT_DIR = Path(__file__).resolve().parent.parent
PORTFOLIO_JSON_PATH = ROOT_DIR / "data" / "portfolio.json"
FRONTEND_DIR = ROOT_DIR / "frontend"
ASSETS_DIR = ROOT_DIR / "assets"
RESUME_ASSET_PATH = ASSETS_DIR / "Nitish_Kumar_CV.pdf"
LOGO_BADGE_PATH = ASSETS_DIR / "xestal-logo-badge.png"
FAVICON_PATH = ASSETS_DIR / "xestal-favicon.png"


def load_portfolio() -> Dict[str, Any]:
    with open(PORTFOLIO_JSON_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def _img_data_uri(path: Path) -> str:
    if path.exists() and path.stat().st_size > 0:
        b64 = base64.b64encode(path.read_bytes()).decode("ascii")
        return f"data:image/png;base64,{b64}"
    return ""


def get_resume_base64() -> str:
    if RESUME_ASSET_PATH.exists() and RESUME_ASSET_PATH.stat().st_size > 0:
        return base64.b64encode(RESUME_ASSET_PATH.read_bytes()).decode("ascii")
    return ""


def _to_clean_ascii(text: str) -> str:
    """Converts typographic punctuation to pure 7-bit ASCII so raw /llms.txt never mojibakes."""
    replacements = {
        "\u2014": "-",
        "\u2013": "-",
        "\u00b7": "|",
        "\u00b1": "+/-",
        "\u00d7": "x",
        "\u20b9": "INR ",
        "\u2192": "->",
        "\u2264": "<=",
        "\u2265": ">=",
        "\u03c3": "sigma",
        "\u03bb": "lambda",
        "\u0394": "delta-",
        "\u03bc": "mu",
        "\u2019": "'",
        "\u201c": '"',
        "\u201d": '"',
    }
    for src, dst in replacements.items():
        text = text.replace(src, dst)
    return text.encode("ascii", errors="ignore").decode("ascii")


def generate_llms_txt(data: Optional[Dict[str, Any]] = None) -> str:
    """Generates clean ASCII /llms.txt reflecting all multi-page routes & benchmarks."""
    d = data or load_portfolio()
    meta = d["meta"]
    ident = d["identity"]
    links = ident["links"]
    r = d["research"]

    lines = [
        f"# {ident['name']} ({ident['brand']}) - Multi-Page AI Portfolio ({meta['version']})",
        "",
        f"> {ident['headline']}",
        "",
        "## Routes",
        "- `/` Home (Split Hero + Interactive Architecture Preview + 4 Bento Portals)",
        "- `/research` OS-CMS Continual Learning Research Lab (Interactive node graph + benchmark charts)",
        "- `/systems` Flagship Systems Directory (Top 3 Case Studies)",
        "- `/systems/global-alpha` Case Study: Xestal Global Alpha",
        "- `/systems/ultimate-coding-agent` Case Study: Ultimate Coding Agent",
        "- `/systems/enterprise-rag` Case Study: Xestal Enterprise RAG Engine",
        "- `/vault` Interactive Systems Vault (Filterable, searchable 6-project lab archive)",
        "- `/decisions` Engineering Playbook (DECISIONS.md ADRs) & Fast-Track Contact",
        "",
        "## Identity & Contact",
        f"- Name: {ident['name']}",
        f"- Brand: {ident['brand']} ({meta['version']})",
        f"- Role: {ident['role']}",
        f"- Availability: {ident['availability']}",
        f"- Location: {ident['location']}",
        f"- Primary Email: {ident['email']}",
        f"- Secondary Email: {ident['email_secondary']}",
        f"- GitHub: {links['github']}",
        f"- LinkedIn: {links['linkedin']}",
        f"- Streamlit Hub: {links['streamlit']}",
        f"- Docker Hub: {links['docker']}",
        f"- Instagram: {links['instagram']}",
        f"- Resume PDF: {ident['resume']['file_name']} ({ident['resume']['pages']} pages, {ident['resume']['size_label']})",
        "",
        "## Original Research: OS-CMS Continual Learning",
        f"- Route: /research | Repo: {r['repo_url']}",
        f"- Summary: {r['subtitle']}",
        "- Phase 1 (Task-Free Classification, 25 classes, 3 seeds): 99.33% accuracy | 0.00% forgetting (vs. SeqLoRA 18.89% / 98.89% forgetting, EWC 26.67% / 89.45% forgetting).",
        "- Phase 2 (Gen-OS-CMS + 15-Task Overlap): 97.33% generative accuracy | 100.00% 15-task overlap routing | 4.48% of flat-prompt stuffing token cost.",
        "- Phase 3.5 (Dual-State Weight-OS-CMS): 100.00% zero-prompt-token accuracy (T0-T3) | 0 extra prompt tokens | 0.00% forgetting | 100.00% OOD base passthrough.",
        "",
        "## Flagship Production Systems",
    ]

    for f in d["flagships"]:
        lines.append(f"### {f['name']} (/systems/{f['slug']})")
        lines.append(f"- Summary: {f['executive_impact']}")
        lines.append(f"- Live Demo: {f.get('live_demo_url') or 'N/A'}")
        lines.append(f"- GitHub: {f['github_url']}")
        if f.get("docker_image"):
            lines.append(f"- Docker Hub: {f['docker_url']} ({f['docker_image']})")
        lines.append("- Key Metrics: " + " | ".join(f"{o['l']}: {o['v']}" for o in f["outcomes"]))
        lines.append("- Stack: " + ", ".join(f["stack"]))
        lines.append("")

    lines.append("## Systems Vault (/vault)")
    for v in d["vault"]:
        demo = f" | Live: {v['demo_url']}" if v.get("demo_url") else ""
        lines.append(f"- {v['name']} [{v['category']}]: {v['description']} ({v['metrics']} | GitHub: {v['github_url']}{demo})")
    lines.append("")

    lines.append("## Additional Public Repositories")
    for a in d.get("archive_repos", []):
        lines.append(f"- {a['name']} [{a['category']}]: {a['note']} (GitHub: {a['url']})")
    lines.append("")

    lines.append("## Engineering Decisions (/decisions | DECISIONS.md)")
    for adr in d["decisions"]:
        lines.append(f"- {adr['code']}: {adr['title']} - {adr['summary']}")

    return _to_clean_ascii("\n".join(lines) + "\n")


def _safe_json_for_script(obj: Any) -> str:
    return json.dumps(obj, ensure_ascii=False).replace("</", "<\\/")


def build_json_ld(data: Dict[str, Any]) -> Dict[str, Any]:
    ident = data["identity"]
    links = ident["links"]
    return {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": ident["name"],
        "alternateName": ident["brand"],
        "jobTitle": ident["role"],
        "description": data["meta"]["description"],
        "url": data["meta"]["url"],
        "image": data["meta"]["og_image"],
        "email": f"mailto:{ident['email']}",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Patna / Darbhanga, Bihar",
            "addressCountry": "IN",
        },
        "sameAs": list(links.values()),
    }


def build_app_html(
    initial_state: Optional[Dict[str, Any]] = None,
    include_resume_b64: bool = True,
) -> str:
    data = load_portfolio()
    meta = data["meta"]
    llms_txt = generate_llms_txt(data)

    template = (FRONTEND_DIR / "template.html").read_text(encoding="utf-8")
    css = (FRONTEND_DIR / "styles.css").read_text(encoding="utf-8")
    js = (FRONTEND_DIR / "app.js").read_text(encoding="utf-8")
    resume_b64 = get_resume_base64() if include_resume_b64 else ""
    logo_uri = _img_data_uri(LOGO_BADGE_PATH)
    fav_uri = _img_data_uri(FAVICON_PATH) or logo_uri

    replacements = {
        "__SEO_TITLE__": html.escape(meta["title"]),
        "__SEO_DESC__": html.escape(meta["description"]),
        "__SEO_URL__": html.escape(meta["url"]),
        "__SEO_OG_IMAGE__": html.escape(meta["og_image"]),
        "__FAVICON_DATA_URI__": fav_uri,
        "__LOGO_BADGE_URI__": logo_uri,
        "__JSON_LD__": _safe_json_for_script(build_json_ld(data)),
        "__INLINE_CSS__": css,
        "__INLINE_JS__": js,
        "__PORTFOLIO_JSON__": _safe_json_for_script(data),
        "__LLMS_JSON__": _safe_json_for_script(llms_txt),
        "__INITIAL_STATE_JSON__": _safe_json_for_script(initial_state or {}),
        "__RESUME_B64_JSON__": _safe_json_for_script(resume_b64),
        "__LOGO_BADGE_JSON__": _safe_json_for_script(logo_uri),
    }

    output = template
    for token, val in replacements.items():
        output = output.replace(token, val)
    return output
