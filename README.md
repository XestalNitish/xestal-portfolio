# X-ESTAL AI — Multi-Page AI Research & Systems Portfolio (v3.0)

Agency-grade editorial AI research & systems portfolio for **Nitish Kumar (`X-ESTAL AI`)** — featuring a warm alabaster editorial palette (`#F7F6F2`, `#FFFFFF`, `#0F172A`, `#2563EB` Cobalt, `#059669` Emerald, `#E11D48` Coral), custom X-ESTAL brand logo across Navbar/Hero/Favicon/OpenGraph, true multi-page routing, interactive node-graph architecture explorers, animated benchmark charts, and a Slide-Over Systems Vault drawer.

---

## Multi-Page Architecture

| Route | Page | Key Interactive Features |
| :--- | :--- | :--- |
| `/` | **Home** | Split hero with embossed X-ESTAL logo badge (3D tilt), live 3-system mini-preview (`OS-CMS`, `Global Alpha`, `Coding Agent`) with animated counters, and 4 tactile Bento portal cards |
| `/research` | **Research Lab (`OS-CMS`)** | Clickable 4-node architecture flow with right-side Inspector Panel + animated Phase 1 / Phase 2 / Phase 3.5 benchmark charts + CLI repro notes |
| `/systems` | **Flagship Directory** | Visual overview of Top 3 flagships with mini pipeline thumbnails and key outcome KPIs |
| `/systems/global-alpha` | **Xestal Global Alpha** | Recruiter / Engineer lens toggle, deterministic vs. model pipeline inspector, Docker run command, live demo CTA |
| `/systems/ultimate-coding-agent` | **Ultimate Coding Agent** | 10-node LangGraph case study, Docker Hub (`140` pulls), `_clean_env` + AST safety boundary breakdown |
| `/systems/enterprise-rag` | **Enterprise RAG Engine** | 50/50 BM25 + Chroma MMR case study, `95.8%` retrieval hit rate (`46/48`), honest `28 gen / 2 ret` split |
| `/vault` | **Systems Vault** | Category pills (`All`, `Agentic AI`, `Quant & Finance`, `Deep Learning`) + live search + **Slide-Over Quick-Inspect Drawer** |
| `/decisions` | **Playbook & Contact** | Expandable `DECISIONS.md` ADR accordions + 1-click Copy Email, Resume PDF download, and verified social links |

---

## Highlights & Endpoints

- **Theme Toggle:** Defaults to **Warm Alabaster Light (`#F7F6F2`)**, with an optional **Slate-Navy (`#0F172A`)** toggle in the navbar.
- **Command Palette (`Ctrl + K` / `Cmd + K`):** Frosted-glass quick launcher for all pages, case studies, lens/theme toggles, copy actions, and resume download.
- **Custom X-ESTAL Brand Assets:** Integrated from `assets/xestal-logo.png` (optimized into `xestal-logo-badge.png`, `xestal-favicon.png`, and `assets/og-preview.png`).
- **Machine-Readable `/llms.txt`:** Pure 7-bit ASCII summary at [llms.txt](llms.txt), `public/llms.txt`, `/app/static/llms.txt`, `/?llms=1`, and in-app modal viewer.
- **Dual Deployment Ready:**
  - **Streamlit Community Cloud:** `app.py` on branch `main` (zero Node build required).
  - **Standalone Static Host (Vercel / Netlify / GitHub Pages):** `public/` built by `python scripts/build_static.py` with full `<head>` OpenGraph / Twitter / JSON-LD tags.

---

## Local Setup & Verification

```bash
pip install -r requirements.txt
python scripts/build_static.py   # Compile public/index.html, llms.txt & static assets
python tests/test_services.py    # Validate schema, routes, assets, ASCII /llms.txt, SEO
python tests/test_routes.py      # Verify HTTP 200 across Streamlit routes & static assets
streamlit run app.py             # Launch locally at http://localhost:8501
```

---

## Verified Links

- **GitHub:** [github.com/XestalNitish](https://github.com/XestalNitish)
- **LinkedIn:** [linkedin.com/in/nitish-kumar-ai](https://www.linkedin.com/in/nitish-kumar-ai)
- **Streamlit Hub:** [share.streamlit.io/user/xestalnitish](https://share.streamlit.io/user/xestalnitish)
- **Docker Hub:** [hub.docker.com/u/xestalnitish](https://hub.docker.com/u/xestalnitish)
- **Instagram:** [@x_estal_nitish](https://www.instagram.com/x_estal_nitish)
- **Email:** [nkumar22573@gmail.com](mailto:nkumar22573@gmail.com)

MIT License · © Nitish Kumar (`X-ESTAL AI`)
