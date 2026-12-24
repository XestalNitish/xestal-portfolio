"""
build_static.py
Generates machine-readable /llms.txt endpoints and standalone static bundle:
- llms.txt (repo root)
- public/llms.txt
- static/llms.txt (served by Streamlit at /app/static/llms.txt)
- public/index.html (full SEO/OpenGraph static build for Vercel/Netlify/Pages)
- public/Nitish_Kumar_CV.pdf & static/Nitish_Kumar_CV.pdf
- public/og-preview.svg & static/og-preview.svg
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

    # 1. Generate /llms.txt everywhere AI agents & hosts look
    llms_txt = generate_llms_txt()
    for target in (ROOT / "llms.txt", public_dir / "llms.txt", static_dir / "llms.txt"):
        target.write_text(llms_txt, encoding="utf-8")
        print(f"Wrote {target.relative_to(ROOT)} ({len(llms_txt)} bytes)")

    # 2. Copy verified CV & OG graphic into public/ and static/
    cv_src = ROOT / "assets" / "Nitish_Kumar_CV.pdf"
    if cv_src.exists():
        for dst in (public_dir / "Nitish_Kumar_CV.pdf", static_dir / "Nitish_Kumar_CV.pdf"):
            shutil.copy2(cv_src, dst)
            print(f"Copied {dst.relative_to(ROOT)} ({dst.stat().st_size} bytes)")

    for og_name in ("og-preview.png", "og-preview.svg"):
        og_src = ROOT / "assets" / og_name
        if og_src.exists():
            for dst in (public_dir / og_name, static_dir / og_name):
                shutil.copy2(og_src, dst)
                print(f"Copied {dst.relative_to(ROOT)} ({dst.stat().st_size} bytes)")

    # 3. Generate standalone static HTML build (full <head> SEO + OpenGraph!)
    html_out = build_app_html(initial_state={}, include_resume_b64=True)
    index_path = public_dir / "index.html"
    index_path.write_text(html_out, encoding="utf-8")
    print(f"Built {index_path.relative_to(ROOT)} ({index_path.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
