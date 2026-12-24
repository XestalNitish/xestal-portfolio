export type LensMode = "recruiter" | "engineer";
export type AccentTone = "cyan" | "emerald" | "crimson";

export interface TopologyNode {
  id: string;
  label: string;
  shortLabel: string;
  badge: string;
  tone: AccentTone;
  route: string;
  position: { x: number; y: number }; // percentage coordinates inside 1000x600 SVG space
  metrics: { k: string; v: string }[];
  summary: string;
}

export interface TraceStep {
  id: string;
  stage: string;
  title: string;
  nodeType: "deterministic" | "llm";
  latency: string;
  detail: string;
  telemetry: string;
}

export interface TraceScenario {
  id: string;
  pill: string;
  label: string;
  inputPrompt: string;
  finalOutput: string;
  summaryStat: string;
  steps: TraceStep[];
}

export interface ResearchNode {
  id: string;
  step: string;
  title: string;
  sub: string;
  recruiterSummary: string;
  recruiterImpact: string;
  how: string;
  why: string;
  spec: string;
  modules: string;
  tone: AccentTone;
}

export interface ProofStat {
  id: string;
  value: number;
  decimals: number;
  suffix: string;
  label: string;
  sub: string;
  tone: AccentTone;
}

export interface ComparisonRow {
  metric: string;
  oscms: string;
  oscmsGood: boolean;
  lora: string;
  loraNote: string;
}

export interface BenchmarkPhase {
  key: "phase1" | "phase2" | "phase35";
  tabLabel: string;
  title: string;
  subtitle: string;
  bars: {
    label: string;
    accuracy: number;
    forgetting: number;
    highlight?: boolean;
    note: string;
  }[];
}

export interface PipelineStage {
  id: string;
  step: string;
  label: string;
  type: "deterministic" | "llm";
  detail: string;
  boundary: string;
}

export interface FlagshipSystem {
  slug: "global-alpha" | "ultimate-coding-agent" | "enterprise-rag";
  rank: string;
  name: string;
  badge: string;
  status: string;
  tone: AccentTone;
  tagline: string;
  problem: string;
  impact: string;
  liveDemoUrl: string;
  githubUrl: string;
  dockerUrl?: string;
  dockerImage?: string;
  dockerCmd: string;
  metrics: { k: string; v: string }[];
  highlights: string[];
  pipeline: PipelineStage[];
  evalBreakdown: { label: string; value: string }[];
  failureModes: string[];
  tradeoff: string;
  stack: string[];
}

export interface VaultItem {
  id: string;
  name: string;
  category: "Agentic AI" | "Quant & Finance" | "Deep Learning";
  badge: string;
  tone: AccentTone;
  description: string;
  metrics: string;
  engineerNote: string;
  stack: string[];
  githubUrl: string;
  demoUrl?: string;
  isFlagship?: boolean;
  caseStudyRoute?: string;
}

export interface DecisionADR {
  id: string;
  code: string;
  tag: string;
  title: string;
  summary: string;
  body: string[];
  evidence: string;
}

export const IDENTITY = {
  name: "Nitish Kumar",
  brand: "X-ESTAL Nitish",
  wordmark: "X-ESTAL",
  role: "Agentic AI Engineer",
  status: "SYSTEM ONLINE · OPEN TO AI & AGENTIC ENGINEER ROLES",
  tagline: "Agentic AI Engineer — Building Production Multi-Agent & RAG Systems.",
  sub: "Designing reliable LangGraph workflows, continual learning research, multi-market quant pipelines, and Dockerized AI apps — backed by real evals and live demos.",
  location: "Darbhanga, Bihar, India",
  email: "nkumar22573@gmail.com",
  emailSecondary: "estalnitish@gmail.com",
  resumeFile: "/Nitish_Kumar_CV.pdf",
  links: {
    github: "https://github.com/XestalNitish",
    linkedin: "https://www.linkedin.com/in/nitish-kumar-ai",
    streamlit: "https://share.streamlit.io/user/xestalnitish",
    docker: "https://hub.docker.com/u/xestalnitish",
    instagram: "https://www.instagram.com/x_estal_nitish",
  },
};

export const PROOF_STATS: ProofStat[] = [
  {
    id: "forgetting",
    value: 0.0,
    decimals: 2,
    suffix: "%",
    label: "Catastrophic Forgetting",
    sub: "OS-CMS Phases 1–3.5 verified",
    tone: "emerald",
  },
  {
    id: "rag-hit",
    value: 95.8,
    decimals: 1,
    suffix: "%",
    label: "RAG Hit Rate",
    sub: "46/48 ArXiv:2610.30074v1",
    tone: "cyan",
  },
  {
    id: "live-apps",
    value: 6,
    decimals: 0,
    suffix: "+",
    label: "Live Deployed AI Apps",
    sub: "Public Streamlit Cloud Hub",
    tone: "emerald",
  },
  {
    id: "docker-pulls",
    value: 222,
    decimals: 0,
    suffix: "+",
    label: "Docker Hub Pulls",
    sub: "140 Coding Agent · 82 Global Alpha",
    tone: "crimson",
  },
];

export const OSCMS_COMPARISON: ComparisonRow[] = [
  {
    metric: "Task 0 Retention / Forgetting",
    oscms: "100.00% retained · 0.00% forgetting",
    oscmsGood: true,
    lora: "0.00% retained · 98.89% forgetting (SeqLoRA)",
    loraNote: "EWC (λ=5000) still lost 89.45%",
  },
  {
    metric: "Task-Free Routing Accuracy",
    oscms: "100.00% across 15 overlapping tasks",
    oscmsGood: true,
    lora: "Requires external task ID or full re-train",
    loraNote: "Intra-pair interference collapses shared weights",
  },
  {
    metric: "Determinism & Auditability",
    oscms: "Byte-identical SHA-256 frozen banks",
    oscmsGood: true,
    lora: "Stochastic gradient drift across updates",
    loraNote: "No checksum guarantee for sealed skills",
  },
  {
    metric: "Prompt-Token Overhead",
    oscms: "0 extra tokens (Phase 3.5) · 4.48% (Phase 2)",
    oscmsGood: true,
    lora: "+3,748 flat tokens in naive prompt stuffing",
    loraNote: "22× context cost vs Gen-OS-CMS (+168 tok)",
  },
  {
    metric: "Base Model Weight Drift",
    oscms: "0.00% (strictly frozen Spark-X2.6-4B)",
    oscmsGood: true,
    lora: "Base weights mutated on every run",
    loraNote: "Risk of silently degrading prior QA/code skills",
  },
  {
    metric: "Hardware Footprint",
    oscms: "4,402 MB Peak RAM (Track B CPU · ~850 ms embed)",
    oscmsGood: true,
    lora: "Typically requires GPU VRAM per adapter re-merge",
    loraNote: "Higher infra cost for continual multi-task updates",
  },
];

