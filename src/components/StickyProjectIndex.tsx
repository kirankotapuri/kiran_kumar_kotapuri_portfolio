"use client";

import React, { useEffect, useState } from "react";
import { PROJECTS } from "@/data/portfolio";

export function StickyProjectIndex() {
  const [activeId, setActiveId] = useState<string>(PROJECTS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    for (const proj of PROJECTS) {
      const el = document.getElementById(proj.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Project progress index"
      className="fixed top-1/2 left-6 z-30 hidden -translate-y-1/2 flex-col gap-3 2xl:flex"
    >
      {PROJECTS.map((proj) => {
        const isActive = activeId === proj.id;
        return (
          <a
            key={proj.id}
            href={`#${proj.id}`}
            className={`group flex items-center gap-2.5 font-mono text-xs transition-all ${
              isActive
                ? "text-blue-400 font-semibold"
                : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <span
              className={`h-px transition-all ${
                isActive ? "w-6 bg-blue-400" : "w-3 bg-white/20 group-hover:w-5"
              }`}
            />
            <span>{proj.number}</span>
          </a>
        );
      })}
    </aside>
  );
}
