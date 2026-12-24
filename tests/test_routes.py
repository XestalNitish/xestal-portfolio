"""
test_routes.py
HTTP 200 checks across all v3.0 multi-page routes & Streamlit static assets.
"""

import subprocess
import sys
import time
import urllib.request


def run_route_tests() -> None:
    port = 8508
    cmd = [
        sys.executable, "-m", "streamlit", "run", "app.py",
        "--server.headless", "true",
        "--server.port", str(port),
        "--server.enableCORS", "true",
        "--server.enableStaticServing", "true",
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

    for _ in range(30):
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/_stcore/health", timeout=1.5) as r:
                if r.status == 200:
                    break
        except Exception:
            time.sleep(0.4)

    routes = [
        "",
        "?route=/research",
        "?route=/systems",
        "?route=/systems/global-alpha&lens=engineer",
        "?route=/systems/ultimate-coding-agent",
        "?route=/systems/enterprise-rag",
        "?route=/vault&cat=Quant%20%26%20Finance",
        "?route=/decisions",
        "?llms=1",
        "app/static/llms.txt",
        "app/static/xestal-logo.png",
        "app/static/og-preview.png",
        "app/static/Nitish_Kumar_CV.pdf",
    ]

    passed = 0
    try:
        for r in routes:
            url = f"http://127.0.0.1:{port}/{r}"
            req = urllib.request.Request(url, headers={"User-Agent": "Xestal-v3-Test"})
            with urllib.request.urlopen(req, timeout=5.0) as resp:
                assert resp.status == 200, f"Route {r} returned {resp.status}"
                body = resp.read()
                if r == "app/static/llms.txt":
                    assert all(b < 128 for b in body), "Non-ASCII byte in /app/static/llms.txt!"
                elif r.endswith(".png"):
                    assert body[:8] == b"\x89PNG\r\n\x1a\n"
                elif r.endswith(".pdf"):
                    assert body.startswith(b"%PDF")
                passed += 1
                print(f"✓ Route '/{r}' -> HTTP 200 OK ({len(body):,} bytes)")
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=3.0)
        except Exception:
            proc.kill()

    print(f"\nALL {passed} X-ESTAL AI v3.0 ROUTES & STATIC ASSETS VERIFIED!")


if __name__ == "__main__":
    run_route_tests()