export const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: "os-cms",
    label: "OS-CMS Research",
    shortLabel: "OS-CMS",
    badge: "0.00% Forgetting",
    tone: "emerald",
    route: "/research",
    position: { x: 180, y: 108 },
    metrics: [
      { k: "P3.5 Zero-Token", v: "100.00%" },
      { k: "Forgetting", v: "0.00%" },
      { k: "Phase 1 (3-Seed)", v: "99.33%" },
    ],
    summary:
      "Dual-State continual learning on frozen Spark-X2.6-4B with SHA-256 immutable banks — eliminating catastrophic forgetting on consumer CPU RAM.",
  },
  {
    id: "global-alpha",
    label: "Global Alpha",
    shortLabel: "Global Alpha",
    badge: "Live Multi-Market",
    tone: "cyan",
    route: "/systems/global-alpha",
    position: { x: 820, y: 108 },
    metrics: [
      { k: "Docker Pulls", v: "82" },
      { k: "Mandatory Cost", v: "$0 / ₹0" },
      { k: "Validation", v: "Purged WF-CV" },
    ],
    summary:
      "Free-first global equity, ETF, and crypto analytics engine (NSE, US, HK, KR, BTC) with OOS-gated BUY/SELL/WAIT verdicts and ±1σ RMSE bands.",
  },
  {
    id: "coding-agent",
    label: "Ultimate Coding Agent",
    shortLabel: "Coding Agent",
    badge: "Dockerized",
    tone: "crimson",
    route: "/systems/ultimate-coding-agent",
    position: { x: 180, y: 492 },
    metrics: [
      { k: "Docker Pulls", v: "140" },
      { k: "StateGraph", v: "10 Nodes" },
      { k: "Observability", v: "LangSmith" },
    ],
    summary:
      "Autonomous LangGraph multi-agent SWE studio pairing deterministic AST repair and _clean_env secret scrubbing with dual local GGUF inference.",
  },
  {
    id: "enterprise-rag",
    label: "Enterprise RAG",
    shortLabel: "Hybrid RAG",
    badge: "95.8% Hit Rate",
    tone: "emerald",
    route: "/systems/enterprise-rag",
    position: { x: 820, y: 492 },
    metrics: [
      { k: "Retrieval Hit", v: "46 / 48" },
      { k: "OOS Refusals", v: "5 / 5" },
      { k: "Error Split", v: "28g / 2r" },
    ],
    summary:
      "Multi-tenant 50/50 BM25 + ChromaDB MMR retrieval with Hinglish NFKC normalization, SSRF IP defenses, and deterministic no_answer gating.",
  },
];

export const TRACE_SCENARIOS: TraceScenario[] = [
  {
    id: "oscms-recall",
    pill: "OS-CMS: Zero-Token Recall (Task #15)",
    label: "OS-CMS Continual Learning — Zero-Token Recall",
    inputPrompt: 'Query: "Execute Payment API v2 idempotency policy (Task #15)"',
    finalOutput: "Bank #15 routed (100.00% overlap acc) -> Dual-State logit bias applied -> 0 extra prompt tokens -> 0.00% drift across Tasks #0–#14.",
    summaryStat: "0 Extra Tokens · 0.00% Drift · SHA-256 Verified",
    steps: [
      { id: "i", stage: "INPUT", title: "Raw Query", nodeType: "deterministic", latency: "2ms", detail: "Tokenizes prompt without stuffing prior task descriptions or system rules.", telemetry: "prompt_overhead = 0 tokens" },
      { id: "r", stage: "ROUTER", title: "Deterministic Router", nodeType: "deterministic", latency: "14ms", detail: "Scores cosine + centroid + shrinkage Mahalanobis distance across 15 sealed banks.", telemetry: "selected = bank_15 (margin +6.25 pp)" },
      { id: "m", stage: "MEMORY", title: "SHA-256 Bank #15", nodeType: "deterministic", latency: "9ms", detail: "Verifies bank checksum byte-identical, loads frozen rank-32 orthogonal A_15, B_pos[s].", telemetry: "max_frob <= 2.8e-7 · hash OK" },
      { id: "e", stage: "GUARDRAIL", title: "Dual-State Backbone", nodeType: "llm", latency: "38ms", detail: "Single frozen Spark-X2.6-4B pass yields (h_t, h_mean); OOD gate confirms in-domain.", telemetry: "base_weight_drift = 0.00%" },
      { id: "o", stage: "OUTPUT", title: "Verified Output", nodeType: "deterministic", latency: "4ms", detail: "Emits policy response deterministically with Tasks #0–#14 untouched.", telemetry: "forgetting = 0.00% · PASS" },
    ],
  },
  {
    id: "global-alpha",
    pill: "Global Alpha: Route & Analyze RELIANCE.NS",
    label: "Xestal Global Alpha — Leak-Free Market Pipeline",
    inputPrompt: 'Ticker: "RELIANCE.NS" (Free News-Only Mode · $0 Keys)',
    finalOutput: "Exchange: NSE India (INR / ^NSEI) · Verdict: WAIT (Flat) when OOS ΔRMSE% edge is unmet · ±1σ RMSE band rendered.",
    summaryStat: "$0 API Cost · Purged WF-CV · Anti-Leakage",
    steps: [
      { id: "i", stage: "INPUT", title: "Ticker Input", nodeType: "deterministic", latency: "1ms", detail: "Validates symbol format and checks runtime-only environment key availability.", telemetry: "mode = FREE_NEWS_ONLY ($0)" },
      { id: "r", stage: "ROUTER", title: "Deterministic Router", nodeType: "deterministic", latency: "5ms", detail: "Resolves .NS suffix to NSE India calendar, INR currency, and ^NSEI benchmark.", telemetry: "ccy = INR · bench = ^NSEI" },
      { id: "m", stage: "TOOL NODE", title: "OHLC + RSS Ingest", nodeType: "deterministic", latency: "62ms", detail: "Fetches yfinance candles + localized RSS headlines with strict timestamp cutoffs.", telemetry: "lookahead_leak = BLOCKED" },
      { id: "e", stage: "EVALUATOR", title: "Sentiment + WF-CV", nodeType: "llm", latency: "44ms", detail: "Scores multilingual headlines and evaluates n+1 forecast via purged walk-forward splits.", telemetry: "CV = purged_walk_forward" },
      { id: "o", stage: "OUTPUT", title: "Verified Output", nodeType: "deterministic", latency: "6ms", detail: "Gates signal honestly (BUY / SELL / WAIT) and attaches ±1σ uncertainty band.", telemetry: "verdict = OOS_GATED" },
    ],
  },
  {
    id: "coding-agent",
    pill: "Coding Agent: Autonomous PR Fix & Verify",
    label: "Ultimate Coding Agent — AST-First Self-Healing",
    inputPrompt: 'Task: "Add FastAPI health endpoint with unit test & fix relative import"',
    finalOutput: "AST static repair fixed import in 0 LLM retries · _clean_env sandbox passed pytest (15s cap) · Trace logged to LangSmith.",
    summaryStat: "AST Zero-Token Fix · _clean_env Scrubbed · LangSmith",
    steps: [
      { id: "i", stage: "INPUT", title: "PR Specification", nodeType: "deterministic", latency: "3ms", detail: "Parses issue scope and hydrates repo file tree via hybrid Chroma + BM25 search.", telemetry: "graph = 10_node_StateGraph" },
      { id: "r", stage: "ROUTER", title: "Deterministic Router", nodeType: "deterministic", latency: "11ms", detail: "Orders target files via _toposort so module contracts exist before consumers.", telemetry: "deps_cycle = NONE" },
      { id: "m", stage: "TOOL NODE", title: "AST Static Fixer", nodeType: "deterministic", latency: "8ms", detail: "Repairs relative import, missing __init__.py & syntax deterministically — no LLM call.", telemetry: "llm_retries_saved = 2" },
      { id: "e", stage: "GUARDRAIL", title: "Scrubbed Sandbox", nodeType: "llm", latency: "51ms", detail: "Code review checks diff while _clean_env strips SECRET/KEY/TOKEN before 15s pytest run.", telemetry: "env_secrets = SCRUBBED" },
      { id: "o", stage: "OUTPUT", title: "Verified Output", nodeType: "deterministic", latency: "5ms", detail: "All assertions pass; execution span recorded under LangSmith trace.", telemetry: "status = VERIFIED_PASS" },
    ],
  },
];

