"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Brain, Layout, Database, Cloud, ArrowUpRight } from "lucide-react";
import { PROJECT_DOT_CLASS, TECH_STACK } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "AI & ML": <Brain className="h-4 w-4 text-mute" />,
  Frontend: <Layout className="h-4 w-4 text-mute" />,
  "Backend & Data": <Database className="h-4 w-4 text-mute" />,
  "DevOps & Edge": <Cloud className="h-4 w-4 text-mute" />,
};

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="stack" className="border-t border-line py-16 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-faint">
            04 · Core Toolkit
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            The Tech Stack Grid
          </h2>
          <p className="mt-3 text-base leading-relaxed text-mute">
            Every tool below is tied to a live system—click any link to jump
            directly to the architecture where it runs.
          </p>
        </motion.div>

        {/* One-line color legend above the grid */}
        <div className="mt-6 flex flex-wrap items-center gap-6 text-xs font-medium text-mute">
          <a
            href="#real-estate-ai"
            className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-re" />
            <span>Osmida AI</span>
          </a>
          <a
            href="#deepfake-forensic"
            className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-df" />
            <span>Deepfake AI</span>
          </a>
          <a
            href="#home-services"
            className="inline-flex items-center gap-2 transition-colors hover:text-ink"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-hs" />
            <span>Home Services</span>
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card flex h-full flex-col rounded-2xl p-5"
            >
              <div className="flex items-center gap-2.5 border-b border-line pb-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-raised">
                  {CATEGORY_ICONS[category.title]}
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-ink">
                  {category.title}
                </h3>
              </div>

              <ul className="mt-3 flex-1 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2 rounded-lg bg-raised px-3 py-2.5"
                  >
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-ink">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          PROJECT_DOT_CLASS[item.accentKey]
                        }`}
                      />
                      <span>{item.name}</span>
                    </span>
                    <a
                      href={`#${item.projectId}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs text-blue transition-colors hover:underline"
                    >
                      <span>{item.projectTag}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
