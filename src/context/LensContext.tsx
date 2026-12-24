"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { LensMode } from "@/data/portfolio";

interface LensContextValue {
  lens: LensMode;
  setLens: (lens: LensMode) => void;
  toggleLens: () => void;
  cmdOpen: boolean;
  setCmdOpen: (open: boolean) => void;
  isMac: boolean;
  toast: string | null;
  notify: (msg: string) => void;
  copyText: (text: string, label?: string) => void;
}

const LensContext = createContext<LensContextValue | null>(null);

export function LensProvider({ children }: { children: React.ReactNode }) {
  const [lens, setLensState] = useState<LensMode>("recruiter");
  const [cmdOpen, setCmdOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("xestal_neural_lens");
      if (saved === "engineer" || saved === "recruiter") setLensState(saved);
    } catch {}
    if (typeof navigator !== "undefined") {
      setIsMac(/Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent));
    }
  }, []);

  const notify = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const setLens = useCallback(
    (next: LensMode) => {
      setLensState(next);
      try {
        localStorage.setItem("xestal_neural_lens", next);
      } catch {}
      notify(
        next === "engineer"
          ? "Engineer Lens active — architecture & tradeoffs"
          : "Recruiter Lens active — impact & live demos"
      );
    },
    [notify]
  );

  const toggleLens = useCallback(() => {
    setLens(lens === "recruiter" ? "engineer" : "recruiter");
  }, [lens, setLens]);

  const copyText = useCallback(
    (text: string, label?: string) => {
      const done = () => notify(`Copied ${label ?? text}`);
      if (typeof navigator !== "undefined" && navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(done)
          .catch(() => fallbackCopy(text, done));
      } else {
        fallbackCopy(text, done);
      }
    },
    [notify]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <LensContext.Provider
      value={{ lens, setLens, toggleLens, cmdOpen, setCmdOpen, isMac, toast, notify, copyText }}
    >
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[120] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className="spatial-glass-strong flex max-w-full items-center gap-2 rounded-full border-emerald-400/35 px-4 py-2.5 font-mono text-xs text-emerald-300"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span className="truncate">{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </LensContext.Provider>
  );
}

function fallbackCopy(text: string, onSuccess: () => void) {
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    if (document.execCommand("copy")) onSuccess();
    document.body.removeChild(ta);
  } catch {}
}

export function useLens() {
  const ctx = useContext(LensContext);
  if (!ctx) throw new Error("useLens must be used inside LensProvider");
  return ctx;
}