export const RESEARCH_DATA = {
  title: "OS-CMS Continual Learning",
  subtitle: "Orthogonal Sparse Continuum Memory System built on a strictly frozen Spark-X2.6-4B backbone — eliminating catastrophic forgetting across sequential tasks with 100% task-free inference.",
  repoUrl: "https://github.com/XestalNitish/os-cms-continual-learning",
  hardware: "Track B (Auto Low-RAM Fallback): Intel Core i5-10400 (AVX2), 15.87 GB RAM, GT 710 (2 GB) running bartowski/Spark-X2.6-4B-GGUF (Q4_K_M, 2.44 GiB). Track A BF16 GPU launcher included.",
  kpis: [
    { val: "99.33%", label: "Phase 1 Accuracy", sub: "0.00% forgetting · 3 seeds · 25 classes", tone: "emerald" as AccentTone },
    { val: "97.33%", label: "Phase 2 Generative", sub: "100.00% 15-task overlap routing", tone: "cyan" as AccentTone },
    { val: "100.00%", label: "Phase 3.5 Zero-Token", sub: "0 extra prompt tokens · 0.00% forget", tone: "emerald" as AccentTone },
    { val: "4,402 MB", label: "Peak CPU RAM", sub: "0% base weight drift", tone: "crimson" as AccentTone },
  ],
  nodes: [
    {
      id: "frozen-base",
      step: "01",
      title: "Frozen Spark-X2.6-4B",
      sub: "Read-only backbone · 0% drift",
      recruiterSummary: "The base AI model is locked read-only on an ordinary consumer CPU desktop — zero expensive GPU retraining required when adding new skills.",
      recruiterImpact: "Guarantees existing capabilities never degrade during updates while keeping hosting footprint around 4.4 GB RAM.",
      how: "Runs bartowski/Spark-X2.6-4B-GGUF (Q4_K_M, 2.44 GiB, 290 tensors) via official ggml-org/llama.cpp b13640 (--pooling none --embd-normalize -1, thinking OFF). Track A sets requires_grad=False across BF16 safetensors.",
      why: "Sequential gradient updates overwrite earlier task manifolds. Freezing eliminates base weight drift permanently on consumer CPU hardware.",
      spec: "dim = 2560 · GGUF v3 · 4,189–4,401.6 MB RAM",
      modules: "backbone.py · download_model.py",
      tone: "cyan",
    },
    {
      id: "dual-state",
      step: "02",
      title: "Dual-State h_t / h_mean",
      sub: "Step-factored B_pos[s] + ht_swap",
      recruiterSummary: "Reads two complementary signals from the same model pass — capturing both the overall prompt topic and the exact current word position.",
      recruiterImpact: "Eliminated edge-case accuracy collapse, lifting Phase 3.5 benchmark reliability from 75.00% to 100.00%.",
      how: "Extracts both the live decoding step state h_t and final-layer mean-pooled prompt state h_mean in one pass. Combines normalized, mean-centered views with ht_swap_p=0.50 regularization and step-factored readout B_pos[s].",
      why: "Removes the </think> pooling bottleneck (lifting T3 66.7%→100% and T4 63.3%→100%) and eliminates post-hyphen h_t collapse (lifting Phase 3 from 75.00% to 100.00%).",
      spec: "z_t = norm([norm(h_t - h_μ_k), 4.0 · norm(h_mean - m_μ_k)])",
      modules: "weight_oscms.py · oscms_engine.py",
      tone: "emerald",
    },
    {
      id: "sha256-banks",
      step: "03",
      title: "SHA-256 Frozen Memory Banks",
      sub: "Orthogonal A_k · rank=32",
      recruiterSummary: "Every new task is stored in its own sealed digital vault stamped with a cryptographic checksum — physically unreachable by future updates.",
      recruiterImpact: "Delivers auditable 0.00% catastrophic forgetting across all completed tasks (proven across 3 independent random seeds).",
      how: "Allocates per-task isolated low-rank residual banks (rank=32, max_frob <= 2.8e-7) or sparse memory banks (32 slots, plain SGD, zero momentum/weight decay). Seals every completed task with a SHA-256 checksum.",
      why: "verify_all_frozen_banks() enforces byte-identical immutability: training Task #4 physically cannot alter a single byte of Tasks #0–#3.",
      spec: "max_frob <= 2.8e-7 · byte-identical SHA-256",
      modules: "oscms_engine.py · gen_oscms.py",
      tone: "crimson",
    },
    {
      id: "zero-token",
      step: "04",
      title: "Deterministic Zero-Token Recall",
      sub: "0 extra tokens · OOD passthrough",
      recruiterSummary: "A lightweight router automatically picks the right memory bank without bloating prompts with old instructions or burning extra API tokens.",
      recruiterImpact: "Achieves 100.00% 15-task overlap routing and cuts prompt stuffing overhead by 95.5% (Phase 2) to 100% (Phase 3.5).",
      how: "Task-free routing combines calibrated prototype cosine, centroid similarity, and shrinkage diagonal Mahalanobis distance (plus Contrastive Margin in Phase 2). Out-of-distribution queries trigger Base-Passthrough (logit_bias=None).",
      why: "Cuts flat-prompt stuffing from +3,748 tokens down to +168 in Phase 2 (4.48%) and 0 extra prompt tokens in Phase 3.5 while keeping 100.00% OOD base retention.",
      spec: "0 extra tokens (P3.5) · 100.00% OOD Passthrough",
      modules: "benchmark_weight_cl.py · stress_test_overlap.py",
      tone: "emerald",
    },
  ] as ResearchNode[],
  phases: [
    {
      key: "phase1",
      tabLabel: "Phase 1 · 99.33%",
      title: "Phase 1: Task-Free Classification (5 Tasks × 5 Classes = 25 Unified Classes)",
      subtitle: "3-seed mean across seeds [42, 123, 999]. Higher accuracy and lower forgetting are better.",
      bars: [
        { label: "OS-CMS (Task-Free)", accuracy: 99.33, forgetting: 0.0, highlight: true, note: "100.00% Task 0 retention · 3/3 seeds PASS" },
        { label: "Zero-Shot Base", accuracy: 66.67, forgetting: 0.0, note: "No sequential learning; T1=20%, T4=16.67%" },
        { label: "EWC (λ=5000)", accuracy: 26.67, forgetting: 89.45, note: "Task 0 retention collapsed to 13.52%" },
        { label: "Naive SeqLoRA", accuracy: 18.89, forgetting: 98.89, note: "0.00% Task 0 retained" },
      ],
    },
    {
      key: "phase2",
      tabLabel: "Phase 2 · 97.33% & 100%",
      title: "Phase 2: Gen-OS-CMS Free-Form Generation & 15-Task Overlap Stress Test",
      subtitle: "Benchmark A (5-task generative) + Benchmark B (15 sequential tasks, 5 overlapping domain pairs).",
      bars: [
        { label: "15-Task Overlap Route", accuracy: 100.0, forgetting: 0.0, highlight: true, note: "0 intra-pair errors/seed (+6.25 pp Payment API v1/v2)" },
        { label: "Gen-OS-CMS (+168 tok)", accuracy: 97.33, forgetting: 0.0, highlight: true, note: "Only 4.48% of flat stuffing token budget" },
        { label: "Flat Stuffing (+3,748 tok)", accuracy: 88.0, forgetting: 0.0, note: "22× token overhead; T4 dropped to 46.67%" },
        { label: "Zero-Shot Base", accuracy: 21.33, forgetting: 0.0, note: "T1–T4 mean only 1.67%" },
      ],
    },
    {
      key: "phase35",
      tabLabel: "Phase 3.5 · 100% Zero-Token",
      title: "Phase 3.5: Dual-State Weight-OS-CMS (0 Extra Prompt Tokens)",
      subtitle: "4-task sequential eval (T0 Base QA/Python + T1–T3 runbooks, custom SDK calls, policy codes).",
      bars: [
        { label: "Phase 3.5 (Dual-State)", accuracy: 100.0, forgetting: 0.0, highlight: true, note: "T0–T3 all 100.00% · 0 extra tokens · 4,402 MB RAM" },
        { label: "Phase 3 (h_t only)", accuracy: 75.0, forgetting: 0.0, note: "Post-hyphen collapse on T3 (33.33%)" },
        { label: "Naive Shared (Fair)", accuracy: 25.0, forgetting: 94.44, note: "T0–T2 collapsed to 0.00%" },
        { label: "Zero-Shot Base", accuracy: 25.0, forgetting: 0.0, note: "0.00% on T1–T3" },
      ],
    },
  ] as BenchmarkPhase[],
  repro: `# Phase 1: Hardware check, download, 3-seed benchmark & CLI
.venv\\Scripts\\python.exe download_model.py
.venv\\Scripts\\python.exe train_continual.py
.venv\\Scripts\\python.exe eval_benchmark.py

# Phase 2: Generative OS-CMS & 15-task overlap stress test
.venv\\Scripts\\python.exe benchmark_generative.py
.venv\\Scripts\\python.exe stress_test_overlap.py

# Phase 3.5: Zero-prompt-token Weight-OS-CMS & charts
.venv\\Scripts\\python.exe benchmark_weight_cl.py
.venv\\Scripts\\python.exe generate_charts.py`,
  limitations: [
    "Track B CPU embedding extraction adds ~850 ms end-to-end latency per live query (Phase 1 sparse head math itself is 0.139 ms).",
    "Windows AVX2 uses official ggml-org/llama.cpp b13640 (ggml-cpu-haswell.dll) to avoid 0xc000001d crashes on Comet Lake CPUs.",
    "Controlled 5-task and 15-task benchmarks validate zero interference on sealed banks; scaling to thousands of open-domain tasks requires hierarchical routing tests.",
  ],
};

