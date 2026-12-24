"use client";

import React, { useRef } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const firstPathRef = useRef(pathname);
  const isFirstMount = pathname === firstPathRef.current;

  return (
    <motion.div
      key={pathname}
      initial={isFirstMount ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
