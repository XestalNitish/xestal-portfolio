"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { PROOF_STATS, type AccentTone, type ProofStat } from "@/data/portfolio";

const VALUE_COLOR: Record<AccentTone, string> = {
  cyan: "text-cyan-300",
  emerald: "text-emerald-300",
  crimson: "text-rose-300",
};

const DOT_COLOR: Record<AccentTone, string> = {
  cyan: "bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)]",
  emerald: "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.8)]",
  crimson: "bg-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.8)]",
};

function AnimatedCounter({ stat }: { stat: ProofStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(stat.value);

  useEffect(() => {
    if (!inView || stat.value === 0) {
      setDisplay(stat.value);
      return;
    }
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(stat.value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setDisplay(stat.value);
      }
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.value]);

  return (
    <div ref={ref} className={`font-mono text-3xl font-bold tracking-tight sm:text-4xl ${VALUE_COLOR[stat.tone]}`}>
      {display.toFixed(stat.decimals)}
      {stat.suffix}
    </div>
  );
}

export function ProofStrip() {
  return (
    <section aria-label="Verified Engineering Metrics" className="mx-auto max-w-6xl px-4 pb-14 pt-2 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-400">
          Verified Proof Strip
        </div>
        <span className="font-mono text-[10px] text-slate-400">
          Source-verified GitHub &amp; Docker Hub data
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {PROOF_STATS.map((stat, idx) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="spatial-glass rounded-2xl p-4 sm:p-5"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                0{idx + 1}
              </span>
              <span className={`h-2 w-2 rounded-full ${DOT_COLOR[stat.tone]}`} />
            </div>
            <AnimatedCounter stat={stat} />
            <div className="mt-2 font-display text-sm font-bold text-slate-100">
              {stat.label}
            </div>
            <div className="mt-0.5 font-mono text-[10.5px] leading-snug text-slate-400">
              {stat.sub}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