export const FLAGSHIPS: FlagshipSystem[] = [
  {
    slug: "global-alpha",
    rank: "01",
    name: "Xestal Global Alpha",
    badge: "LEAD FLAGSHIP · LIVE",
    status: "LIVE PRODUCTION",
    tone: "cyan",
    tagline: "Global multi-market AI analytics engine (India, US, ETFs, Crypto) with leak-free n+1 forecasting.",
    problem: "Retail & quantitative research dashboards routinely leak future timestamps, depend on expensive paid APIs, and output reckless directional predictions without uncertainty bands.",
    impact: "Delivers a 100% free-first ($0 mandatory APIs) global analytics platform across NSE India, US, HKEX, KRX, Japan, Europe, ETFs, and Crypto — deployed live on Streamlit Cloud, Docker Hub (82 pulls), and local FastAPI.",
    liveDemoUrl: "https://xestal-global-alpha.streamlit.app",
    githubUrl: "https://github.com/XestalNitish/xestal-global-alpha",
    dockerUrl: "https://hub.docker.com/r/xestalnitish/xestal-global-alpha",
    dockerImage: "xestalnitish/xestal-global-alpha:latest",
    dockerCmd: `docker pull xestalnitish/xestal-global-alpha:latest
docker run --rm -p 8501:8501 --env-file .env \\
  -v "\${PWD}/data:/app/data" -v "\${PWD}/reports:/app/reports" \\
  xestalnitish/xestal-global-alpha:latest`,
    metrics: [
      { k: "Docker Pulls", v: "82" },
      { k: "Default API Cost", v: "$0 / ₹0" },
      { k: "Validation", v: "Purged WF-CV" },
      { k: "Entrypoints", v: "Streamlit + FastAPI" },
    ],
    highlights: [
      "Dynamic multi-exchange routing across NSE (^NSEI), US (^GSPC), HKEX (^HSI), KRX (^KS11), Japan (^N225), Europe (^FTSE/^GDAXI), ETFs & Crypto.",
      "Strictly OOS-gated verdict (BUY / SELL / WAIT), expected point move, and ±1σ OOS RMSE uncertainty band — never guaranteed return.",
      "Free News-Only default (yfinance, Yahoo/Google RSS, SEC EDGAR, HKEXnews, Cointelegraph) with optional Apify/Exa social plugins.",
      "Dual UI entrypoints: cloud-ready Streamlit app (app.py) and local FastAPI institutional terminal (main.py --serve --port 8000).",
    ],
    pipeline: [
      { id: "router", step: "01", label: "Exchange Router", type: "deterministic", detail: "Maps tickers to native exchange, currency, calendar & benchmark (RELIANCE.NS → ^NSEI / INR, AAPL → ^GSPC / USD).", boundary: "Deterministic registry — zero LLM guessing." },
      { id: "ingest", step: "02", label: "Free News + OHLC", type: "deterministic", detail: "Pulls candles & filings from yfinance, RSS, SEC EDGAR, HKEXnews & Cointelegraph. Optional Apify key injected only at runtime.", boundary: ".env & secrets.toml blocked in .gitignore/.dockerignore." },
      { id: "sentiment", step: "03", label: "Sentiment Scorer", type: "llm", detail: "Scores multilingual news & filings into normalized sentiment signals with strict timestamp alignment.", boundary: "Optional torch CPU gated via INSTALL_TORCH=true." },
      { id: "wfcv", step: "04", label: "Purged WF-CV", type: "deterministic", detail: "Scale-free n+1 forecasting trained inside purged walk-forward splits with embargoed horizons.", boundary: "Honest ΔRMSE% vs. naive persistence." },
      { id: "verdict", step: "05", label: "OOS Verdict Gate", type: "deterministic", detail: "Outputs BUY / SELL / WAIT plus ±1σ OOS RMSE uncertainty band. Refuses low-edge trades automatically.", boundary: "Research analytics only — not financial advice." },
    ],
    evalBreakdown: [
      { label: "Default API Spend", value: "$0 / ₹0 (Free News-Only)" },
      { label: "Cross-Validation", value: "Purged Walk-Forward CV" },
      { label: "Container Tags", value: "latest, v0.1.0 (82 pulls)" },
      { label: "Leakage Control", value: "Embargoed horizons + cutoff" },
    ],
    failureModes: [
      "Low-edge regimes naturally default to WAIT (Flat / No Trade) when out-of-sample ΔRMSE% fails the gating threshold.",
      "Public RSS / yfinance endpoints can throttle; caches degrade optional social scrapers gracefully without crashing.",
      "Optional PyTorch CPU NLP layer is gated behind --build-arg INSTALL_TORCH=true to keep the default container lean.",
    ],
    tradeoff: "Chose free-first public filings and runtime-only env injection over paid market feeds so any recruiter can test the live app in one click without provisioning API keys.",
    stack: ["Python", "Streamlit", "FastAPI", "Docker", "yfinance", "SEC EDGAR / RSS", "Purged WF-CV", "Apify (opt)"],
  },
  {
    slug: "ultimate-coding-agent",
    rank: "02",
    name: "Ultimate Coding Agent",
    badge: "MULTI-AGENT · DOCKER HUB",
    status: "LIVE + DOCKER",
    tone: "crimson",
    tagline: "Autonomous multi-agent SWE studio with Research, RAG Retriever, Coding, AST Repair & Docker packaging.",
    problem: "Single-shot chat LLMs emit broken multi-file code with missing imports, burn retry loops on trivial syntax errors, and risk leaking host environment secrets during subprocess execution.",
    impact: "Orchestrates a 10-node LangGraph StateGraph with deterministic AST self-repair, _clean_env secret scrubbing, local GGUF inference, and LangSmith telemetry — shipped to Docker Hub (140 pulls) & Streamlit Cloud.",
    liveDemoUrl: "https://ultimate-coding-agent-by-x-estal-nitish.streamlit.app",
    githubUrl: "https://github.com/XestalNitish/ultimate-coding-agent",
    dockerUrl: "https://hub.docker.com/r/xestalnitish/ultimate_coding_agent",
    dockerImage: "xestalnitish/ultimate_coding_agent:latest",
    dockerCmd: `docker pull xestalnitish/ultimate_coding_agent:latest
docker run --rm -p 8501:8501 --env-file .env \\
  xestalnitish/ultimate_coding_agent:latest`,
    metrics: [
      { k: "Docker Pulls", v: "140" },
      { k: "StateGraph", v: "10 Nodes" },
      { k: "Sandbox Cap", v: "15s Timeout" },
      { k: "Telemetry", v: "LangSmith" },
    ],
    highlights: [
      "Coordinates Research, RAG Retriever, Planner, Writer, Security Audit, Executor, Reviewer, and Debugger inside a typed StateGraph.",
      "Deterministic AST repair fixes syntax defects, missing __init__.py, relative imports, and duplicate classes with zero LLM retries.",
      "Security gate scans unsafe subprocess patterns and scrubs KEY/TOKEN/SECRET/PASSWORD via _clean_env before execution.",
      "Dual local GGUF models (X-Estal-4B / Spark-X2.6-4B via llama-server) with multi-cloud fallback (Gemini, Groq, OpenAI).",
    ],
    pipeline: [
      { id: "rag-res", step: "01", label: "Research + RAG", type: "llm", detail: "Decomposes specs and queries hybrid Chroma + BM25 context before writing code.", boundary: "Grounds generation in verified repository docs." },
      { id: "planner", step: "02", label: "Planner (_toposort)", type: "deterministic", detail: "Orders module generation topologically so dependencies exist strictly before consumers.", boundary: "Blocks circular/missing import cascades." },
      { id: "writer", step: "03", label: "Multi-File Writer", type: "llm", detail: "Synthesizes Python modules via local llama-server GGUF or cloud fallback.", boundary: "Prompt budgets logged in LangSmith." },
      { id: "ast-sec", step: "04", label: "AST Fix + _clean_env", type: "deterministic", detail: "Parses Python AST for structural repairs, blocks unsafe calls, strips secrets from child env.", boundary: "Zero LLM tokens wasted on syntax typos." },
      { id: "exec", step: "05", label: "Sandbox + Self-Heal", type: "deterministic", detail: "Runs code inside 15s-timeout subprocess; triggers bounded repair cycles only on real failures.", boundary: "Cycle dampeners prevent runaway loops." },
    ],
    evalBreakdown: [
      { label: "Docker Hub Pulls", value: "140 (verified public image)" },
      { label: "Local Inference", value: "Dual GGUF (llama-server)" },
      { label: "Cloud Fallback", value: "Groq / Gemini / OpenAI" },
      { label: "Observability", value: "LangSmith live tracing" },
    ],
    failureModes: [
      "4B quantized local models can drift on deeply nested multi-package refactors without tight contract specs.",
      "Host subprocess sandboxing enforces env scrubbing & timeouts; untrusted execution requires Docker sidecars.",
      "Static AST catches structural errors deterministically, but dynamic runtime imports still require execution tests.",
    ],
    tradeoff: "Offloaded structural fixes to Python's ast module and _toposort ordering instead of spending LLM retry budgets — trading upfront graph design for bounded, traceable execution.",
    stack: ["Python 3.11", "LangGraph", "LangSmith", "ChromaDB", "BM25", "AST", "llama-server / GGUF", "Docker"],
  },
  {
    slug: "enterprise-rag",
    rank: "03",
    name: "Xestal Enterprise RAG Engine",
    badge: "BENCHMARKED · HYBRID RAG",
    status: "LIVE + BENCHMARKED",
    tone: "emerald",
    tagline: "Multi-tenant hybrid retrieval engine (BM25 + Chroma MMR) with Hinglish normalization & 53-question eval harness.",
    problem: "Naive RAG pipelines miss domain keywords and Hinglish terms, risk SSRF on URL readers, and blur retrieval misses with weak LLM generation when reporting accuracy.",
    impact: "Fuses 50/50 BM25 + ChromaDB MMR retrieval with strict workspace isolation, SSRF IP defenses, and an empirical arXiv:2610.30074v1 harness achieving 95.8% retrieval recall (46/48) and 5/5 out-of-scope refusals.",
    liveDemoUrl: "https://xestal-enterprise-rag-engine-by-x-estal-nitish.streamlit.app",
    githubUrl: "https://github.com/XestalNitish/xestal-enterprise-rag-engine",
    dockerUrl: "https://share.streamlit.io/user/xestalnitish",
    dockerCmd: `git clone https://github.com/XestalNitish/xestal-enterprise-rag-engine.git
cd xestal-enterprise-rag-engine && pip install -r requirements.txt
streamlit run app.py --server.port 8501`,
    metrics: [
      { k: "Retrieval Hit", v: "95.8% (46/48)" },
      { k: "OOS Refused", v: "100% (5/5)" },
      { k: "Error Split", v: "28 gen / 2 ret" },
      { k: "CPU Latency", v: "30.8s median" },
    ],
    highlights: [
      "50/50 EnsembleRetriever fusing BM25 (k=12) + ChromaDB MMR (BAAI/bge-small-en-v1.5, k=10, fetch_k=35) → top-6 grounded chunks.",
      "Hinglish-aware NFKC normalization + stop-word stripping + strict multi-tenant workspace_id isolation.",
      "Hardened URL reader (tools/_safe.py) blocks private/loopback/link-local IPs across redirects and caps downloads at 25 MB.",
      "Deterministic no_answer node refuses empty retrieval with zero LLM calls; cloud 429s fall back automatically to local llama-server.",
    ],
    pipeline: [
      { id: "ingest-rag", step: "01", label: "SSRF-Safe Ingest", type: "deterministic", detail: "Loads PDF/DOCX/CSV/Web/YouTube via tools/_safe.py (private IP block + 25 MB cap), chunks 1000/200.", boundary: "Blocks internal/loopback network access." },
      { id: "index", step: "02", label: "Dual Index", type: "deterministic", detail: "Stores dense bge-small-en-v1.5 vectors in Chroma + sparse BM25 corpus tagged by workspace_id.", boundary: "Zero cross-workspace chunk leakage." },
      { id: "ensemble", step: "03", label: "50/50 Ensemble", type: "deterministic", detail: "Applies NFKC + Hinglish cleanup, merges BM25 & MMR into top-6 chunks (optional FlashRank).", boundary: "46/48 (95.8%) evidence recall on benchmark." },
      { id: "gate", step: "04", label: "Empty-Context Gate", type: "deterministic", detail: "Routes zero-hit queries straight to fixed-text no_answer refusal node.", boundary: "5/5 OOS refusal on 53-Q set (not universal proof)." },
      { id: "gen", step: "05", label: "Generate + Fallback", type: "llm", detail: "Context-only synthesis on Groq/Gemini/OpenAI with automatic 429 fallback to local llama-server.", boundary: "28/30 failures traced to small-model generation." },
    ],
    evalBreakdown: [
      { label: "Retrieval Hit Rate", value: "95.8% (46 / 48 answerable)" },
      { label: "Out-of-Scope Refusal", value: "100% (5 / 5 benchmark Qs)" },
      { label: "Answerable Accuracy", value: "37.5% (18/48 keyword-match)" },
      { label: "Failure Attribution", value: "28 generation vs. 2 retrieval" },
    ],
    failureModes: [
      "Honest arXiv:2610.30074v1 split (53 Qs): 43.4% overall pass, 27.1% false refusals on local CPU.",
      "28 of 30 errors were generation failures (numeric 15.8%, table 0%) vs. only 2 retrieval misses.",
      "5/5 OOS refusal reflects only this 53-question benchmark — never presented as a universal zero-hallucination guarantee.",
    ],
    tradeoff: "Measuring retrieval separately from generation proved embedding tweaks had diminishing returns and pinpointed synthesis model capacity & table parsing as the real bottleneck.",
    stack: ["Python 3.10+", "LangGraph", "ChromaDB", "BM25", "bge-small-en-v1.5", "FlashRank (opt)", "llama.cpp", "Streamlit"],
  },
];

