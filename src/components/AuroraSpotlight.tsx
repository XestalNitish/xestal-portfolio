"use client";

import React, { useEffect, useRef } from "react";

export function AuroraSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el || typeof window === "undefined") return;
    // Disable pointer spotlight on touch devices
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) {
      el.style.display = "none";
      return;
    }

    let raf = 0;
    let tx = -400;
    let ty = -400;
    let cx = -400;
    let cy = -400;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const onLeave = () => {
      tx = -400;
      ty = -400;
    };

    const tick = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      el.style.background = `radial-gradient(320px circle at ${cx.toFixed(1)}px ${cy.toFixed(1)}px, rgba(6, 182, 212, 0.06), transparent 72%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="dot-matrix absolute inset-0 opacity-90" />
      <div
        className="aurora-cyan absolute -top-[18%] -left-[10%] h-[62vw] w-[62vw] max-h-[760px] max-w-[760px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(6, 182, 212, 0.10) 0%, transparent 70%)" }}
      />
      <div
        className="aurora-emerald absolute -bottom-[20%] -right-[8%] h-[58vw] w-[58vw] max-h-[720px] max-w-[720px] rounded-full blur-[125px]"
        style={{ background: "radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)" }}
      />
      <div
        className="aurora-crimson absolute top-[14%] right-[14%] h-[42vw] w-[42vw] max-h-[520px] max-w-[520px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(244, 63, 94, 0.05) 0%, transparent 70%)" }}
      />
      <div ref={spotRef} className="absolute inset-0" />
    </div>
  );
}
