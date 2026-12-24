"""
test_routes.py
Verifies HTTP 200 responses across X-ESTAL OS Streamlit routes and static endpoints:
- /
- /?mode=engineer
- /?tab=research
- /?tab=global-alpha
- /?tab=coding-agent
- /?tab=rag
- /?tab=vault&cat=Quant%20%26%20Finance
- /?tab=decisions
- /?tab=contact
- /?llms=1
- /app/static/llms.txt (machine-readable /llms.txt via Streamlit static serving)
- /app/static/Nitish_Kumar_CV.pdf (direct PDF asset)
"""

import subprocess
import sys
import time
import urllib.request


def run_route_tests() -> None:
    port = 8507
    cmd = [
        sys.executable, "-m", "streamlit", "run", "app.py",
        "--server.headless", "true",
        "--server.port", str(port),
        "--server.enableCORS", "true",
        "--server.enableStaticServing", "true",
    ]
    proc = subprocess.Popen(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)

    # Wait until server responds
    for _ in range(30):
        try:
            with urllib.request.urlopen(f"http://127.0.0.1:{port}/_stcore/health", timeout=1.5) as r:
                if r.status == 200:
                    break
        except Exception:
            time.sleep(0.4)

    routes = [
        "",
        "?mode=engineer",
        "?tab=research",
        "?tab=global-alpha",
        "?tab=coding-agent",
        "?tab=rag",
        "?tab=vault&cat=Quant%20%26%20Finance",
        "?tab=decisions",
        "?tab=contact",
        "?llms=1",
        "app/static/llms.txt",
        "app/static/Nitish_Kumar_CV.pdf",
    ]

    passed = 0
    try:
        for r in routes:
            url = f"http://127.0.0.1:{port}/{r}"
            req = urllib.request.Request(url, headers={"User-Agent": "Xestal-OS-TestClient"})
            with urllib.request.urlopen(req, timeout=5.0) as resp:
                assert resp.status == 200, f"Route {r} returned {resp.status}"
                body = resp.read()
                if r == "app/static/llms.txt":
                    text = body.decode("utf-8", errors="replace")
                    assert "OS-CMS Continual Learning" in text and "Xestal Global Alpha" in text
                elif r == "app/static/Nitish_Kumar_CV.pdf":
                    assert body.startswith(b"%PDF") and len(body) > 100000
                passed += 1
                print(f"✓ Route '/{r}' -> HTTP 200 OK ({len(body):,} bytes)")
    finally:
        proc.terminate()
        try:
            proc.wait(timeout=3.0)
        except Exception:
            proc.kill()

    print(f"\nALL {passed} X-ESTAL OS ROUTES & STATIC ENDPOINTS VERIFIED!")


if __name__ == "__main__":
    run_route_tests()
