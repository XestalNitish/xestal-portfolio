"""
build_static.py
Builds standalone static bundle + Streamlit static files for X-ESTAL AI (v3.0):
- llms.txt, public/llms.txt, static/llms.txt
- public/xestal-logo.png, static/xestal-logo.png (plus favicon & badge)
- public/og-preview.png, static/og-preview.png
- public/Nitish_Kumar_CV.pdf, static/Nitish_Kumar_CV.pdf
- public/index.html (full <head> SEO, OpenGraph, Favicon)
"""

import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from services.portfolio_service import build_app_html, generate_llms_txt


def main() -> None:
    public_dir = ROOT / "public"
    static_dir = ROOT / "static"
    public_dir.mkdir(exist_ok=True)
    static_dir.mkdir(exist_ok=True)

    # 1. Pure 7-bit ASCII /llms.txt
    llms_txt = generate_llms_txt()
    for target in (ROOT / "llms.txt", public_dir / "llms.txt", static_dir / "llms.txt"):
        target.write_text(llms_txt, encoding="utf-8")
        print(f"Wrote {target.relative_to(ROOT)} ({len(llms_txt)} bytes)")

    # 2. Copy static assets (logo, favicon, CV, OG preview)
    asset_names = [
        "Nitish_Kumar_CV.pdf",
        "xestal-logo.png",
        "xestal-logo-badge.png",
        "xestal-favicon.png",
        "og-preview.png",
    ]
    for name in asset_names:
        src = ROOT / "assets" / name
        if src.exists():
            for dst in (public_dir / name, static_dir / name):
                shutil.copy2(src, dst)
                print(f"Copied {dst.relative_to(ROOT)} ({dst.stat().st_size} bytes)")

    # 3. Compile standalone static HTML (Vercel / Netlify / GitHub Pages ready)
    html_out = build_app_html(initial_state={}, include_resume_b64=True)
    index_path = public_dir / "index.html"
    index_path.write_text(html_out, encoding="utf-8")
    print(f"Built {index_path.relative_to(ROOT)} ({index_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