export const VAULT_ITEMS: VaultItem[] = [
  {
    id: "hengseng-sentiment-agent",
    name: "hengseng-sentiment-agent",
    category: "Quant & Finance",
    badge: "Walk-Forward CV",
    tone: "cyan",
    description: "HKEX/KRX multilingual sentiment & n+1 price prediction pipeline covering 10 Asian equities (5 HKEX + 5 KRX) with purged walk-forward validation.",
    metrics: "Apify 80/80 reqs · 0 failed · 9/9 tests PASS",
    engineerNote: "Live Apify run X1YHbVFhcM7dpINDw (Naver, Daum, Exa.ai). Honest OOS caveat: 8-day trading sample edge is too small for statistical significance, so illustrative trades default to Flat / No Trade.",
    stack: ["Python 3.14+", "uv", "Apify", "Exa.ai", "Purged WF-CV", "Multilingual NLP"],
    githubUrl: "https://github.com/XestalNitish/hengseng-sentiment-agent",
  },
  {
    id: "xestal-research-agent",
    name: "xestal-research-agent",
    category: "Agentic AI",
    badge: "Live on Streamlit",
    tone: "emerald",
    description: "Autonomous LangGraph research assistant that decomposes prompts, scrapes live web & academic sources, verifies citations, and exports MD/PDF/DOCX dossiers.",
    metrics: "Typed WebSearchState · Multi-format export",
    engineerNote: "Separates investigation tools (DuckDuckGo, BS4, PyPDF) from report-delivery tools. Bounded by public search rate limits and paywalls.",
    stack: ["LangGraph", "LangChain", "BeautifulSoup4", "DuckDuckGo", "PyPDF", "Streamlit"],
    githubUrl: "https://github.com/XestalNitish/xestal-research-agent",
    demoUrl: "https://xestal-research-agent-by-x-estal-nitish.streamlit.app/",
  },
  {
    id: "invoice-processing-agent",
    name: "invoice-processing-agent",
    category: "Agentic AI",
    badge: "Docker Compose",
    tone: "cyan",
    description: "Automated B2B invoice intake & structured extraction pipeline with Pydantic validation, GST math reconciliation, review UI, and Tally XML / CSV export.",
    metrics: "Postgres 16 (pgvector) + FastAPI + Review UI",
    engineerNote: "Runs via docker compose up -d --build with SQLite auto-fallback, human-in-the-loop correction logs, and line-item arithmetic reconciliation.",
    stack: ["FastAPI", "PostgreSQL / pgvector", "Pydantic", "PDFPlumber", "Docker Compose", "Streamlit"],
    githubUrl: "https://github.com/XestalNitish/invoice-processing-agent",
  },
  {
    id: "code-dev-agent",
    name: "code-dev-agent",
    category: "Agentic AI",
    badge: "Live on Streamlit",
    tone: "emerald",
    description: "Cloud autonomous coding workflow assistant with architecture planning, pre-execution safety checks, sandboxed runs, and traceback self-healing.",
    metrics: "StateGraph cycle dampeners · Cloud + Offline",
    engineerNote: "Auto-classifies SyntaxError, ImportError, and AttributeError inside bounded retry loops. Supports Groq, Gemini, OpenAI, and offline mode.",
    stack: ["Python", "LangGraph", "AST", "Subprocess Sandbox", "Streamlit"],
    githubUrl: "https://github.com/XestalNitish/code-dev-agent",
    demoUrl: "https://code-dev-agent-by-x-estal-nitish.streamlit.app",
  },
  {
    id: "brain-tumor-classifier",
    name: "Brain Tumor Classifier",
    category: "Deep Learning",
    badge: "92.00% Test Acc",
    tone: "crimson",
    description: "4-class Brain MRI CNN (Glioma, Meningioma, No Tumor, Pituitary) built in TensorFlow and exported to ONNX Runtime (~1.0 MB), achieving 92.00% accuracy across 1,600 MRI test scans.",
    metrics: "1,472 / 1,600 scans · 259K params · ~1 MB ONNX",
    engineerNote: "Per-class: Glioma 75.75%, Meningioma 93.75%, No Tumor 99.25%, Pituitary 99.25%. Educational portfolio demo only — not for clinical diagnosis.",
    stack: ["TensorFlow / Keras", "ONNX Runtime", "OpenCV", "NumPy", "Streamlit"],
    githubUrl: "https://github.com/XestalNitish/Brain-Tumor-Classifier-by-X-ESTAL-NITISH",
    demoUrl: "https://brain-tumor-classifier-by-x-estal-nitish.streamlit.app",
  },
  {
    id: "bitcoin-price-predictor",
    name: "Bitcoin Close Price Predictor",
    category: "Quant & Finance",
    badge: "Live on Streamlit",
    tone: "emerald",
    description: "ANN-based Bitcoin close price modeling app using a 9-layer Sequential neural network with StandardScaler feature/target scaling and real-time inference.",
    metrics: "~48K trainable params · 9 engineered features",
    engineerNote: "Trained on OHLCV + hour/day/weekday/month/is_weekend using joblib scalers. Educational statistical demo — not financial advice.",
    stack: ["TensorFlow / Keras", "Sequential ANN", "Scikit-Learn", "Pandas", "Streamlit"],
    githubUrl: "https://github.com/XestalNitish/Bit-coin-price-predictor",
    demoUrl: "https://x-estal-nitish-bit-coin-price-predictor.streamlit.app",
  },
];

