"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          aria-label="Back to top"
          className="fixed right-6 bottom-6 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-card/95 px-3.5 py-2 text-xs font-medium text-ink shadow-lg backdrop-blur-md transition-colors hover:border-blue hover:text-blue"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
