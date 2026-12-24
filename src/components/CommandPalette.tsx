"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, Copy, FileDown, ExternalLink, ToggleLeft } from "lucide-react";
import { useLens } from "@/context/LensContext";
import { IDENTITY } from "@/data/portfolio";

interface CmdAction {
  id: string;
  group: string;
  label: string;
  hint: string;
  run: () => void;
  icon: "nav" | "copy" | "ext" | "toggle" | "dl";
}

export function CommandPalette() {
  const { cmdOpen, setCmdOpen, toggleLens, copyText } = useLens();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const actions = useMemo<CmdAction[]>(
    () => [
      { id: "home", group: "Navigate", label: "The Neural Core", hint: "/", icon: "nav", run: () => router.push("/") },
      { id: "research", group: "Navigate", label: "OS-CMS Continual Learning Lab", hint: "/research", icon: "nav", run: () => router.push("/research") },
      { id: "systems", group: "Navigate", label: "Flagship Systems", hint: "/systems", icon: "nav", run: () => router.push("/systems") },
      { id: "projects", group: "Navigate", label: "All Projects (9 Shipped)", hint: "/projects", icon: "nav", run: () => router.push("/projects") },
      { id: "contact", group: "Navigate", label: "Engineering Decisions & Connect", hint: "/contact", icon: "nav", run: () => router.push("/contact") },
      { id: "ga", group: "Case Studies", label: "Xestal Global Alpha", hint: "/systems/global-alpha", icon: "nav", run: () => router.push("/systems/global-alpha") },
      { id: "uca", group: "Case Studies", label: "Ultimate Coding Agent", hint: "/systems/ultimate-coding-agent", icon: "nav", run: () => router.push("/systems/ultimate-coding-agent") },
      { id: "rag", group: "Case Studies", label: "Xestal Enterprise RAG Engine", hint: "/systems/enterprise-rag", icon: "nav", run: () => router.push("/systems/enterprise-rag") },
      { id: "lens", group: "Actions", label: "Toggle Recruiter / Engineer Lens", hint: "Switch view", icon: "toggle", run: () => toggleLens() },
      {
        id: "cv",
        group: "Actions",
        label: "Download Resume (Nitish_Kumar_CV.pdf)",
        hint: "2-page PDF",
        icon: "dl",
        run: () => {
          const a = document.createElement("a");
          a.href = IDENTITY.resumeFile;
          a.download = "Nitish_Kumar_CV.pdf";
          a.click();
        },
      },
      { id: "email", group: "Copy", label: "Copy Primary Email", hint: IDENTITY.email, icon: "copy", run: () => copyText(IDENTITY.email, IDENTITY.email) },
      { id: "d-ga", group: "Copy", label: "Copy Docker Pull: Global Alpha", hint: "xestal-global-alpha:latest", icon: "copy", run: () => copyText("docker pull xestalnitish/xestal-global-alpha:latest", "Docker command") },
      { id: "d-uca", group: "Copy", label: "Copy Docker Pull: Coding Agent", hint: "ultimate_coding_agent:latest", icon: "copy", run: () => copyText("docker pull xestalnitish/ultimate_coding_agent:latest", "Docker command") },
      { id: "gh", group: "External", label: "GitHub (@XestalNitish)", hint: "github.com", icon: "ext", run: () => window.open(IDENTITY.links.github, "_blank", "noopener,noreferrer") },
      { id: "li", group: "External", label: "LinkedIn (nitish-kumar-ai)", hint: "linkedin.com", icon: "ext", run: () => window.open(IDENTITY.links.linkedin, "_blank", "noopener,noreferrer") },
      { id: "llms", group: "External", label: "Open /llms.txt Manifest", hint: "AI agents", icon: "ext", run: () => window.open("/llms.txt", "_blank", "noopener,noreferrer") },
    ],
    [router, toggleLens, copyText]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (cmdOpen) {
      setQuery("");
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [cmdOpen]);

  const execute = (item?: CmdAction) => {
    if (!item) return;
    setCmdOpen(false);
    item.run();
  };

  const renderIcon = (kind: CmdAction["icon"]) => {
    if (kind === "copy") return <Copy className="h-3.5 w-3.5 text-emerald-400" />;
    if (kind === "ext") return <ExternalLink className="h-3.5 w-3.5 text-slate-400" />;
    if (kind === "toggle") return <ToggleLeft className="h-3.5 w-3.5 text-cyan-400" />;
    if (kind === "dl") return <FileDown className="h-3.5 w-3.5 text-emerald-400" />;
    return <ArrowRight className="h-3.5 w-3.5 text-cyan-400" />;
  };

  return (
    <AnimatePresence>
      {cmdOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#060a14]/70 px-4 pt-[12vh] backdrop-blur-md"
          onClick={() => setCmdOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="spatial-glass-strong w-full max-w-xl overflow-hidden rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
              <Search className="h-4 w-4 text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.min(filtered.length - 1, i + 1));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === "Enter") {
                    e.preventDefault();
                    execute(filtered[activeIdx]);
                  }
                }}
                placeholder="Jump to route, copy Docker command, toggle lens..."
                className="flex-1 bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-slate-500">
                  No matches for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
                  const active = idx === activeIdx;
                  return (
                    <React.Fragment key={item.id}>
                      {showGroup && (
                        <div className="px-3 pb-1 pt-2.5 font-mono text-[10px] uppercase tracking-widest text-slate-500">
                          {item.group}
                        </div>
                      )}
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => execute(item)}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-sm transition ${
                          active
                            ? "bg-cyan-500/15 text-white ring-1 ring-cyan-400/30"
                            : "text-slate-300 hover:bg-white/5"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          {renderIcon(item.icon)}
                          <span className="truncate">{item.label}</span>
                        </span>
                        <span className="hidden shrink-0 font-mono text-[11px] text-slate-500 sm:inline">
                          {item.hint}
                        </span>
                      </button>
                    </React.Fragment>
                  );
                })
              )}
            </div>

            <div className="flex items-center gap-4 border-t border-white/10 bg-[#080d1a]/60 px-4 py-2 font-mono text-[10px] text-slate-500">
              <span>↑↓ navigate</span>
              <span>↵ execute</span>
              <span>ESC close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