export const ALL_PROJECTS: VaultItem[] = [
  ...FLAGSHIPS.map<VaultItem>((sys) => ({
    id: sys.slug,
    name: sys.name,
    category: sys.slug === "global-alpha" ? "Quant & Finance" : "Agentic AI",
    badge: sys.badge,
    tone: sys.tone,
    description: sys.tagline,
    metrics: sys.metrics.slice(0, 2).map((m) => `${m.k}: ${m.v}`).join(" · "),
    engineerNote: sys.tradeoff,
    stack: sys.stack,
    githubUrl: sys.githubUrl,
    demoUrl: sys.liveDemoUrl,
    isFlagship: true,
    caseStudyRoute: `/systems/${sys.slug}`,
  })),
  ...VAULT_ITEMS,
];

export const ARCHIVE_REPOS = [
  {
    name: "plearun-verified-findings",
    category: "Deterministic Pipeline",
    note: "5-step offline forensic incident verification across VTT/CSV/JSON logs (utf-8-sig/cp1252/latin1, clock drift alignment, zero LLM calls).",
    url: "https://github.com/XestalNitish/plearun-verified-findings",
  },
  {
    name: "heart_stork_prediction",
    category: "Tabular ML",
    note: "Imbalanced clinical stroke risk classification pipeline with Scikit-Learn & Streamlit UI.",
    url: "https://github.com/XestalNitish/heart_stork_prediction",
  },
  {
    name: "library-management-system",
    category: "Foundations",
    note: "First public Python + SQL CRUD repo kept openly as an honest chronological milestone.",
    url: "https://github.com/XestalNitish/library-management-system",
  },
];

