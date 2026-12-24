# X-ESTAL OS — Engineering Decisions (`DECISIONS.md`)

Architectural decision records documenting real tradeoffs across my multi-agent workflows, continual learning research, and public AI deployments.

---

## ADR-01: Why I separate deterministic routing from LLM reasoning in multi-agent systems

- **Status:** Accepted & Enforced across `ultimate-coding-agent`, `xestal-enterprise-rag-engine`, and `plearun-verified-findings`
- **Context:** Early autonomous agent prototypes let an LLM freely decide every next tool call, retry loop, import repair, and stop condition. In practice, models burned inference tokens on trivial deterministic tasks (syntax fixes, missing `__init__.py`, URL safety checks, cycle caps) and occasionally looped indefinitely or returned answers without supporting context.
- **Decision:** Put **explicit state machines (`LangGraph StateGraph`), typed state schemas, AST static analysis, hard IP/path validation, and rule-based refusal gates** around every LLM call. Use LLMs strictly where ambiguity, synthesis, or code generation actually requires reasoning.
- **Evidence & Impact:**
  - In `ultimate-coding-agent`, deterministic AST repair resolves syntax defects, relative imports, and duplicate classes *without* an LLM generation retry, while `_clean_env` scrubs `KEY/TOKEN/SECRET/PASSWORD` before subprocess execution.
  - In `xestal-enterprise-rag-engine`, empty retrieval hits route to a deterministic `no_answer` node instead of calling the LLM—achieving `5/5` out-of-scope refusals on the 53-question `arXiv:2610.30074v1` benchmark and keeping `check_host()` SSRF checks strictly outside model control.
  - In `plearun-verified-findings`, log encoding fallback (`utf-8-sig`, `cp1252`, `latin1`), timestamp alignment, and claim correlation run 100% deterministically with zero LLM calls.
- **Tradeoff:** Deterministic routers add upfront engineering effort and require explicit schema maintenance when adding new workflows—you lose some free-form adaptability—but you gain reproducible failure isolation, strict safety boundaries, and predictable latency/cost.

---

## ADR-02: Why I freeze base weights in OS-CMS instead of relying purely on LoRA fine-tuning

- **Status:** Accepted & Validated across Phases 1–3.5 in `os-cms-continual-learning`
- **Context:** Sequential task fine-tuning via standard LoRA (`Naive SeqLoRA`) or regularization (`EWC`) modifies shared weights across tasks. On consumer hardware (Intel i5-10400 CPU, 15.87 GB RAM, GT 710 2 GB), full retraining is impractical, and gradient updates on new sequential tasks destroy prior knowledge.
- **Decision:** Keep the `Spark-X2.6-4B` backbone **strictly frozen** (`0%` base weight drift) and isolate task plasticity inside per-task **Orthogonal Sparse Continuum Memory banks** verified with **SHA-256 checksums**. In Phase 3.5, eliminate extra prompt-token injection using **Dual-State Weight-OS-CMS** (`h_t` live step hidden state + `h_mean` mean-pooled prompt state) with orthogonal low-rank `lm_head` residual banks (`rank=32`, `max_frob <= 2.8e-7`).
- **Evidence & Impact (3-Seed Verified `[42, 123, 999]`):**
  - **Phase 1 Classification (25 classes, 5 tasks):** `Naive SeqLoRA` collapsed to `18.89%` (`98.89%` forgetting); tuned `EWC (λ=5000)` reached `26.67%` (`89.45%` forgetting); **OS-CMS** achieved **`99.33% +/- 0.00%`** with **`0.00%` forgetting** and **`100.00%` Task 0 retention**.
  - **Phase 2 Generative + Overlap:** `Gen-OS-CMS` achieved **`97.33%`** using only **`+168`** tokens (`4.48%` of flat prompt stuffing's `+3,748` tokens) and **`100.00%`** routing across 15 sequential overlapping tasks.
  - **Phase 3.5 Zero-Prompt-Token:** Dual-State Weight-OS-CMS hit **`100.00%`** across T0–T3 with **`0` extra prompt tokens**, **`0.00%` forgetting**, and **`100.00%` OOD base passthrough** (disabling residual banks when a query is out-of-distribution).
- **Tradeoff:** Storing per-task frozen banks trades a small, predictable memory/storage footprint and bank-routing logic (`~850 ms` CPU embedding extraction on Track B) for guaranteed zero interference between frozen tasks. Track A BF16 GPU scaling is implemented (`run_spark4b_track_a.py`) but unbenchmarked locally due to GT 710 VRAM limits.

---

## ADR-03: How I handle safe runtime API keys and containerization for public AI demos

- **Status:** Accepted & Deployed across `xestal-global-alpha`, `ultimate-coding-agent`, and `xestal-enterprise-rag-engine`
- **Context:** Public AI portfolios and Streamlit/Docker demos face a dual risk: leaking private API keys inside images/commits, or breaking immediately for recruiters who don't have paid API keys (OpenAI, Apify, Exa, Groq).
- **Decision:** Design every public AI demo to be **free-first & offline-capable by default**, accept optional keys **only at runtime** (via `.env`, `st.secrets`, or session-scoped UI inputs—never baked into Dockerfiles or Git), and enforce strict `.gitignore` / `.dockerignore` exclusions.
- **Evidence & Impact:**
  - `xestal-global-alpha` defaults to **`$0 / ₹0` Free News-Only mode** (`yfinance`, RSS, SEC EDGAR, HKEXnews, Cointelegraph) with zero mandatory keys. Optional Apify/Exa tokens are mounted exclusively via `--env-file .env` in `docker run` or Streamlit Secrets UI (`enableXsrfProtection = true`).
  - `ultimate-coding-agent` and `xestal-enterprise-rag-engine` support local GGUF inference (`llama-server`) with graceful multi-cloud fallback (`Groq -> Gemini -> OpenAI -> Local`) on HTTP `429`/quota exhaustion.
  - All repositories exclude `.env`, `.streamlit/secrets.toml`, `data/runs/*`, and runtime caches from Git and Docker build contexts.
  - Public Docker images (`xestalnitish/ultimate_coding_agent`, `xestalnitish/xestal-global-alpha`) ship self-contained runtimes with zero embedded credentials.
- **Tradeoff:** Supporting dual local + cloud execution paths increases startup complexity and requires testing fallback branches, and Streamlit Cloud CPU limits constrain heavyweight models (e.g., `xestal-global-alpha:ml` keeps `torch` optional via `--build-arg INSTALL_TORCH=true`). However, recruiters can test live apps immediately in 1 click without paying or signing up for keys.
