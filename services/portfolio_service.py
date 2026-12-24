"""
portfolio_service.py
Single-source loader, /llms.txt generator, and HTML assembler for X-ESTAL OS.
Powers both Streamlit Cloud (app.py) and standalone static build (public/index.html).
"""

import base64
import html
import json
from pathlib import Path
from typing import Any, Dict, Optional

ROOT_DIR = Path(__file__).resolve().parent.parent
PORTFOLIO_JSON_PATH = ROOT_DIR / "data" / "portfolio.json"
FRONTEND_DIR = ROOT_DIR / "frontend"
RESUME_ASSET_PATH = ROOT_DIR / "assets" / "Nitish_Kumar_CV.pdf"


def load_portfolio() -> Dict[str, Any]:
    """Loads centralized portfolio data from data/portfolio.json."""
    with open(PORTFOLIO_JSON_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def get_resume_base64() -> str:
    """Returns base64-encoded string of the real resume PDF, or empty string if missing."""
    if RESUME_ASSET_PATH.exists() and RESUME_ASSET_PATH.stat().st_size > 0:
        return base64.b64encode(RESUME_ASSET_PATH.read_bytes()).decode("ascii")
    return ""


def _to_clean_ascii(text: str) -> str:
    """Converts typographic punctuation to clean 7-bit ASCII so raw /llms.txt never mojibakes."""
    replacements = {
        "\u2014": "-",   # em dash
        "\u2013": "-",   # en dash
        "\u00b7": "|",   # middle dot
        "\u00b1": "+/-", # plus-minus
        "\u00d7": "x",   # multiplication sign
        "\u20b9": "INR ", # rupee symbol
        "\u2192": "->",  # arrow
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
    """Generates machine-readable /llms.txt summary for AI recruiter agents."""
    d = data or load_portfolio()
    meta = d["meta"]
    ident = d["identity"]
    links = ident["links"]
    research = d["research"]

    lines = [
        f"# {ident['name']} ({ident['brand']}) — {meta['site_name']}",
        "",
        f"> {ident['headline']}",
        "",
        "## Identity & Contact",
        f"- Name: {ident['name']}",
        f"- Brand: {ident['brand']} / {meta['site_name']} ({meta['version']})",
        f"- Role: {ident['role']}",
        f"- Availability: {ident['availability']}",
        f"- Location: {ident['location']}",
        f"- Primary Email: {ident['email']}",
        f"- Secondary Email: {ident['email_secondary']}",
        f"- GitHub: {links['github']}",
        f"- LinkedIn: {links['linkedin']}",
        f"- Streamlit Hub: {links['streamlit']}",
        f"- Docker Hub: {links['docker']}",
        f"- Instagram (Build-in-Public): {links['instagram']}",
        f"- Portfolio URL: {meta['url']}",
        f"- Resume PDF: {ident['resume']['file_name']} ({ident['resume']['pages']} pages, {ident['resume']['size_label']})",
        "",
        "## Bio",
        ident["bio_full"],
        "",
        "## Original Research",
        f"### {research['title']} [{research['status']}]",
        f"- Repo: {research['repo_url']}",
        f"- Summary: {research['summary']}",
        "- Key Verified Benchmarks (3 seeds [42, 123, 999], Spark-X2.6-4B frozen backbone):",
        "  - Phase 1 (Task-Free Classification, 25 classes): 99.33% accuracy, 0.00% forgetting (vs. Naive SeqLoRA 18.89% / 98.89% forgetting, EWC 26.67% / 89.45% forgetting).",
        "  - Phase 2 (Gen-OS-CMS + 15-Task Overlap): 97.33% generative accuracy, 100.00% 15-task overlap routing, 4.48% of flat-prompt stuffing token budget (+168 vs +3,748 tokens), 0.00% forgetting.",
        "  - Phase 3.5 (Dual-State Weight-OS-CMS): 100.00% zero-prompt-token accuracy (T0–T3), 0 extra prompt tokens, 0.00% forgetting, 100.00% OOD base passthrough.",
        "",
        "## Flagship Production Systems",
    ]

    for p in d["flagships"]:
        lines.append(f"### {p['name']} ({p['badge']})")
        lines.append(f"- Summary: {p['recruiter_summary']}")
        lines.append(f"- Live Demo: {p.get('live_demo_url') or 'N/A'}")
        lines.append(f"- GitHub: {p['github_url']}")
        if p.get("docker_image"):
            lines.append(f"- Docker Hub: {p['docker_url']} (`{p['docker_image']}`)")
        lines.append(f"- Key Metrics: " + " | ".join(f"{m['k']}: {m['v']}" for m in p["metrics"]))
        lines.append(f"- Stack: " + ", ".join(p["stack"]))
        lines.append(f"- Tradeoff: {p['tradeoffs']}")
        lines.append("")

    lines.append("## The Systems Vault")
    for v in d["vault"]:
        demo = f" | Live: {v['demo_url']}" if v.get("demo_url") else ""
        lines.append(f"- **{v['name']}** [{v['category']}]: {v['description']} (GitHub: {v['github_url']}{demo})")
    lines.append("")

    lines.append("## Additional Public Repositories")
    for a in d.get("archive_repos", []):
        lines.append(f"- **{a['name']}** [{a['category']}]: {a['note']} (GitHub: {a['url']})")
    lines.append("")

    lines.append("## Engineering Decisions (DECISIONS.md)")
    for adr in d["decisions"]:
        lines.append(f"- **{adr['code']}: {adr['title']}** — {adr['summary']}")
    lines.append("")

    lines.append("## Core Technical Stack")
    for grp in d.get("skills_matrix", []):
        lines.append(f"- {grp['group']}: " + ", ".join(grp["items"]))

    return _to_clean_ascii("\n".join(lines) + "\n")


def _safe_json_for_script(obj: Any) -> str:
    """Safely serializes JSON for inline <script> blocks (prevents </script> breakout)."""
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
        "email": f"mailto:{ident['email']}",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Patna / Darbhanga, Bihar",
            "addressCountry": "IN",
        },
        "sameAs": [
            links["github"],
            links["linkedin"],
            links["streamlit"],
            links["docker"],
            links["instagram"],
        ],
    }


