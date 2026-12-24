"""
test_services.py
Automated validation for X-ESTAL OS:
- Centralized data/portfolio.json schema & identity/links
- OS-CMS research metrics (Phases 1-3.5)
- Top 3 flagship production systems & verified URLs/Docker commands
- Systems Vault 6 projects & category counts
- Engineering Decisions (DECISIONS.md + JSON sync)
- /llms.txt endpoints (root, public, static)
- Standalone public/index.html SEO / OpenGraph metadata
- Real PDF resume asset (Nitish_Kumar_CV.pdf)
- Backwards-compatible data_service helpers
"""

import os
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from services.portfolio_service import build_app_html, generate_llms_txt, load_portfolio
from services.data_service import get_profile, get_category_counts, get_projects_by_category
from services.resume_service import is_resume_available, get_resume_bytes


def test_identity_and_links():
    data = load_portfolio()
    ident = data["identity"]
    links = ident["links"]
    assert ident["name"] == "Nitish Kumar"
    assert ident["brand"] == "X-ESTAL AI"
    assert ident["email"] == "nkumar22573@gmail.com"
    assert ident["email_secondary"] == "estalnitish@gmail.com"
    assert links["github"] == "https://github.com/XestalNitish"
    assert links["linkedin"] == "https://www.linkedin.com/in/nitish-kumar-ai"
    assert links["streamlit"] == "https://share.streamlit.io/user/xestalnitish"
    assert links["docker"] == "https://hub.docker.com/u/xestalnitish"
    assert links["instagram"] == "https://www.instagram.com/x_estal_nitish"
    print("✓ Identity and all 5 verified external links validated")


def test_research_spotlight():
    r = load_portfolio()["research"]
    assert r["badge"] == "ORIGINAL RESEARCH"
    assert r["title"] == "OS-CMS Continual Learning"
    assert r["repo_url"] == "https://github.com/XestalNitish/os-cms-continual-learning"
    for tab_key in ("problem", "architecture", "benchmarks", "code"):
        assert tab_key in r["tabs"], f"Missing research tab: {tab_key}"
    joined = str(r)
    for metric in ("99.33%", "97.33%", "100.00%", "0.00%"):
        assert metric in joined, f"Missing OS-CMS benchmark metric: {metric}"
    print("✓ OS-CMS Continual Learning research tabs and Phases 1–3.5 metrics validated")


def test_flagships():
    flagships = load_portfolio()["flagships"]
    assert len(flagships) == 3
    ids = [f["id"] for f in flagships]
    assert ids == ["global-alpha", "coding-agent", "rag"]

    ga = flagships[0]
    assert ga["live_demo_url"] == "https://xestal-global-alpha.streamlit.app"
    assert ga["github_url"] == "https://github.com/XestalNitish/xestal-global-alpha"

    uca = flagships[1]
    assert "ultimate_coding_agent" in (uca.get("docker_image") or "")

    rag = flagships[2]
    assert "95.8%" in str(rag["metrics"])
    assert "5/5" in str(rag["metrics"])

    for f in flagships:
        for req in ("overview", "architecture_summary", "metrics", "stack", "failure_modes", "tradeoffs", "docker_cmd"):
            assert f.get(req), f"Flagship {f['id']} missing {req}"
    print("✓ Top 3 Flagship Production Systems validated (overview, arch, metrics, Docker, tradeoffs)")


def test_vault_and_filters():
    data = load_portfolio()
    vault = data["vault"]
    assert len(vault) == 6
    expected_names = {
        "hengseng-sentiment-agent",
        "xestal-research-agent",
        "invoice-processing-agent",
        "code-dev-agent",
        "Brain Tumor Classifier",
        "Bitcoin Close Price Predictor",
    }
    assert {v["name"] for v in vault} == expected_names
    counts = get_category_counts()
    assert counts == {"All": 6, "Quant & Finance": 2, "Agentic AI": 3, "Deep Learning": 1}, f"Unexpected counts: {counts}"
    assert len(get_projects_by_category("Quant & Finance")) == 2
    assert len(get_projects_by_category("Agentic AI")) == 3
    assert len(get_projects_by_category("Deep Learning")) == 1
    assert len(get_projects_by_category("All")) == 6
    print(f"✓ Systems Vault validated with dynamic counts: {counts}")


def test_decisions_and_resume():
    decisions = load_portfolio()["decisions"]
    assert len(decisions) == 3
    decisions_md = (ROOT / "DECISIONS.md").read_text(encoding="utf-8")
    for adr in ("ADR-01", "ADR-02", "ADR-03"):
        assert adr in decisions_md, f"DECISIONS.md missing {adr}"

    assert is_resume_available(), "assets/Nitish_Kumar_CV.pdf missing"
    pdf = get_resume_bytes()
    assert pdf is not None and len(pdf) > 100000 and pdf.startswith(b"%PDF")
    print(f"✓ DECISIONS.md (3 ADRs) & real resume PDF ({len(pdf):,} bytes) validated")


def test_llms_and_static_bundle():
    llms = generate_llms_txt()
    for token in ("Nitish Kumar", "OS-CMS", "Xestal Global Alpha", "Ultimate Coding Agent", "Enterprise RAG", "99.33%", "100.00%"):
        assert token in llms, f"llms.txt missing {token}"

    for rel in ("llms.txt", "public/llms.txt", "static/llms.txt", "public/index.html", "public/Nitish_Kumar_CV.pdf", "static/Nitish_Kumar_CV.pdf"):
        p = ROOT / rel
        assert p.exists() and p.stat().st_size > 0, f"Missing built artifact: {rel}"

    built = (ROOT / "public" / "index.html").read_text(encoding="utf-8")
    for tag in (
        'property="og:title"',
        'property="og:description"',
        'property="og:image"',
        'name="twitter:card"',
        'application/ld+json',
        "window.__XESTAL_DATA__",
        "window.__XESTAL_LLMS_TXT__",
        "Ctrl+K",
        "ask-xestal",
    ):
        assert tag in built, f"public/index.html missing {tag}"
    assert "__SEO_TITLE__" not in built and "__INLINE_JS__" not in built, "Unreplaced template tokens remain!"
    assert "</script>" not in built.split("window.__XESTAL_DATA__ = ")[1].split("window.__XESTAL_LLMS_TXT__")[0]
    print(f"✓ /llms.txt endpoints & public/index.html ({len(built):,} bytes) SEO/OG bundle validated")


def test_backwards_compat():
    profile = get_profile()
    assert profile["email"] == "nkumar22573@gmail.com"
    html_doc = build_app_html(initial_state={"mode": "engineer", "section": "research"}, include_resume_b64=False)
    assert '"mode": "engineer"' in html_doc
    print("✓ Backwards-compatible data_service & deep-link state injection validated")


if __name__ == "__main__":
    test_identity_and_links()
    test_research_spotlight()
    test_flagships()
    test_vault_and_filters()
    test_decisions_and_resume()
    test_llms_and_static_bundle()
    test_backwards_compat()
    print("\nALL X-ESTAL OS SERVICE & BUILD TESTS PASSED!")