export const DECISIONS: DecisionADR[] = [
  {
    id: "adr-01",
    code: "ADR-01",
    tag: "AGENT ARCHITECTURE",
    title: "Why I separate deterministic routing from LLM reasoning in multi-agent systems.",
    summary: "Wrap every LLM call inside explicit LangGraph StateGraphs, AST static checks, SSRF/path guards, and refusal gates so models handle only genuine ambiguity.",
    body: [
      "Early prototypes let LLMs choose every tool call, syntax retry, and stopping condition — burning tokens on trivial typos and looping endlessly on empty retrieval hits.",
      "In Ultimate Coding Agent, deterministic Python AST repair fixes syntax issues, missing __init__.py files, relative imports, and duplicate classes with zero LLM retries, while _clean_env strips KEY/TOKEN/SECRET/PASSWORD before subprocess runs.",
      "In Enterprise RAG Engine, empty retrieval routes straight to a deterministic no_answer node (5/5 out-of-scope refusals on the benchmark). In Plearun Verified Findings, the entire 5-step forensic audit runs with zero LLM calls.",
      "Tradeoff: More upfront schema and graph design in exchange for reproducible debugging, hard security boundaries, and predictable cost.",
    ],
    evidence: "ultimate-coding-agent · xestal-enterprise-rag-engine · plearun-verified-findings",
  },
  {
    id: "adr-02",
    code: "ADR-02",
    tag: "CONTINUAL LEARNING",
    title: "Why I freeze base weights in OS-CMS instead of relying purely on LoRA fine-tuning.",
    summary: "Naive SeqLoRA forgets 98.89% of Task 0 on sequential benchmarks. Freezing Spark-X2.6-4B and sealing orthogonal SHA-256 memory banks hits 0.00% forgetting.",
    body: [
      "Shared weight updates cause catastrophic interference across sequential tasks — and on consumer hardware (i5-10400 CPU, 15.87 GB RAM, GT 710 2 GB), full retraining is impractical.",
      "OS-CMS keeps Spark-X2.6-4B strictly frozen (0% base drift) and isolates task plasticity in orthogonal low-rank banks sealed with SHA-256 checksums.",
      "Phase 1 (3 seeds): 99.33% acc & 0.00% forgetting (vs. SeqLoRA 18.89% / EWC 26.67%). Phase 2: 97.33% generative acc with 4.48% of flat-prompt tokens and 100.00% 15-task overlap routing. Phase 3.5: 100.00% acc with 0 extra prompt tokens.",
      "Tradeoff: Adds per-task bank storage and ~850 ms CPU embedding extraction on Track B in exchange for guaranteed zero cross-task drift.",
    ],
    evidence: "os-cms-continual-learning (Phases 1–3.5, seeds [42, 123, 999])",
  },
  {
    id: "adr-03",
    code: "ADR-03",
    tag: "DEPLOYMENT & SECURITY",
    title: "How I handle safe runtime API keys and containerization for public AI demos.",
    summary: "Free-first defaults ($0 mandatory keys), runtime-only secret injection (.env / st.secrets), strict .dockerignore hygiene, and lean Docker images.",
    body: [
      "Public AI portfolios fail recruiters in two common ways: leaking secrets in Docker layers/commits, or hiding behind a paywall requiring API keys just to explore.",
      "Every flagship defaults to zero-cost operation: Xestal Global Alpha runs in Free News-Only mode ($0 / ₹0 via yfinance, RSS, SEC EDGAR, HKEXnews); Coding Agent and RAG Engine support local GGUF inference with automatic multi-cloud 429 fallback.",
      "Optional keys are injected exclusively at runtime via --env-file .env or Streamlit Cloud Secrets — never baked into Dockerfiles or commits. .env, .streamlit/secrets.toml, and runtime caches are blocked in .gitignore and .dockerignore.",
      "Tradeoff: Supporting local CPU + cloud fallbacks adds test matrix complexity (e.g., optional INSTALL_TORCH=true keeps Global Alpha lean), so recruiters can test live apps immediately with zero friction.",
    ],
    evidence: "xestalnitish/xestal-global-alpha (82 pulls) · xestalnitish/ultimate_coding_agent (140 pulls)",
  },
];
