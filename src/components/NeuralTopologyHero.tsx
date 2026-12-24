"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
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

const SOCIAL_PILLS = [
  { label: "GitHub", href: IDENTITY.links.github },
  { label: "LinkedIn", href: IDENTITY.links.linkedin },
  { label: "Streamlit Hub", href: IDENTITY.links.streamlit },
  { label: "Docker Hub", href: IDENTITY.links.docker },
  { label: "Instagram", href: IDENTITY.links.instagram },
];

const CORE_POS = { x: 500, y: 300 };

function makeCurve(target: { x: number; y: number }): string {
  const dx = target.x - CORE_POS.x;
  const cx1 = CORE_POS.x + dx * 0.42;
  const cy1 = CORE_POS.y;
  const cx2 = target.x - dx * 0.28;
  const cy2 = target.y;
  return `M ${CORE_POS.x} ${CORE_POS.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${target.x} ${target.y}`;
}

export function NeuralTopologyHero() {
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
    <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pt-12">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* LEFT (45% ≈ 5/12 cols): Status, Display Headline, Bio, CTAs, Social Pills */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-emerald-300"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">{IDENTITY.status}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-slate-50 sm:text-5xl"
          >
            {IDENTITY.name}
            <span className="text-gradient-neural mt-2.5 block text-2xl font-semibold leading-tight tracking-tight sm:text-[28px] lg:text-[29px]">
              {IDENTITY.tagline}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-[15px]"
          >
            {IDENTITY.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <Link
              href="/systems"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_0_26px_rgba(6,182,212,0.32)] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Explore Systems
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/research"
              className="spatial-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:text-cyan-200"
            >
              <Sparkles className="h-4 w-4 text-emerald-400" />
              Read OS-CMS Research
            </Link>
            <a
              href={IDENTITY.links.streamlit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-400/40 hover:bg-white/10"
            >
              Live Demos
              <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
            </a>
          </motion.div>

          {/* Compact Social Link Pills */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
            className="mt-5 flex flex-wrap gap-1.5"
            aria-label="Developer profiles"
          >
            {SOCIAL_PILLS.map((pill) => (
              <a
                key={pill.label}
                href={pill.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0B132B]/70 px-3 py-1 font-mono text-[10.5px] font-medium text-slate-300 transition hover:border-cyan-400/45 hover:text-cyan-200"
              >
                {pill.label}
                <span className="text-slate-500">↗</span>
              </a>
            ))}
          </motion.div>
        </div>

        {/* RIGHT (55% ≈ 7/12 cols): Interactive Living Neural Topology Graph + Telemetry Strip */}
        <div className="lg:col-span-7">
          {/* Desktop & Tablet Graph (>= md) */}
          <div
            ref={stageRef}
            onMouseMove={onStageMove}
            onMouseLeave={() => {
              setPointer({ x: 0, y: 0 });
              setHoverId(null);
            }}
            className="relative hidden h-[400px] w-full md:block lg:h-[430px]"
          >
            <svg
              viewBox="0 0 1000 600"
              preserveAspectRatio="xMidYMid meet"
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

              <circle cx={CORE_POS.x} cy={CORE_POS.y} r="130" fill="none" stroke="rgba(6,182,212,0.16)" strokeDasharray="5 8" />
              <circle cx={CORE_POS.x} cy={CORE_POS.y} r="192" fill="none" stroke="rgba(255,255,255,0.06)" />
              <ellipse cx={CORE_POS.x} cy={CORE_POS.y} rx="340" ry="200" fill="none" stroke="rgba(16,185,129,0.08)" strokeDasharray="3 10" />

              {TOPOLOGY_NODES.map((node, idx) => {
                const d = makeCurve(node.position);
                const isLit = focusedId === node.id;
                const color = TONE_HEX[node.tone];
                return (
                  <g
                    key={node.id}
                    style={{ opacity: isLit ? 1 : 0.22, transition: "opacity 240ms ease" }}
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke={color}
                      strokeWidth={isLit ? 2.8 : 1.5}
                      filter={isLit ? "url(#synGlow)" : undefined}
                    />
                    <circle r={isLit ? 4.8 : 3} fill={color} filter="url(#synGlow)">
                      <animateMotion dur={`${2.6 + idx * 0.45}s`} repeatCount="indefinite" path={d} />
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

            {/* Central Holographic Core Logo (No White Box) */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ x: pointer.x * -12, y: pointer.y * -12 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
              >
                <div className="relative flex h-32 w-32 items-center justify-center rounded-full lg:h-36 lg:w-36">
                  <div
                    className="absolute inset-0 rounded-full blur-2xl"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(6,182,212,0.34) 0%, rgba(16,185,129,0.18) 52%, rgba(244,63,94,0.1) 75%, transparent 100%)",
                    }}
                  />
                  <div className="orbit-slow absolute -inset-3 rounded-full border border-dashed border-cyan-400/45" />
                  <div className="orbit-reverse absolute -inset-5 rounded-full border border-emerald-400/20" />
                  <div className="relative flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-[#0B132B]/90 p-1.5 ring-1 ring-cyan-400/40 shadow-[0_0_30px_rgba(6,182,212,0.28)] backdrop-blur-xl lg:h-32 lg:w-32">
                    <img
                      src="/xestal-logo-core.png"
                      alt="X-ESTAL Central Core Logo"
                      className="h-full w-full object-contain drop-shadow-[0_0_16px_rgba(6,182,212,0.45)]"
                      width={116}
                      height={116}
                    />
                  </div>
                  <span className="absolute -bottom-7 whitespace-nowrap rounded-full border border-white/10 bg-[#090F1F]/90 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-widest text-cyan-300 backdrop-blur-md">
                    X-ESTAL NITISH
                  </span>
                </div>
              </motion.div>
            </div>

            {/* 4 Balanced Quadrant Satellite Nodes */}
            {TOPOLOGY_NODES.map((node, idx) => {
              const isLit = focusedId === node.id;
              const pullX = pointer.x * (idx % 2 === 0 ? 10 : -10);
              const pullY = pointer.y * (idx < 2 ? 8 : -8);
              return (
                <div
                  key={node.id}
                  style={{
                    left: `${(node.position.x / 1000) * 100}%`,
                    top: `${(node.position.y / 600) * 100}%`,
                  }}
                  className="absolute z-30 -translate-x-1/2 -translate-y-1/2"
                >
                  <motion.button
                    type="button"
                    onMouseEnter={() => {
                      setHoverId(node.id);
                      setActiveId(node.id);
                    }}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => router.push(node.route)}
                    animate={{ x: pullX, y: pullY, scale: isLit ? 1.04 : 0.97 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    className={`spatial-glass w-[162px] rounded-2xl p-3 text-left transition lg:w-[178px] xl:w-[192px] ${
                      isLit
                        ? "border-cyan-400/50 shadow-[0_0_28px_rgba(6,182,212,0.22)]"
                        : "opacity-75 hover:opacity-100"
                    }`}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-semibold lg:text-[9px] ${TONE_BADGE[node.tone]}`}
                      >
                        {node.badge}
                      </span>
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: TONE_HEX[node.tone] }}
                      />
                    </div>
                    <div className="font-display text-[12.5px] font-bold leading-snug text-slate-50 lg:text-[13px]">
                      {node.label}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-1 font-mono text-[9.5px] text-slate-400 lg:text-[10px]">
                      <span className="truncate">{node.metrics[0].k}</span>
                      <span className="shrink-0 font-semibold text-emerald-300">
                        {node.metrics[0].v}
                      </span>
                    </div>
                  </motion.button>
                </div>
              );
            })}
          </div>

          {/* Mobile (< 768px): Compact Core Emblem + 2x2 Interactive Satellite Grid */}
          <div className="md:hidden">
            <div className="mb-4 flex flex-col items-center">
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full">
                <div className="orbit-slow absolute -inset-2 rounded-full border border-dashed border-cyan-400/45" />
                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-[#0B132B]/90 p-1.5 ring-1 ring-cyan-400/40 shadow-[0_0_30px_rgba(6,182,212,0.28)]">
                  <img
                    src="/xestal-logo-core.png"
                    alt="X-ESTAL Logo"
                    className="h-full w-full object-contain"
                    width={68}
                    height={68}
                  />
                </div>
              </div>
              <span className="mt-2 font-mono text-[10px] tracking-widest text-cyan-300">
                TAP A NODE TO INSPECT
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {TOPOLOGY_NODES.map((node) => {
                const active = activeId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setActiveId(node.id)}
                    className={`spatial-glass flex flex-col justify-between rounded-2xl p-3 text-left transition ${
                      active
                        ? "border-cyan-400/60 shadow-[0_0_22px_rgba(6,182,212,0.2)]"
                        : ""
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-block rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-semibold leading-tight ${TONE_BADGE[node.tone]}`}
                      >
                        {node.badge}
                      </span>
                      <div className="mt-2 font-display text-xs font-bold leading-snug text-slate-50">
                        {node.shortLabel}
                      </div>
                    </div>
                    <div className="mt-1.5 font-mono text-[10px] font-semibold text-emerald-300">
                      {node.metrics[0].v}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Compact Live Telemetry Strip directly beneath Graph */}
          <AnimatePresence mode="wait">
            <motion.div
              key={focusedNode.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="spatial-glass mt-4 rounded-2xl p-3.5 sm:p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[9.5px] uppercase tracking-widest text-slate-400">
                      Live Telemetry
                    </span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold ${TONE_BADGE[focusedNode.tone]}`}
                    >
                      {focusedNode.badge}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-base font-bold text-white">
                    {focusedNode.label}
                  </h2>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                    {focusedNode.summary}
                  </p>
                </div>

                <Link
                  href={focusedNode.route}
                  className="inline-flex shrink-0 items-center justify-center gap-1 rounded-xl bg-cyan-500/20 px-3.5 py-2 font-mono text-[11px] font-semibold text-cyan-200 ring-1 ring-cyan-400/40 transition hover:bg-cyan-500/30 whitespace-nowrap"
                >
                  Inspect →
                </Link>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {focusedNode.metrics.map((m) => (
                  <div
                    key={m.k}
                    className="rounded-xl border border-white/10 bg-[#090F1F]/70 px-2.5 py-1.5 text-center"
                  >
                    <div className="font-mono text-xs font-bold text-emerald-300 whitespace-nowrap">
                      {m.v}
                    </div>
                    <div className="mt-0.5 break-words font-mono text-[8.5px] leading-tight text-slate-400 sm:text-[9px]">
                      {m.k}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
