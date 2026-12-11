"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Lock,
  Mic,
  UserCheck,
  Cpu,
  ShieldCheck,
  MapPin,
  CreditCard,
  Activity,
  Database,
} from "lucide-react";

export function RealEstateVisual() {
  const [handoff, setHandoff] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="rounded-xl bg-[#0B0F19]/80 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            osmida-saas · tenant-console
          </span>
        </div>
        <button
          type="button"
          onClick={() => setHandoff((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
            handoff
              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
              : "border-blue-500/30 bg-blue-500/10 text-blue-300"
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" />
          <span>{handoff ? "Human Handoff: ON" : "AI Auto-Pilot: ON"}</span>
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-6 divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <div className="pt-1 sm:pr-4">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Concurrency Guard</span>
            <Lock className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <p className="mt-2 font-mono text-sm font-semibold text-[#F9FAFB]">
            Postgres Row-Level Lock (90s)
          </p>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              initial={{ width: "35%" }}
              animate={
                prefersReducedMotion
                  ? { width: "60%" }
                  : { width: ["25%", "82%", "40%"] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-full rounded-full bg-blue-500"
            />
          </div>
          <p className="mt-2 text-xs text-emerald-400">
            4.0s debounce · 0 race conditions
          </p>
        </div>

        <div className="pt-4 sm:px-4 sm:pt-1">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>Whisper STT Pipeline</span>
            <Mic className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <p className="mt-2 text-sm text-[#F9FAFB]">
            &ldquo;3BHK Indiranagar, budget 2.8Cr&rdquo;
          </p>
          <p className="mt-2 font-mono text-xs text-blue-400">
            hi-IN → Dynamic Prompt (EN)
          </p>
        </div>

        <div className="pt-4 sm:pl-4 sm:pt-1">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>AI Lead Coach + PGVector</span>
            <Database className="h-3.5 w-3.5 text-blue-400" />
          </div>
          <p className="mt-2 text-sm text-[#F9FAFB]">
            buyer_intent · closing_tips
          </p>
          <p className="mt-2 font-mono text-xs text-emerald-400">
            {handoff ? "AI paused · Escalation phone" : "Smart Playbook fallback ready"}
          </p>
        </div>
      </div>
    </div>
  );
}

const FFT_BARS = [92, 78, 64, 51, 44, 68, 86, 73, 55, 42, 36, 48];

export function DeepfakeVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="rounded-xl bg-[#0B0F19]/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-emerald-400" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            RadialFrequencyExtractor · 2D FFT
          </span>
        </div>
        <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-400">
          v2 Fusion: 90.31% acc
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 divide-y divide-white/[0.06] sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {/* GradCAM Spatial Saliency */}
        <div className="flex flex-col items-center justify-between sm:pr-4">
          <span className="self-start text-xs font-medium text-slate-300">
            GradCAM Spatial Saliency
          </span>
          <div className="relative my-4 flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-[#111827]">
            <motion.div
              animate={
                prefersReducedMotion
                  ? false
                  : { scale: [1, 1.1, 1], opacity: [0.55, 0.85, 0.55] }
              }
              transition={{ duration: 2.8, repeat: Infinity }}
              className="absolute h-20 w-20 rounded-full bg-gradient-to-tr from-blue-500/45 via-emerald-400/50 to-rose-500/60 blur-md"
            />
            <div className="relative h-14 w-12 rounded-full border border-white/25 bg-white/[0.04]" />
          </div>
          <div className="w-full space-y-1 border-t border-white/[0.06] pt-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Backbones</span>
              <span className="font-mono text-blue-400">ResNet50 + CLIP</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">Keyframes</span>
              <span className="font-mono text-emerald-400">12 frames (~500 KB)</span>
            </div>
          </div>
        </div>

        {/* 2D FFT Radial Spectrum */}
        <div className="flex flex-col justify-between pt-4 sm:pl-4 sm:pt-0">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span>2D FFT Radial Spectrum</span>
            <Activity className="h-3.5 w-3.5 text-emerald-400" />
          </div>

          <div className="my-4 flex h-28 items-end gap-1.5">
            {FFT_BARS.map((height, idx) => (
              <motion.div
                key={idx}
                initial={{ height: "15%" }}
                whileInView={{ height: `${height}%` }}
                viewport={{ once: true }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.8, 1, 0.8] }
                }
                transition={{
                  height: { duration: 0.6, delay: idx * 0.04, ease: "easeOut" },
                  opacity: {
                    duration: 2.2,
                    delay: idx * 0.1,
                    repeat: Infinity,
                  },
                }}
                className={`flex-1 rounded-t-sm ${
                  idx >= 5 && idx <= 7 ? "bg-emerald-400" : "bg-blue-500/75"
                }`}
              />
            ))}
          </div>

          <div className="w-full space-y-1 border-t border-white/[0.06] pt-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-300">Scalar fusion</span>
              <span className="font-mono text-emerald-400">+8.7% F1 gain</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-300">CPU batching</span>
              <span className="font-mono text-blue-400">3–5× speedup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeServicesVisual() {
  return (
    <div className="rounded-xl bg-[#0B0F19]/80 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-blue-400" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            3-Portal Split · Admin + Customer
          </span>
        </div>
        <span className="rounded border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-300">
          scrypt + HttpOnly
        </span>
      </div>

      {/* Admin Dispatch Table */}
      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-blue-400">
          Admin Dispatch Board · Nellore Hubs
        </p>
        <div className="mt-2.5 divide-y divide-white/[0.05]">
          {[
            { name: "R. Kumar", zone: "Magunta Layout Hub", rank: "0.96", status: "Assigned" },
            { name: "S. Nair", zone: "Vedayapalem Hub", rank: "0.91", status: "Available" },
            { name: "A. Verma", zone: "Dargamitta Hub", rank: "0.88", status: "En Route" },
          ].map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <div>
                <p className="font-medium text-[#F9FAFB]">{partner.name}</p>
                <p className="flex items-center gap-1 text-xs text-slate-300">
                  <MapPin className="h-3 w-3 text-slate-400" />
                  {partner.zone}
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-slate-300">{partner.status}</span>
                <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-emerald-400">
                  rank {partner.rank}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Booking + Razorpay + MSG91 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4 text-xs">
        <div>
          <p className="font-medium text-[#F9FAFB]">
            Customer Flow: Kitchen &amp; Bath · ₹199/hr
          </p>
          <p className="mt-0.5 text-slate-300">
            MSG91 + WhatsApp OTP · Start OTP redacted in API
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md border border-blue-500/25 bg-blue-500/10 px-3 py-1.5 font-mono text-xs">
          <CreditCard className="h-3.5 w-3.5 text-blue-300" />
          <span className="text-blue-200">Razorpay</span>
          <span className="text-emerald-400">₹398</span>
        </div>
      </div>
    </div>
  );
}
