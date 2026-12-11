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
  Sparkles,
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

  useEffect(() => {
    if (prefersReducedMotion) return;

    const tick = () => {
      if (typeof document !== "undefined" && document.hidden) return;
      setBufferSec((prev) =>
        prev <= 0.4 ? 4.0 : Number((prev - 0.4).toFixed(1))
      );
    };

    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 flex flex-col items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#3B82F6]/50 bg-[#111827]">
              <Image
                src={PROFILE.avatarUrl}
                alt={PROFILE.name}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#243044] bg-[#111827] px-3.5 py-1 text-xs font-medium text-[#9CA3AF]">
              <Sparkles className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>{PROFILE.name} · Live AI Systems &amp; SaaS</span>
            </div>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-[#F9FAFB] sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            I build live AI systems and{" "}
            <span className="text-[#3B82F6]">
              multi-tenant SaaS platforms.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
            Full-Stack Engineer specializing in LLM orchestration, PyTorch,
            Next.js, and Supabase.
          </p>

          {/* Clear 3-tier button hierarchy */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
            >
              <span>View Live SaaS</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setDemoOpen(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#243044] bg-transparent px-5 py-2.5 text-sm font-medium text-[#F9FAFB] transition-colors hover:border-[#3B82F6]/60 hover:bg-[#111827]"
            >
              <Play className="h-4 w-4 text-[#10B981]" />
              <span>Watch 2-Min Demo</span>
            </button>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium text-[#9CA3AF] transition-colors hover:text-[#F9FAFB]"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>

          {/* Row of verifiable facts */}
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-5 border-t border-[#243044] pt-6 sm:grid-cols-4">
            {HERO_FACTS.map((fact) => (
              <div key={fact.label} className="text-center">
                <p className="font-mono text-base font-semibold text-[#F9FAFB] sm:text-lg">
                  {fact.value}
                </p>
                <p className="mt-0.5 text-xs text-[#9CA3AF]">{fact.label}</p>
                {fact.subtext && (
                  <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                    {fact.subtext}
                  </p>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Split-Screen Visual (no nested borders — background & gap separation) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="mt-12 lg:mt-16"
        >
          <div className="surface-card overflow-hidden rounded-2xl border-t-[#3B82F6]">
            {/* Window Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#0B0F19] px-5 py-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#243044]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#243044]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#243044]" />
                <span className="ml-2 font-mono text-xs text-[#9CA3AF]">
                  osmida-control-plane · live-telemetry
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#10B981]">
                <span className="relative flex h-2 w-2">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75 ${
                      prefersReducedMotion ? "" : "animate-ping"
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
                </span>
                <Activity className="h-3.5 w-3.5" />
                <span>Postgres Lock Active</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 bg-[#111827] p-4 sm:p-6 lg:grid-cols-12">
              {/* Left: Next.js Dashboard (separated by background, no nested border) */}
              <div className="rounded-xl bg-[#0B0F19] p-5 sm:p-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
                      Next.js Tenant Dashboard
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-[#F9FAFB]">
                      Live Orchestration &amp; Lock Telemetry
                    </h3>
                  </div>
                  <span className="rounded-md bg-[#10B981]/10 px-2.5 py-1 font-mono text-xs text-[#10B981]">
                    0 duplicate replies
                  </span>
                </div>

                {/* Live telemetry strip with DB table proof */}
                <div className="mt-5 grid grid-cols-1 gap-4 bg-[#111827] p-4 rounded-lg sm:grid-cols-3">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Buffer window</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#F9FAFB]">
                      {bufferSec.toFixed(1)}s
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                      (osmida_message_buffer)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF]">PG row lock</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#3B82F6]">
                      90s Lock
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                      (osmida_conversation_lock)
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#9CA3AF]">Whisper STT</p>
                    <p className="mt-1 font-mono text-lg font-semibold text-[#10B981]">
                      12 langs
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#9CA3AF]">
                      (osmida_message_buffer)
                    </p>
                  </div>
                </div>

                {/* Active Queue Rows */}
                <div className="mt-4 space-y-2">
                  {[
                    {
                      tenant: "Prestige Realty · BLR",
                      state: "LOCKED (90s)",
                      lang: "en/hi",
                      action: "AI Qualified",
                    },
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
                      className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#111827] px-3.5 py-2.5 text-sm"
                    >
                      <span className="font-medium text-[#F9FAFB]">
                        {row.tenant}
                      </span>
                      <div className="flex items-center gap-3 font-mono text-xs">
                        <span className="hidden text-[#9CA3AF] sm:inline">
                          {row.lang}
                        </span>
                        <span className="text-[#3B82F6]">{row.state}</span>
                        <span className="text-[#10B981]">{row.action}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: WhatsApp AI Chat (separated by background, no nested border) */}
              <div className="flex flex-col justify-between rounded-xl bg-[#0B0F19] p-5 sm:p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#10B981]/15 font-mono text-xs font-bold text-[#10B981]">
                        WA
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F9FAFB]">
                          WhatsApp Cloud API
                        </p>
                        <p className="text-xs text-[#10B981]">
                          ● n8n LangChain + PGVector
                        </p>
                      </div>
                    </div>
                    <Lock className="h-4 w-4 text-[#3B82F6]" />
                  </div>

                  <div className="mt-3 space-y-3 text-sm">
                    <div className="max-w-[90%] rounded-xl rounded-tl-sm bg-[#111827] px-3.5 py-2.5 text-[#F9FAFB]">
                      <div className="mb-1 flex items-center gap-1.5 text-xs text-[#3B82F6]">
                        <Mic className="h-3.5 w-3.5" />
                        <span>Voice Note (0:09) · Whisper STT</span>
                      </div>
                      &ldquo;Looking for a 3BHK near Whitefield under 2.4Cr,
                      ready to move.&rdquo;
                    </div>

                    <div className="max-w-[85%] rounded-xl rounded-tl-sm bg-[#111827] px-3.5 py-2.5 text-[#9CA3AF]">
                      &ldquo;Also need EV parking + site visit this Sat.&rdquo;
                      <span className="mt-1 block font-mono text-xs text-[#F59E0B]">
                        ↳ Merged in {bufferSec.toFixed(1)}s buffer
                      </span>
                    </div>

                    <div className="ml-auto max-w-[92%] rounded-xl rounded-tr-sm bg-[#2563EB]/20 px-3.5 py-2.5 text-[#F9FAFB]">
                      <p>
                        Shortlisted 2 ready-to-move 3BHKs in Whitefield with EV
                        bays (₹2.1Cr &amp; ₹2.35Cr). Shall I lock Saturday 11 AM?
                      </p>
                      <div className="mt-1 flex items-center justify-end gap-1 font-mono text-xs text-[#3B82F6]">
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
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-2 text-xs text-[#9CA3AF]">
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#3B82F6]" />
              <span>{PROFILE.education}</span>
            </div>
            <span className="font-mono text-xs text-[#9CA3AF]">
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
              <div className="flex items-center justify-between border-b border-[#243044] pb-4">
                <div>
                  <p className="font-mono text-xs text-[#10B981]">
                    2-MIN ARCHITECTURE WALKTHROUGH
                  </p>
                  <h3 className="mt-0.5 text-lg font-semibold text-[#F9FAFB]">
                    Osmida AI &amp; DeepfakeForensic Demo
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDemoOpen(false)}
                  className="rounded-lg border border-[#243044] p-1.5 text-[#9CA3AF] transition-colors hover:text-white"
                  aria-label="Close modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex aspect-video flex-col items-center justify-center rounded-xl bg-[#0B0F19] p-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB]/15 text-[#3B82F6]">
                  <Play className="h-6 w-6 fill-current" />
                </div>
                {PROFILE.demoVideoUrl ? (
                  <>
                    <p className="mt-4 text-sm font-medium text-[#F9FAFB]">
                      Watch the 2-minute live walkthrough
                    </p>
                    <p className="mt-1.5 max-w-md text-xs text-[#9CA3AF]">
                      Covers the 4s message buffer, 90s Postgres lock, 2D FFT
                      spectral pipeline, and 3-portal dispatch flow.
                    </p>
                    <a
                      href={PROFILE.demoVideoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
                    >
                      <span>Watch Loom Walkthrough</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </>
                ) : (
                  <>
                    <p className="mt-4 text-sm font-medium text-[#F9FAFB]">
                      2-Min Loom Walkthrough — Recording Today
                    </p>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#9CA3AF]">
                      Covers the 4s message buffer, 90s Postgres lock, 2D FFT
                      spectral pipeline, and 3-portal dispatch flow. Meanwhile,
                      explore the live deployments below.
                    </p>
                    <a
                      href="#projects"
                      onClick={() => setDemoOpen(false)}
                      className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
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