def build_app_html(
    initial_state: Optional[Dict[str, Any]] = None,
    include_resume_b64: bool = True,
) -> str:
    """Assembles the complete self-contained X-ESTAL OS HTML document."""
    data = load_portfolio()
    meta = data["meta"]
    llms_txt = generate_llms_txt(data)

    template = (FRONTEND_DIR / "template.html").read_text(encoding="utf-8")
    css = (FRONTEND_DIR / "styles.css").read_text(encoding="utf-8")
    js = (FRONTEND_DIR / "app.js").read_text(encoding="utf-8")
    resume_b64 = get_resume_base64() if include_resume_b64 else ""

    replacements = {
        "__SEO_TITLE__": html.escape(meta["title"]),
        "__SEO_DESC__": html.escape(meta["description"]),
        "__SEO_URL__": html.escape(meta["url"]),
        "__SEO_OG_IMAGE__": html.escape(meta["og_image"]),
        "__JSON_LD__": _safe_json_for_script(build_json_ld(data)),
        "__INLINE_CSS__": css,
        "__INLINE_JS__": js,
        "__PORTFOLIO_JSON__": _safe_json_for_script(data),
        "__LLMS_JSON__": _safe_json_for_script(llms_txt),
        "__INITIAL_STATE_JSON__": _safe_json_for_script(initial_state or {}),
        "__RESUME_B64_JSON__": _safe_json_for_script(resume_b64),
    }

    output = template
    for token, val in replacements.items():
        output = output.replace(token, val)
    return output
