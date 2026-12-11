"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Play,
  Lock,
  Mic,
  CheckCheck,
  X,
  Activity,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { HERO_FACTS, PROFILE } from "@/data/portfolio";

export function HeroSection() {
  const [demoOpen, setDemoOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [bufferSec, setBufferSec] = useState(4.0);
  const [lockSec, setLockSec] = useState(90);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const tick = () => {
      if (typeof document !== "undefined" && document.hidden) return;
      setBufferSec((prev) =>
        prev <= 0.5 ? 4.0 : Number((prev - 0.5).toFixed(1))
      );
      setLockSec((prev) => (prev <= 75 ? 90 : prev - 1));
    };

    const id = setInterval(tick, 1500);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden py-16 lg:py-20">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 flex flex-col items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-line-strong bg-card">
              <Image
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1 text-xs font-medium text-mute">
              <span className="h-2 w-2 rounded-full bg-green" />
              <span className="text-green">Open to roles</span>
              <span className="text-faint">·</span>
              <span>{PROFILE.name}</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            I build live AI systems and{" "}
            <span className="text-blue">multi-tenant SaaS</span> platforms.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-mute sm:text-lg">
            Full-Stack Engineer specializing in LLM orchestration, PyTorch,
            Next.js, and Supabase.
          </p>

          {/* Clear 3-tier button hierarchy */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-btn px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <span>View Live SaaS</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-card"
            >
              <Play className="h-4 w-4 text-green" />
              <span>Watch 2-Min Demo</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-mute transition-colors hover:text-ink"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Row of verifiable facts */}
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-5 border-t border-line pt-6 sm:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label} className="text-center">
                <p className="font-mono text-base font-semibold text-ink sm:text-lg">
                  {fact.value}
                </p>
                <p className="mt-0.5 text-xs text-mute">{fact.label}</p>
                {fact.subtext && (
                  <p className="mt-0.5 font-mono text-xs text-faint">
                    {fact.subtext}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Split-Screen Hero Dashboard (Raised #172033, Border #26324A, single glow on active step) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
          className="mt-12"
        >
          <div className="overflow-hidden rounded-2xl border border-line bg-raised">
            {/* Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-card px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
                <span className="ml-2 font-mono text-xs text-faint">
                  osmida-control-plane · live-telemetry
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-green">
                <Activity className="h-3.5 w-3.5" />
                <span>Live · Postgres Lock Active</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
              {/* Left: Next.js Dashboard (no nested borders) */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-faint">
                      Next.js Tenant Dashboard
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-ink">
                      Live Orchestration &amp; Lock Telemetry
                    </h3>
                  </div>
                  <span className="rounded-md bg-green/12 px-2.5 py-1 font-mono text-xs text-green">
                    0 duplicate replies
                  </span>
                </div>

                {/* Transparent stat strip with single divider */}
                <div className="mt-5 grid grid-cols-1 gap-4 border-y border-line py-4 sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-faint">Buffer window</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-ink">
                      {bufferSec.toFixed(1)}s
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-faint">
                      (osmida_message_buffer)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-faint">PG row lock</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-ink">
                      {lockSec}s Lock
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-faint">
                      (osmida_conversation_lock)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-faint">Whisper STT</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-ink">
                      12 langs
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-faint">
                      (osmida_message_buffer)
                    </p>
                  </div>
                </div>

                {/* Active Queue Rows (only active pipeline step has blue glow) */}
                <div className="mt-4 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-card px-3.5 py-2.5 text-sm shadow-[0_0_16px_-4px_rgba(96,165,250,0.35)]">
                    <span className="font-medium text-ink">
                      Prestige Realty · BLR
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span className="hidden text-faint sm:inline">en/hi</span>
                      <span className="text-blue">ACTIVE · LOCKED ({lockSec}s)</span>
                      <span className="text-green">AI Qualified</span>
                    </div>
                  </div>
                  {[
                    {
                      tenant: "Sobha Partner Desk",
                      state: `BUFFER (${bufferSec.toFixed(1)}s)`,
                      lang: "kn/en",
                      action: "Whisper STT",
                    },
                    {
                      tenant: "Brigade West Lead",
                      state: "HANDOFF",
                      lang: "en",
                      action: "Human Agent",
                    },
                  ].map((row) => (
                    <div
                      key={row.tenant}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-card px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-medium text-ink">{row.tenant}</span>
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="hidden text-faint sm:inline">
                          {row.lang}
                        </span>
                        <span className="text-mute">{row.state}</span>
                        <span className="text-green">{row.action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: WhatsApp AI Chat */}
              <div className="flex flex-col justify-between border-t border-line pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                <div>
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green/12 font-mono text-xs font-bold text-green">
                        WA
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink">
                          WhatsApp Cloud API
                        </p>
                        <p className="text-xs text-green">
                          Live · n8n LangChain + PGVector
                        </p>
                      </div>
                    </div>
                    <Lock className="h-4 w-4 text-faint" />
                  </div>

                  <div className="mt-3 space-y-3 text-sm">
                    <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-card px-3.5 py-2.5 text-ink">
                      <div className="mb-1 flex items-center gap-1.5 text-xs text-blue">
                        <Mic className="h-3.5 w-3.5" />
                        <span>Voice Note (0:09) · Whisper STT</span>
                      </div>
                      &ldquo;Looking for a 3BHK near Whitefield under 2.4Cr,
                      ready to move.&rdquo;
                    </div>

                    <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-card px-3.5 py-2.5 text-mute">
                      &ldquo;Also need EV parking + site visit this Sat.&rdquo;
                      <span className="mt-1 block font-mono text-xs text-amber">
                        ↳ Merged in {bufferSec.toFixed(1)}s buffer
                      </span>
                    </div>

                    <div className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-btn/20 px-3.5 py-2.5 text-ink">
                      <p>
                        Shortlisted 2 ready-to-move 3BHKs in Whitefield with EV
                        bays (₹2.1Cr &amp; ₹2.35Cr). Shall I lock Saturday 11 AM?
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1 font-mono text-xs text-blue">
                        <span>13:42</span>
                        <CheckCheck className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education row integrated cleanly at bottom of Hero */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-faint">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-blue" />
              <span>{PROFILE.education}</span>
            </div>
            <span className="font-mono text-xs text-faint">
              Bengaluru, India · 3 Live Systems
            </span>
          </div>
        </motion.div>
      </div>

      {/* 2-Min Demo Modal */}
      <AnimatePresence>
        {demoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setDemoOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-2xl rounded-2xl p-6"
            >
              <div className="flex items-center justify-between border-b border-line pb-4">
                <div>
                  <p className="font-mono text-xs text-green">
                    2-MIN ARCHITECTURE WALKTHROUGH
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-ink">
                    Osmida AI &amp; DeepfakeForensic Demo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoOpen(false)}
                  className="rounded-lg border border-line p-1.5 text-mute transition-colors hover:text-ink"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex aspect-video flex-col items-center justify-center rounded-xl bg-raised p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-btn/20 text-blue">
                  <Play className="h-6 w-6 fill-current" />
                </div>
                {PROFILE.demoVideoUrl ? (
                  <>
                    <p className="mt-4 text-sm font-medium text-ink">
                      Watch the 2-minute live walkthrough
                    </p>
                    <p className="mt-1.5 max-w-md text-xs text-mute">
                      Covers the 4s message buffer, 90s Postgres lock, 2D FFT
                      spectral pipeline, and 3-portal dispatch flow.
                    </p>
                    <a
                      href={PROFILE.demoVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-btn px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      <span>Watch Loom Walkthrough</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-sm font-medium text-ink">
                      2-Min Loom Walkthrough — Recording Today
                    </p>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-mute">
                      Covers the 4s message buffer, 90s Postgres lock, 2D FFT
                      spectral pipeline, and 3-portal dispatch flow. Meanwhile,
                      explore the live deployments below.
                    </p>
                    <a
                      href="#projects"
                      onClick={() => setDemoOpen(false)}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-btn px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      <span>Explore Live Systems</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
