"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { TRACE_SCENARIOS } from "@/data/portfolio";

export function TraceSimulator() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [activeStep, setActiveStep] = useState<number>(-1);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const timers = useRef<number[]>([]);

  const scenario = TRACE_SCENARIOS[scenarioIdx];

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const selectScenario = (idx: number) => {
    clearTimers();
    setScenarioIdx(idx);
    setActiveStep(-1);
    setRunning(false);
    setCompleted(false);
  };

  const runTrace = () => {
    clearTimers();
    setRunning(true);
    setCompleted(false);
    setActiveStep(0);

    scenario.steps.forEach((_, idx) => {
      if (idx === 0) return;
      const t = window.setTimeout(() => {
        setActiveStep(idx);
      }, idx * 620);
      timers.current.push(t);
    });

    const doneTimer = window.setTimeout(() => {
      setRunning(false);
      setCompleted(true);
    }, scenario.steps.length * 620 + 250);
    timers.current.push(doneTimer);
  };

  const totalLatencyMs = scenario.steps
    .slice(0, activeStep + 1)
    .reduce((acc, s) => acc + parseInt(s.latency, 10), 0);

  const inspectedStep = activeStep >= 0 ? scenario.steps[activeStep] : scenario.steps[0];

  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-cyan-400">
            Watch It Think · Live Trace Simulator
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl">
            Live Agent Execution Trace
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-400">
            Pick a real production workflow and step a simulated trace packet across deterministic guardrails and model nodes — zero external API latency.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-300">
            <ShieldCheck className="h-3 w-3" /> Deterministic
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/10 px-2.5 py-1 text-rose-300">
            <Sparkles className="h-3 w-3" /> Model / LLM
          </span>
        </div>
      </div>

      <div className="spatial-glass rounded-3xl p-4 sm:p-6">
        {/* Scenario Pills */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex flex-wrap gap-2">
            {TRACE_SCENARIOS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => selectScenario(idx)}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold transition ${
                  idx === scenarioIdx
                    ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_20px_rgba(6,182,212,0.18)]"
                    : "border-white/10 bg-white/5 text-slate-400 hover:border-white/25 hover:text-slate-200"
                }`}
              >
                {s.pill}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={runTrace}
            disabled={running}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-xs font-bold transition ${
              running
                ? "cursor-wait border border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                : "bg-gradient-to-r from-cyan-500 to-emerald-500 text-slate-950 shadow-[0_0_24px_rgba(16,185,129,0.28)] hover:brightness-110"
            }`}
          >
            {running ? (
              <>
                <span className="h-2 w-2 animate-ping rounded-full bg-cyan-300" />
                Tracing...
              </>
            ) : completed ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Trace
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                Run Live Trace
              </>
            )}
          </button>
        </div>

        {/* Simulated Prompt Line */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070c19]/80 px-3.5 py-2.5 font-mono text-[11px]">
          <span className="text-slate-200 break-words">{scenario.inputPrompt}</span>
          <span className="text-emerald-300">
            {activeStep >= 0 ? `elapsed ${totalLatencyMs}ms` : scenario.summaryStat}
          </span>
        </div>

        {/* Sequential Signal Progress Bar */}
        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/5" aria-hidden="true">
          <motion.div
            animate={{
              width: completed
                ? "100%"
                : activeStep >= 0
                ? `${((activeStep + 1) / scenario.steps.length) * 100}%`
                : "0%",
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-emerald-400 to-cyan-300 shadow-[0_0_12px_rgba(6,182,212,0.6)]"
          />
        </div>

        {/* Horizontal Animated Node Pipeline */}
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-5">
          {scenario.steps.map((st, idx) => {
            const isPast = activeStep > idx || completed;
            const isNow = activeStep === idx && !completed;
            const isLLM = st.nodeType === "llm";
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  if (!running) setActiveStep(idx);
                }}
                className={`relative rounded-2xl border p-3.5 text-left transition duration-300 ${
                  isNow
                    ? isLLM
                      ? "border-rose-400/70 bg-rose-500/15 shadow-[0_0_30px_rgba(244,63,94,0.25)] scale-[1.02]"
                      : "border-cyan-400/70 bg-cyan-500/15 shadow-[0_0_30px_rgba(6,182,212,0.25)] scale-[1.02]"
                    : isPast
                    ? "border-emerald-400/40 bg-emerald-500/10"
                    : "border-white/10 bg-[#0a1021]/65 hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] font-bold tracking-wider text-slate-400">
                    {st.stage}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-emerald-300">
                    {isPast || isNow ? st.latency : "--"}
                  </span>
                </div>
                <div className="mt-1.5 font-display text-sm font-bold text-slate-100">
                  {st.title}
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold ${
                      isLLM
                        ? "border-rose-400/35 bg-rose-500/10 text-rose-300"
                        : "border-cyan-400/35 bg-cyan-500/10 text-cyan-300"
                    }`}
                  >
                    {isLLM ? "LLM" : "CODE"}
                  </span>
                  {isPast && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Inspector + Final Output */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${scenario.id}-${activeStep}-${completed}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2"
          >
            <div className="rounded-xl border border-white/10 bg-[#080e1d]/80 p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-cyan-300">
                Step Inspector · {inspectedStep.stage} ({inspectedStep.nodeType === "llm" ? "Model Reasoning" : "Deterministic Code"})
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{inspectedStep.detail}</p>
              <div className="mt-2 font-mono text-[11px] text-emerald-300">{inspectedStep.telemetry}</div>
            </div>

            <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] p-3.5">
              <div className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                {completed ? "✓ Verified Execution Output" : "Expected Verified Output"}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-200">{scenario.finalOutput}</p>
              <div className="mt-2 font-mono text-[10px] text-slate-400">
                Simulated illustrative trace grounded in real repository architecture &amp; benchmarks.
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
