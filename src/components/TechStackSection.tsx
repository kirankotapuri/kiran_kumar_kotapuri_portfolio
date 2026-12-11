"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Brain, Layout, Database, Cloud, ArrowUpRight } from "lucide-react";
import { TECH_STACK } from "@/data/portfolio";

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  "AI & ML": <Brain className="h-4 w-4 text-[#3B82F6]" />,
  Frontend: <Layout className="h-4 w-4 text-[#10B981]" />,
  "Backend & Data": <Database className="h-4 w-4 text-[#3B82F6]" />,
  "DevOps & Edge": <Cloud className="h-4 w-4 text-[#F59E0B]" />,
};

export function TechStackSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="stack"
      className="border-t border-[#243044] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
            04 · Core Toolkit
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
            The Tech Stack Grid
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
            Every tool below is tied to a live system—click any tag to jump
            directly to the architecture where it runs.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="surface-card flex h-full flex-col rounded-2xl border-t-white/10 p-5"
            >
              <div className="flex items-center gap-2.5 pb-4">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B0F19]">
                  {CATEGORY_ICONS[category.title]}
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-[#F9FAFB]">
                  {category.title}
                </h3>
              </div>

              <ul className="flex-1 space-y-2.5">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2 rounded-lg bg-[#0B0F19] px-3 py-2.5"
                  >
                    <span className="text-xs font-medium text-[#F9FAFB]">
                      {item.name}
                    </span>
                    <a
                      href={`#${item.projectId}`}
                      className="inline-flex shrink-0 items-center gap-1 text-xs text-[#3B82F6] transition-colors hover:text-blue-400"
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
