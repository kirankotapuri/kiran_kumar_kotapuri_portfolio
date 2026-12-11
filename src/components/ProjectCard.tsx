"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ExternalLink,
  GitBranch,
  CheckCircle2,
  ArrowRight,
  X,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { AnimatedStatValue } from "./AnimatedStatValue";
import { PROJECT_DOT_CLASS, type ProjectAccentKey, type ProjectItem } from "@/data/portfolio";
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

const ACCENT_STYLES: Record<
  ProjectAccentKey,
  {
    topBorder: string;
    badge: string;
  }
> = {
  re: {
    topBorder: "border-t-re",
    badge: "bg-re/12 text-re",
  },
  df: {
    topBorder: "border-t-df",
    badge: "bg-df/12 text-df",
  },
  hs: {
    topBorder: "border-t-hs",
    badge: "bg-hs/12 text-hs",
  },
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [archModalOpen, setArchModalOpen] = useState(false);
  const [showAllBullets, setShowAllBullets] = useState(false);
  const [selectedStepIdx, setSelectedStepIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const visibleBullets = showAllBullets
    ? project.deepDive
    : project.deepDive.slice(0, 2);
  const hiddenCount = Math.max(0, project.deepDive.length - 2);

  const accent = ACCENT_STYLES[project.accentKey];
  const dotClass = PROJECT_DOT_CLASS[project.accentKey];
  const isFlagship = index === 0;
  const flipRight = index === 2;

  const renderVisual = () => {
    if (project.id === "real-estate-ai") return <RealEstateVisual />;
    if (project.id === "deepfake-forensic") return <DeepfakeVisual />;
    return <HomeServicesVisual />;
  };

  const inlineArchitectureStrip = (
    <div className="border-t border-line pt-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-faint">
          System Architecture · Click any step
        </span>
        <button
          type="button"
          onClick={() => setArchModalOpen(true)}
          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-blue transition-colors hover:underline"
        >
          <GitBranch className="h-3.5 w-3.5" />
          <span>View full Mermaid diagram</span>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        {project.inlineFlow.map((step, idx) => {
          const isSelected = selectedStepIdx === idx;
          return (
            <React.Fragment key={step.label}>
              <motion.button
                type="button"
                onClick={() =>
                  setSelectedStepIdx((prev) => (prev === idx ? null : idx))
                }
                initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: idx * 0.07 }}
                className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  isSelected
                    ? "border border-blue bg-blue/15 text-ink"
                    : "border border-transparent bg-raised text-ink hover:border-line-strong"
                }`}
              >
                {step.label}
              </motion.button>
              {idx < project.inlineFlow.length - 1 && (
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scaleX: 0 }
                  }
                  whileInView={{ opacity: 1, scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: idx * 0.07 + 0.04 }}
                  className="inline-flex origin-left"
                >
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-blue" />
                </motion.span>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <AnimatePresence>
        {selectedStepIdx !== null && project.inlineFlow[selectedStepIdx] && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18 }}
            className="mt-3 flex items-start justify-between gap-3 rounded-lg border border-line bg-raised p-3.5 text-xs leading-relaxed text-mute"
          >
            <div>
              <span className="font-mono font-semibold text-blue">
                {project.inlineFlow[selectedStepIdx].label}:{" "}
              </span>
              <span>{project.inlineFlow[selectedStepIdx].detail}</span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedStepIdx(null)}
              aria-label="Close step detail"
              className="shrink-0 cursor-pointer text-faint hover:text-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const deepDiveBlock = (
    <div className="flex flex-col justify-between space-y-6">
      <div>
        <h4 className="text-xs font-semibold uppercase tracking-wider text-faint">
          Engineering Deep Dive
        </h4>
        <ul className="mt-3.5 space-y-3">
          {visibleBullets.map((bullet, idx) => (
            <motion.li
              key={idx}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.12 + idx * 0.08 }}
              className="flex items-start gap-2.5 text-[15px] leading-relaxed text-mute"
            >
              <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-green" />
              <span>{bullet}</span>
            </motion.li>
          ))}
        </ul>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setShowAllBullets((v) => !v)}
            className="mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-blue transition-colors hover:underline"
          >
            {showAllBullets ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Show less</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Show {hiddenCount} more</span>
              </>
            )}
          </button>
        )}

        {project.id === "home-services" && (
          <p className="mt-4 text-xs leading-relaxed text-mute">
            <span className="font-semibold text-amber">Honest note:</span>{" "}
            Admin mutation auth &amp; webhook idempotency are slated for the
            next hardening sprint; Partner auth is already scrypt + HttpOnly
            hardened.
          </p>
        )}
      </div>

      <div>
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-faint">
          Core Stack
        </p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 rounded-md bg-raised px-3 py-1.5 text-xs font-medium text-faint"
            >
              <span className={`h-2 w-2 rounded-full ${dotClass}`} />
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
        className={`surface-card scroll-mt-24 rounded-2xl border-t-2 ${accent.topBorder} ${
          isFlagship ? "p-8 sm:p-11" : "p-6 sm:p-8"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-start">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-semibold text-faint">
                {project.number}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium ${accent.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
                <span>{project.badge}</span>
              </span>
            </div>
            <h3
              className={`mt-3 font-bold tracking-tight text-ink ${
                isFlagship ? "text-3xl sm:text-5xl" : "text-2xl sm:text-3xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="mt-1.5 text-xs font-bold text-ink">
              {project.roleLine}
            </p>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-mute">
              {project.hook}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-transparent px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:bg-raised"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Repo</span>
                <ExternalLink className="h-3 w-3 text-faint" />
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-line-strong bg-transparent px-4 py-2 font-mono text-xs font-medium text-blue transition-colors hover:bg-raised"
            >
              <span>{project.liveLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Stat Panels: Transparent with single divider (result numbers in primary ink) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
          className="grid grid-cols-1 gap-4 border-y border-line py-5 sm:grid-cols-3"
        >
          {project.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-xs text-faint">{metric.label}</p>
              <div className="mt-1 flex items-center gap-2">
                <AnimatedStatValue
                  value={metric.value}
                  className={`font-mono font-semibold text-ink ${
                    isFlagship ? "text-3xl sm:text-4xl" : "text-lg sm:text-xl"
                  }`}
                />
                {metric.codeUrl && (
                  <a
                    href={metric.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View osmida_conversation_lock.sql on GitHub"
                    aria-label="View osmida_conversation_lock.sql on GitHub"
                    className="inline-flex items-center text-blue transition-colors hover:text-ink"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
              {metric.subtext && (
                <p className="mt-0.5 font-mono text-xs text-faint">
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

      {/* Full Mermaid Architecture Modal (bg-card #121A2B) */}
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
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3.5">
                <div>
                  <p className="font-mono text-xs text-blue">
                    SYSTEM ARCHITECTURE · MERMAID.JS
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-ink">
                    {project.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setArchModalOpen(false)}
                  className="rounded-lg border border-line p-1.5 text-mute transition-colors hover:text-ink"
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
