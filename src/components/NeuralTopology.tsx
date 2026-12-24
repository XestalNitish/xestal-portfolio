"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FileDown, Sparkles } from "lucide-react";
import { IDENTITY, TOPOLOGY_NODES, type AccentTone, type TopologyNode } from "@/data/portfolio";

const TONE_HEX: Record<AccentTone, string> = {
  cyan: "#06b6d4",
  emerald: "#10b981",
  crimson: "#f43f5e",
};

const TONE_BADGE: Record<AccentTone, string> = {
  cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-400/35",
  emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-400/35",
  crimson: "bg-rose-500/15 text-rose-300 border-rose-400/35",
};

const CORE_POS = { x: 500, y: 300 };

function makeCurve(target: { x: number; y: number }): string {
  const dx = target.x - CORE_POS.x;
  const cx1 = CORE_POS.x + dx * 0.42;
  const cy1 = CORE_POS.y;
  const cx2 = target.x - dx * 0.25;
  const cy2 = target.y;
  return `M ${CORE_POS.x} ${CORE_POS.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${target.x} ${target.y}`;
}

export function NeuralTopology() {
  const router = useRouter();
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>(TOPOLOGY_NODES[0].id);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  const focusedId = hoverId ?? activeId;
  const focusedNode = useMemo<TopologyNode>(
    () => TOPOLOGY_NODES.find((n) => n.id === focusedId) ?? TOPOLOGY_NODES[0],
    [focusedId]
  );

  const onStageMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({ x, y });
  };

  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 md:pt-12">
      {/* Minimal Kinetic Intro */}
      <div className="mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300 sm:text-[11px]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {IDENTITY.status}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06 }}
          className="font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl md:text-6xl leading-[1.05]"
        >
          Nitish Kumar
          <span className="mt-2 block text-gradient-neural text-2xl sm:text-4xl md:text-[42px] font-semibold tracking-tight">
            {IDENTITY.tagline}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-base"
        >
          {IDENTITY.sub}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/systems"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(6,182,212,0.35)] transition hover:brightness-110 hover:-translate-y-0.5"
          >
            Launch Systems
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/research"
            className="spatial-glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200 hover:-translate-y-0.5"
          >
            <Sparkles className="h-4 w-4 text-emerald-400" />
            Read OS-CMS Research
          </Link>
          <a
            href={IDENTITY.resumeFile}
            download="Nitish_Kumar_CV.pdf"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-white/30 hover:bg-white/10"
          >
            <FileDown className="h-4 w-4 text-cyan-300" />
            Resume
          </a>
        </motion.div>
      </div>

      {/* DESKTOP & TABLET: Interactive Living Neural Topology Graph */}
      <div
        ref={stageRef}
        onMouseMove={onStageMove}
        onMouseLeave={() => {
          setPointer({ x: 0, y: 0 });
          setHoverId(null);
        }}
        className="relative mx-auto mt-10 hidden h-[490px] w-full max-w-5xl md:block lg:h-[540px]"
      >
        {/* SVG Synapses + Traveling Light-Pulse Data Packets */}
        <svg
          viewBox="0 0 1000 600"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <filter id="synGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle orbital rings behind center core */}
          <circle cx={CORE_POS.x} cy={CORE_POS.y} r="138" fill="none" stroke="rgba(6,182,212,0.16)" strokeDasharray="5 8" />
          <circle cx={CORE_POS.x} cy={CORE_POS.y} r="196" fill="none" stroke="rgba(255,255,255,0.06)" />
          <ellipse cx={CORE_POS.x} cy={CORE_POS.y} rx="330" ry="190" fill="none" stroke="rgba(16,185,129,0.07)" strokeDasharray="3 10" />

          {TOPOLOGY_NODES.map((node, idx) => {
            const d = makeCurve(node.position);
            const pathId = `syn-${node.id}`;
            const isLit = focusedId === node.id;
            const color = TONE_HEX[node.tone];
            return (
              <g key={node.id} style={{ opacity: isLit ? 1 : 0.24, transition: "opacity 240ms ease" }}>
                <path
                  id={pathId}
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={isLit ? 2.6 : 1.4}
                  filter={isLit ? "url(#synGlow)" : undefined}
                />
                {/* Traveling data pulse packet */}
                <circle r={isLit ? 4.5 : 3} fill={color} filter="url(#synGlow)">
                  <animateMotion
                    dur={`${2.6 + idx * 0.45}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
                <circle r={isLit ? 3 : 2} fill="#f8fafc">
                  <animateMotion
                    dur={`${2.6 + idx * 0.45}s`}
                    begin={`${1.2 + idx * 0.2}s`}
                    repeatCount="indefinite"
                    path={d}
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Central Holographic Core Logo Node (NO White Box!) */}
        <motion.div
          animate={{ x: pointer.x * -14, y: pointer.y * -14 }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
        >
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full">
            {/* Ambient core aura */}
            <div
              className="absolute inset-0 rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(6,182,212,0.36) 0%, rgba(16,185,129,0.2) 48%, rgba(244,63,94,0.12) 72%, transparent 100%)",
              }}
            />
            {/* Rotating dashed orbital ring */}
            <div className="orbit-slow absolute -inset-3 rounded-full border border-dashed border-cyan-400/40" />
            <div className="orbit-reverse absolute -inset-6 rounded-full border border-white/10" />

            {/* Dark-glass holographic core disc */}
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-b from-[#132040]/90 to-[#0a1020]/95 ring-2 ring-cyan-400/50 shadow-[0_0_48px_rgba(6,182,212,0.35),inset_0_1px_0_rgba(255,255,255,0.2)] backdrop-blur-xl">
              <img
                src="/xestal-logo-core.png"
                alt="X-ESTAL Central Core Logo"
                className="h-28 w-28 object-contain drop-shadow-[0_0_18px_rgba(6,182,212,0.45)]"
                width={112}
                height={112}
              />
            </div>
            <span className="absolute -bottom-8 whitespace-nowrap rounded-full border border-white/10 bg-[#0b1120]/85 px-3 py-0.5 font-mono text-[10px] font-semibold tracking-widest text-cyan-300 backdrop-blur-md">
              X-ESTAL CORE
            </span>
          </div>
        </motion.div>

        {/* 4 Connected Satellite Nodes */}
        {TOPOLOGY_NODES.map((node, idx) => {
          const isLit = focusedId === node.id;
          const pullX = pointer.x * (idx % 2 === 0 ? 12 : -12);
          const pullY = pointer.y * (idx < 2 ? 10 : -10);
          return (
            <motion.button
              key={node.id}
              type="button"
              onMouseEnter={() => {
                setHoverId(node.id);
                setActiveId(node.id);
              }}
              onFocus={() => setActiveId(node.id)}
              onClick={() => router.push(node.route)}
              animate={{ x: pullX, y: pullY, scale: isLit ? 1.05 : 0.98 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{
                left: `${(node.position.x / 1000) * 100}%`,
                top: `${(node.position.y / 600) * 100}%`,
              }}
              className={`absolute z-30 w-52 -translate-x-1/2 -translate-y-1/2 rounded-2xl p-3.5 text-left transition spatial-glass ${
                isLit
                  ? "border-cyan-300/50 shadow-[0_0_32px_rgba(6,182,212,0.22)]"
                  : "opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${TONE_BADGE[node.tone]}`}>
                  {node.badge}
                </span>
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: TONE_HEX[node.tone] }} />
              </div>
              <div className="font-display text-sm font-bold text-slate-50">{node.label}</div>
              <div className="mt-1 flex items-center justify-between font-mono text-[10px] text-slate-400">
                <span>{node.metrics[0].k}</span>
                <span className="font-semibold text-emerald-300">{node.metrics[0].v}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* MOBILE: Effortless Radial / Vertical Orbital Stack (< md) */}
      <div className="mt-10 md:hidden">
        <div className="mb-5 flex flex-col items-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full">
            <div className="orbit-slow absolute -inset-2 rounded-full border border-dashed border-cyan-400/40" />
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-b from-[#132040]/90 to-[#0a1020]/95 ring-2 ring-cyan-400/50 shadow-[0_0_36px_rgba(6,182,212,0.3)]">
              <img src="/xestal-logo-core.png" alt="X-ESTAL Logo" className="h-20 w-20 object-contain" width={80} height={80} />
            </div>
          </div>
          <span className="mt-2 font-mono text-[10px] tracking-widest text-cyan-300">TAP A NODE TO INSPECT</span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {TOPOLOGY_NODES.map((node) => {
            const active = activeId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                className={`spatial-glass rounded-2xl p-3.5 text-left transition ${
                  active ? "ring-1 ring-cyan-400/60 shadow-[0_0_24px_rgba(6,182,212,0.18)]" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-display text-sm font-bold text-slate-50">{node.label}</span>
                  <span className={`rounded-full border px-2 py-0.5 font-mono text-[9px] font-semibold ${TONE_BADGE[node.tone]}`}>
                    {node.badge}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-emerald-300">
                  {node.metrics[0].k}: {node.metrics[0].v}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Floating Live Telemetry Preview Card (Synced to hovered/selected node) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={focusedNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="spatial-glass mx-auto mt-5 max-w-4xl rounded-2xl p-4 sm:p-5"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                  Live Telemetry
                </span>
                <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${TONE_BADGE[focusedNode.tone]}`}>
                  {focusedNode.badge}
                </span>
              </div>
              <h2 className="font-display text-lg font-bold text-white">{focusedNode.label}</h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {focusedNode.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
              <div className="grid grid-cols-3 gap-2">
                {focusedNode.metrics.map((m) => (
                  <div key={m.k} className="rounded-xl border border-white/10 bg-[#080d1a]/65 px-2.5 py-2 text-center">
                    <div className="font-mono text-xs font-bold text-emerald-300 sm:text-sm whitespace-nowrap">{m.v}</div>
                    <div className="font-mono text-[9px] text-slate-400 leading-tight mt-0.5">{m.k}</div>
                  </div>
                ))}
              </div>
              <Link
                href={focusedNode.route}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500/20 px-4 py-2.5 font-mono text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30 whitespace-nowrap"
              >
                Inspect System →
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
