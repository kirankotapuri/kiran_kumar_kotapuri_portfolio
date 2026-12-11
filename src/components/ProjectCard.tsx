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

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [archModalOpen, setArchModalOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const isEmerald = project.accentColor === "emerald";
  const isFlagship = index === 0;
  const flipRight = index === 2;

  const renderVisual = () => {
    if (project.id === "real-estate-ai") return <RealEstateVisual />;
    if (project.id === "deepfake-forensic") return <DeepfakeVisual />;
    return <HomeServicesVisual />;
  };

  const inlineArchitectureStrip = (
    <div className="border-t border-white/[0.06] pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-300">
          System Architecture
        </span>
        <button
          type="button"
          onClick={() => setArchModalOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-blue-400 transition-colors hover:text-blue-300"
        >
          <GitBranch className="h-3.5 w-3.5" />
          <span>View full Mermaid diagram</span>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {project.inlineFlow.map((node, idx) => (
          <React.Fragment key={node}>
            <span className="rounded-md border border-white/10 bg-[#0B0F19] px-2.5 py-1 font-mono text-xs text-[#F9FAFB]">
              {node}
            </span>
            {idx < project.inlineFlow.length - 1 && (
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue-400" />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const deepDiveBlock = (
    <div className="flex flex-col justify-between space-y-5">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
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
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#F9FAFB]/90"
            >
              <CheckCircle2
                className={`mt-1 h-4 w-4 shrink-0 ${
                  isEmerald ? "text-emerald-400" : "text-blue-400"
                }`}
              />
              <span>{bullet}</span>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="border-t border-white/[0.06] pt-4">
        <p className="mb-2.5 text-xs font-medium uppercase tracking-wider text-slate-300">
          Core Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-white/[0.05] px-2.5 py-1 font-mono text-xs text-slate-200"
            >
              {tech}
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
        className={`glass-card scroll-mt-24 rounded-2xl transition-all duration-300 ${
          isFlagship ? "p-6 sm:p-9" : "p-6 sm:p-8"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-slate-300">
                {project.number}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-3 py-0.5 text-xs font-medium ${
                  isEmerald
                    ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                    : "border-blue-500/30 bg-blue-500/10 text-blue-300"
                }`}
              >
                {project.badge}
              </span>
            </div>
            <h3 className="mt-3 text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-3xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-slate-300">
              {project.hook}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.03] px-3.5 py-2 font-mono text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Repo</span>
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 font-mono text-xs font-medium transition-all ${
                isEmerald
                  ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:border-emerald-400 hover:bg-emerald-500/20"
                  : "border-blue-500/30 bg-blue-500/10 text-blue-300 hover:border-blue-400 hover:bg-blue-500/20"
              }`}
            >
              <span>{project.liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Sequenced Step 1: Quantified Metrics Strip (dividers, not nested cards) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="grid grid-cols-1 gap-4 border-b border-white/[0.06] py-5 sm:grid-cols-3"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-slate-300">{metric.label}</p>
              <p
                className={`mt-1 font-mono text-lg font-semibold ${
                  isEmerald ? "text-emerald-400" : "text-blue-400"
                }`}
              >
                {metric.value}
              </p>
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
            <div className="border-t border-white/[0.06] pt-6">
              {deepDiveBlock}
            </div>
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
              className="glass-card w-full max-w-4xl rounded-2xl p-6"
            >
              <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                <div>
                  <p className="font-mono text-xs text-blue-400">
                    SYSTEM ARCHITECTURE · MERMAID.JS
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[#F9FAFB]">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArchModalOpen(false)}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 transition-colors hover:text-white"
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
