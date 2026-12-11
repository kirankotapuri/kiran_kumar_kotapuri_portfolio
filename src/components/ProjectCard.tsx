"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  GitBranch,
  CheckCircle2,
  ArrowRight,
  X,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import type { ProjectItem } from "@/data/portfolio";
import { MermaidDiagram } from "./MermaidDiagram";
import {
  RealEstateVisual,
  DeepfakeVisual,
  HomeServicesVisual,
} from "./ProjectVisuals";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const ACCENT_STYLES = {
  blue: {
    topBorder: "border-t-[#3B82F6]",
    badge: "bg-[#3B82F6]/15 text-[#3B82F6]",
    metricValue: "text-[#3B82F6]",
    check: "text-[#3B82F6]",
    dot: "bg-[#3B82F6]",
    liveBtn:
      "border-[#3B82F6]/40 bg-[#3B82F6]/10 text-[#3B82F6] hover:bg-[#3B82F6]/20",
  },
  emerald: {
    topBorder: "border-t-[#10B981]",
    badge: "bg-[#10B981]/15 text-[#10B981]",
    metricValue: "text-[#10B981]",
    check: "text-[#10B981]",
    dot: "bg-[#10B981]",
    liveBtn:
      "border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20",
  },
  amber: {
    topBorder: "border-t-[#F59E0B]",
    badge: "bg-[#F59E0B]/15 text-[#F59E0B]",
    metricValue: "text-[#F59E0B]",
    check: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    liveBtn:
      "border-[#F59E0B]/40 bg-[#F59E0B]/10 text-[#F59E0B] hover:bg-[#F59E0B]/20",
  },
} as const;

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [archModalOpen, setArchModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const accent = ACCENT_STYLES[project.accentColor];
  const isFlagship = index === 0;
  const flipRight = index === 2;

  const renderVisual = () => {
    if (project.id === "real-estate-ai") return <RealEstateVisual />;
    if (project.id === "deepfake-forensic") return <DeepfakeVisual />;
    return <HomeServicesVisual />;
  };

  const inlineArchitectureStrip = (
    <div className="pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
          System Architecture
        </span>
        <button
          type="button"
          onClick={() => setArchModalOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#3B82F6] transition-colors hover:text-blue-400"
        >
          <GitBranch className="h-3.5 w-3.5" />
          <span>View full Mermaid diagram</span>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {project.inlineFlow.map((node, idx) => (
          <React.Fragment key={node}>
            <span className="rounded-md bg-[#0B0F19] px-3 py-1.5 font-mono text-xs text-[#F9FAFB]">
              {node}
            </span>
            {idx < project.inlineFlow.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const deepDiveBlock = (
    <div className="flex flex-col justify-between space-y-6">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
          Engineering Deep Dive
        </h4>
        <ul className="mt-3.5 space-y-3">
          {project.deepDive.map((bullet, idx) => (
            <motion.li
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.16 + idx * 0.08 }}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#F9FAFB]"
            >
              <CheckCircle2
                className={`mt-1 h-4 w-4 shrink-0 ${accent.check}`}
              />
              <span>{bullet}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#9CA3AF]">
          Core Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 rounded-md bg-[#0B0F19] px-3 py-1.5 text-xs font-medium text-[#F9FAFB]"
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <motion.article
        id={project.id}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45 }}
        className={`surface-card scroll-mt-24 rounded-2xl border-t ${accent.topBorder} ${
          isFlagship ? "p-7 sm:p-10" : "p-6 sm:p-8"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-[#9CA3AF]">
                {project.number}
              </span>
              <span
                className={`inline-flex items-center rounded-full px-3 py-0.5 text-xs font-medium ${accent.badge}`}
              >
                {project.badge}
              </span>
            </div>
            <h3
              className={`mt-3 font-bold tracking-tight text-[#F9FAFB] ${
                isFlagship ? "text-2xl sm:text-4xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#9CA3AF]">
              {project.hook}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#243044] bg-[#0B0F19] px-3.5 py-2 font-mono text-xs font-medium text-[#F9FAFB] transition-colors hover:border-[#9CA3AF]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Repo</span>
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-colors ${accent.liveBtn}`}
            >
              <span>{project.liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Metrics Strip (separated by background & gap, no inner borders) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="grid grid-cols-1 gap-4 rounded-xl bg-[#0B0F19] p-4 sm:grid-cols-3 sm:p-5"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-[#9CA3AF]">{metric.label}</p>
              <p
                className={`mt-1 font-mono font-semibold ${accent.metricValue} ${
                  isFlagship ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
                }`}
              >
                {metric.value}
              </p>
              {metric.subtext && (
                <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                  {metric.subtext}
                </p>
              )}
            </div>
          ))}
        </motion.div>

        {/* Varied Project Layout Rhythm */}
        {isFlagship ? (
          <div className="mt-6 space-y-6">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              {renderVisual()}
            </motion.div>
            {inlineArchitectureStrip}
            <div className="pt-2">{deepDiveBlock}</div>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className={`lg:col-span-6 ${flipRight ? "lg:order-2" : ""}`}
              >
                {renderVisual()}
              </motion.div>

              <div className={`lg:col-span-6 ${flipRight ? "lg:order-1" : ""}`}>
                {deepDiveBlock}
              </div>
            </div>
            {inlineArchitectureStrip}
          </div>
        )}
      </motion.article>

      {/* Full Mermaid Architecture Modal */}
      <AnimatePresence>
        {archModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setArchModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-4xl rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-[#243044] pb-3.5">
                <div>
                  <p className="font-mono text-xs text-[#3B82F6]">
                    SYSTEM ARCHITECTURE · MERMAID.JS
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[#F9FAFB]">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArchModalOpen(false)}
                  className="rounded-lg border border-[#243044] p-1.5 text-[#9CA3AF] transition-colors hover:text-white"
                  aria-label="Close architecture modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <MermaidDiagram
                chart={project.mermaidDiagram}
                caption={project.architectureCaption}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
