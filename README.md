# X-ESTAL OS — AI & Agentic Systems Control Plane

Interactive dark-mode **AI Systems Control Plane** portfolio for **Nitish Kumar (`X-ESTAL AI`)** — featuring original continual learning research (`OS-CMS`), multi-market AI analytics (`Xestal Global Alpha`), Dockerized multi-agent engineering (`Ultimate Coding Agent`), benchmarked Hybrid RAG (`Xestal Enterprise RAG Engine`), a filterable Systems Vault, and real architectural decision records (`DECISIONS.md`).

---

## Key Features

- **Dark-Mode Engineering Control Room Aesthetic:** Obsidian (`#09090B`), card surfaces (`#111114`), crisp 1px borders (`#27272A`), electric cyan (`#06B6D4`), emerald (`#10B981`), `Space Grotesk` / `Inter` / `JetBrains Mono`.
- **Recruiter vs. Engineer Mode Toggle (Top Navbar):**
  - *Recruiter Mode (Default):* Crisp impact summaries, prominent live demo buttons, 1-click resume download & contact actions.
  - *Engineer Mode:* Reveals inline SVG architecture diagrams, Docker run commands, verified benchmarks, failure modes, and engineering tradeoffs across every system.
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Keyboard-accessible launcher to jump to any section, toggle lens mode, copy emails/Docker commands, download the PDF resume, or open links.
- **Interactive "Ask X-ESTAL" Hero Terminal:** Zero-latency local CLI console (no API rate limits) with clickable chips (`> explain --project global-alpha`, `> read --research os-cms`, `> stack --production`, `> hire --nitish`) plus custom command parsing.
- **Future-Proof `/llms.txt` Endpoint:** Generated automatically from centralized `data/portfolio.json` into:
  - `llms.txt` (repo root)
  - `public/llms.txt` (static host deploy)
  - `static/llms.txt` (served by Streamlit at `/app/static/llms.txt`)
  - `/?llms=1` query fallback inside `app.py`
  - Built-in interactive modal viewer in the footer.
- **Dual Deployment Targets (Zero Node Build Required):**
  1. **Streamlit Community Cloud** (`app.py`, branch `main`) — renders the full-viewport X-ESTAL OS control plane.
  2. **Standalone Static Build** (`public/index.html` via `python scripts/build_static.py`) — ready for Vercel, Netlify, or GitHub Pages with full `<head>` OpenGraph / Twitter / JSON-LD tags.

---

## Featured Research & Production Systems

| System | Role | Highlights | Links |
| :--- | :--- | :--- | :--- |
| **OS-CMS Continual Learning** | Original Research | Frozen `Spark-X2.6-4B` + Dual-State `(h_t, h_mean)` + SHA-256 bank freezing · P1 `99.33%` / P2 `97.33%` / P3.5 `100.00%` zero-token (`0.00%` forgetting) | [GitHub](https://github.com/XestalNitish/os-cms-continual-learning) |
| **Xestal Global Alpha** | Lead Flagship (Live) | Free-first multi-market AI analytics (India, US, ETFs, Crypto) · Purged WF-CV · Docker (`82` pulls) | [Live Demo](https://xestal-global-alpha.streamlit.app) · [GitHub](https://github.com/XestalNitish/xestal-global-alpha) · [Docker Hub](https://hub.docker.com/r/xestalnitish/xestal-global-alpha) |
| **Ultimate Coding Agent** | Multi-Agent Studio | 10-node LangGraph · Research + RAG + Code + AST fix · Docker (`140` pulls) | [Live Demo](https://ultimate-coding-agent-by-x-estal-nitish.streamlit.app) · [GitHub](https://github.com/XestalNitish/ultimate-coding-agent) · [Docker Hub](https://hub.docker.com/r/xestalnitish/ultimate_coding_agent) |
| **Xestal Enterprise RAG Engine** | Hybrid RAG | 50/50 BM25 + Chroma MMR · `95.8%` retrieval hit rate (`46/48`), `5/5` OOS refusal | [Live Demo](https://xestal-enterprise-rag-engine-by-x-estal-nitish.streamlit.app) · [GitHub](https://github.com/XestalNitish/xestal-enterprise-rag-engine) · [Streamlit Hub](https://share.streamlit.io/user/xestalnitish) |

See [DECISIONS.md](DECISIONS.md) for architectural tradeoff records and [llms.txt](llms.txt) for the machine-readable summary.

---

## Architecture

```text
data/portfolio.json        # Centralized single source of truth
frontend/
  ├── template.html        # Semantic HTML5 shell + SEO / OpenGraph / JSON-LD
  ├── styles.css           # Obsidian IDE design system (375px–1440px+)
  └── app.js               # Zero-dependency OS controller
services/
  ├── portfolio_service.py # Loader, /llms.txt generator & HTML bundler
  ├── data_service.py      # Backwards-compatible wrapper
  └── resume_service.py    # Real PDF resume handler
scripts/build_static.py    # Builds public/index.html + llms.txt + static assets
app.py                     # Streamlit Community Cloud entrypoint
DECISIONS.md               # Standalone ADR documentation
tests/                     # Automated unit & HTTP route verification suites
```

---

## Local Setup & Verification

```bash
pip install -r requirements.txt
python scripts/build_static.py   # Regenerate public/index.html, llms.txt & static assets
python tests/test_services.py    # Validate data, metrics, /llms.txt, CV, SEO & build
python tests/test_routes.py      # Verify HTTP 200 across Streamlit & /app/static/llms.txt
streamlit run app.py             # Launch locally at http://localhost:8501
```

---

## Links

- **GitHub:** [github.com/XestalNitish](https://github.com/XestalNitish)
- **LinkedIn:** [linkedin.com/in/nitish-kumar-ai](https://www.linkedin.com/in/nitish-kumar-ai)
- **Streamlit Hub:** [share.streamlit.io/user/xestalnitish](https://share.streamlit.io/user/xestalnitish)
- **Docker Hub:** [hub.docker.com/u/xestalnitish](https://hub.docker.com/u/xestalnitish)
- **Instagram (Build-in-Public):** [@x_estal_nitish](https://www.instagram.com/x_estal_nitish)
- **Email:** [nkumar22573@gmail.com](mailto:nkumar22573@gmail.com)

MIT License · © Nitish Kumar (`X-ESTAL AI`)
