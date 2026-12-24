"""
test_services.py
Automated validation for X-ESTAL AI v3.0 multi-page portfolio:
- Identity, links, uploaded X-ESTAL logo assets & favicon
- Hero showcase (3 live preview systems) & 4 Bento portals
- /research OS-CMS interactive architecture nodes (4) & benchmark charts (3 phases)
- /systems 3 dedicated case study pages (slugs, deterministic vs LLM pipeline nodes)
- /vault 6 exact systems & dynamic category counts
- /decisions ADRs & real PDF resume
- Pure 7-bit ASCII /llms.txt reflecting all routes
- Standalone public/index.html SEO, OpenGraph, Favicon & zero unreplaced tokens
"""

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from services.portfolio_service import build_app_html, generate_llms_txt, load_portfolio
from services.data_service import get_profile, get_category_counts, get_projects_by_category, get_all_projects
from services.resume_service import is_resume_available, get_resume_bytes


def test_identity_and_logo():
    data = load_portfolio()
    ident = data["identity"]
    links = ident["links"]
    assert ident["name"] == "Nitish Kumar"
    assert ident["brand"] == "X-ESTAL AI"
    assert links["github"] == "https://github.com/XestalNitish"
    assert links["linkedin"] == "https://www.linkedin.com/in/nitish-kumar-ai"
    assert links["streamlit"] == "https://share.streamlit.io/user/xestalnitish"
    assert links["docker"] == "https://hub.docker.com/u/xestalnitish"
    assert links["instagram"] == "https://www.instagram.com/x_estal_nitish"

    for rel in (
        "assets/xestal-logo.png",
        "assets/xestal-logo-badge.png",
        "assets/xestal-favicon.png",
        "assets/og-preview.png",
        "public/xestal-logo.png",
        "static/xestal-logo.png",
        "public/og-preview.png",
        "static/og-preview.png",
    ):
        p = ROOT / rel
        assert p.exists() and p.stat().st_size > 5000, f"Missing/tiny image asset: {rel}"
    print("✓ Identity, 5 verified links & custom X-ESTAL logo assets validated")


def test_home_and_research():
    data = load_portfolio()
    assert len(data["hero_showcase"]) == 3
    assert len(data["bento_portals"]) == 4

    r = data["research"]
    assert r["repo_url"] == "https://github.com/XestalNitish/os-cms-continual-learning"
    assert len(r["arch_nodes"]) == 4
    assert set(r["charts"].keys()) == {"phase1", "phase2", "phase35"}
    text = str(r)
    for m in ("99.33", "97.33", "100.0", "0.0"):
        assert m in text, f"Missing OS-CMS metric: {m}"
    print("✓ Home showcase, 4 Bento portals, /research 4-node graph & 3 benchmark charts validated")


def test_flagship_case_studies():
    flagships = load_portfolio()["flagships"]
    assert [f["slug"] for f in flagships] == ["global-alpha", "ultimate-coding-agent", "enterprise-rag"]
    for f in flagships:
        assert len(f["pipeline"]) >= 4
        types = {n["type"] for n in f["pipeline"]}
        assert "deterministic" in types and "llm" in types, f"{f['slug']} missing det/llm split"
        assert f["github_url"].startswith("https://github.com/XestalNitish/")
        assert f["docker_cmd"] and f["failure_modes"] and f["tradeoffs"]
    assert flagships[0]["live_demo_url"] == "https://xestal-global-alpha.streamlit.app"
    assert "ultimate_coding_agent" in flagships[1]["docker_image"]
    assert "95.8%" in str(flagships[2]["outcomes"])
    print("✓ 3 Flagship Case Studies validated (deterministic vs LLM pipelines + demos + Docker)")


def test_vault_and_compat():
    counts = get_category_counts()
    assert counts == {"All": 6, "Quant & Finance": 2, "Agentic AI": 3, "Deep Learning": 1}
    assert len(get_projects_by_category("Deep Learning")) == 1
    assert "92.00%" in get_projects_by_category("Deep Learning")[0]["badge"]
    assert len(get_all_projects()) == 10
    assert get_profile()["email"] == "nkumar22573@gmail.com"
    print(f"✓ /vault 6 systems & dynamic counts validated: {counts}")


def test_decisions_and_resume():
    decisions = load_portfolio()["decisions"]
    assert len(decisions) == 3
    md = (ROOT / "DECISIONS.md").read_text(encoding="utf-8")
    for adr in ("ADR-01", "ADR-02", "ADR-03"):
        assert adr in md
    assert is_resume_available()
    pdf = get_resume_bytes()
    assert pdf is not None and pdf.startswith(b"%PDF") and len(pdf) > 100000
    print(f"✓ /decisions (3 ADRs) & real resume PDF ({len(pdf):,} bytes) validated")


def test_llms_ascii_and_bundle():
    llms = generate_llms_txt()
    assert all(ord(ch) < 128 for ch in llms), "llms.txt contains non-ASCII characters!"
    for route in ("/", "/research", "/systems", "/systems/global-alpha", "/systems/ultimate-coding-agent", "/systems/enterprise-rag", "/vault", "/decisions"):
        assert route in llms, f"llms.txt missing route {route}"

    for rel in ("llms.txt", "public/llms.txt", "static/llms.txt", "public/index.html", "public/Nitish_Kumar_CV.pdf", "static/Nitish_Kumar_CV.pdf"):
        p = ROOT / rel
        assert p.exists() and p.stat().st_size > 0, f"Missing artifact: {rel}"

    built = (ROOT / "public" / "index.html").read_text(encoding="utf-8")
    for tok in (
        'property="og:image"',
        'rel="icon" type="image/png"',
        'data-theme="light"',
        "data:image/png;base64,",
        "window.__XESTAL_LOGO_URI__",
        "application/ld+json",
    ):
        assert tok in built, f"public/index.html missing {tok}"
    for unreplaced in ("__SEO_TITLE__", "__LOGO_BADGE_URI__", "__FAVICON_DATA_URI__", "__INLINE_CSS__", "__INLINE_JS__"):
        assert unreplaced not in built, f"Unreplaced token: {unreplaced}"

    html_deep = build_app_html(initial_state={"route": "/systems/global-alpha", "lens": "engineer"}, include_resume_b64=False)
    assert '"/systems/global-alpha"' in html_deep and '"engineer"' in html_deep
    print(f"✓ Pure ASCII /llms.txt ({len(llms):,} bytes) & public/index.html ({len(built):,} bytes) SEO/Favicon bundle validated")


if __name__ == "__main__":
    test_identity_and_logo()
    test_home_and_research()
    test_flagship_case_studies()
    test_vault_and_compat()
    test_decisions_and_resume()
    test_llms_ascii_and_bundle()
    print("\nALL X-ESTAL AI v3.0 SERVICE & BUILD TESTS PASSED!")
