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
    <div className="rounded-xl bg-[#0B0F19] p-6 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3B82F6]" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            osmida-saas · tenant-console
          </span>
        </div>
        <button
          type="button"
          onClick={() => setHandoff((v) => !v)}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
            handoff
              ? "bg-[#10B981]/15 text-[#10B981]"
              : "bg-[#3B82F6]/15 text-[#3B82F6]"
          }`}
        >
          <UserCheck className="h-3.5 w-3.5" />
          <span>{handoff ? "Human Handoff: ON" : "AI Auto-Pilot: ON"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-[#111827] p-4">
          <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>Concurrency Guard</span>
            <Lock className="h-3.5 w-3.5 text-[#3B82F6]" />
          </div>
          <p className="mt-2 font-mono text-sm font-semibold text-[#F9FAFB]">
            PG Conversation Lock (90s)
          </p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#0B0F19]">
            <motion.div
              initial={{ width: "35%" }}
              animate={
                prefersReducedMotion
                  ? { width: "60%" }
                  : { width: ["25%", "82%", "40%"] }
              }
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="h-full rounded-full bg-[#3B82F6]"
            />
          </div>
          <p className="mt-2.5 font-mono text-xs text-[#9CA3AF]">
            (Table: osmida_conversation_lock)
          </p>
        </div>

        <div className="rounded-lg bg-[#111827] p-4">
          <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>Whisper STT Pipeline</span>
            <Mic className="h-3.5 w-3.5 text-[#10B981]" />
          </div>
          <p className="mt-2 text-sm text-[#F9FAFB]">
            &ldquo;3BHK Indiranagar, budget 2.8Cr&rdquo;
          </p>
          <p className="mt-3 font-mono text-xs text-[#3B82F6]">
            4s Buffer · hi-IN → EN
          </p>
          <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
            (Table: osmida_message_buffer)
          </p>
        </div>

        <div className="rounded-lg bg-[#111827] p-4">
          <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>AI Lead Coach + PGVector</span>
            <Database className="h-3.5 w-3.5 text-[#3B82F6]" />
          </div>
          <p className="mt-2 font-mono text-sm text-[#F9FAFB]">
            buyer_intent · closing_tips
          </p>
          <p className="mt-3 font-mono text-xs text-[#10B981]">
            {handoff
              ? "AI paused · Escalation phone"
              : "Smart Playbook fallback ready"}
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
    <div className="rounded-xl bg-[#0B0F19] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-[#10B981]" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            RadialFrequencyExtractor · 2D FFT
          </span>
        </div>
        <span className="rounded bg-[#10B981]/15 px-2.5 py-1 font-mono text-xs text-[#10B981]">
          v2 Fusion: 90.31% acc
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* GradCAM Spatial Saliency */}
        <div className="flex flex-col items-center justify-between rounded-lg bg-[#111827] p-4">
          <span className="self-start text-xs font-medium text-[#9CA3AF]">
            GradCAM Spatial Saliency
          </span>
          <div className="relative my-4 flex h-24 w-24 items-center justify-center rounded-full bg-[#0B0F19]">
            <motion.div
              animate={
                prefersReducedMotion
                  ? false
                  : { scale: [1, 1.1, 1], opacity: [0.55, 0.85, 0.55] }
              }
              transition={{ duration: 2.8, repeat: Infinity }}
              className="absolute h-16 w-16 rounded-full bg-gradient-to-tr from-[#3B82F6]/45 via-[#10B981]/50 to-rose-500/60 blur-md"
            />
            <div className="relative h-12 w-10 rounded-full bg-white/[0.06]" />
          </div>
          <div className="w-full space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#9CA3AF]">Backbones</span>
              <span className="font-mono text-[#F9FAFB]">ResNet50 + CLIP</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9CA3AF]">Keyframes</span>
              <span className="font-mono text-[#10B981]">12 frames (~500 KB)</span>
            </div>
          </div>
        </div>

        {/* 2D FFT Radial Spectrum */}
        <div className="flex flex-col justify-between rounded-lg bg-[#111827] p-4">
          <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>2D FFT Radial Spectrum</span>
            <Activity className="h-3.5 w-3.5 text-[#10B981]" />
          </div>

          <div className="my-4 flex h-24 items-end gap-1.5">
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
                  idx >= 5 && idx <= 7 ? "bg-[#10B981]" : "bg-[#10B981]/40"
                }`}
              />
            ))}
          </div>

          <div className="w-full space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#9CA3AF]">Scalar fusion</span>
              <span className="font-mono text-[#10B981]">+8.7% F1 gain</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#9CA3AF]">CPU batching</span>
              <span className="font-mono text-[#F9FAFB]">3–5× speedup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeServicesVisual() {
  return (
    <div className="rounded-xl bg-[#0B0F19] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#F59E0B]" />
          <span className="font-mono text-xs text-[#F9FAFB]">
            3-Portal Split · Admin + Customer
          </span>
        </div>
        <span className="rounded bg-[#F59E0B]/15 px-2.5 py-1 font-mono text-xs text-[#F59E0B]">
          scrypt + HttpOnly
        </span>
      </div>

      {/* Admin Dispatch Table */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
          Admin Dispatch Board · Nellore Hubs
        </p>
        <div className="mt-2.5 space-y-2">
          {[
            { name: "R. Kumar", zone: "Magunta Layout Hub", rank: "0.96", status: "Assigned" },
            { name: "S. Nair", zone: "Vedayapalem Hub", rank: "0.91", status: "Available" },
            { name: "A. Verma", zone: "Dargamitta Hub", rank: "0.88", status: "En Route" },
          ].map((partner) => (
            <div
              key={partner.name}
              className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#111827] px-3.5 py-2.5 text-sm"
            >
              <div>
                <p className="font-medium text-[#F9FAFB]">{partner.name}</p>
                <p className="flex items-center gap-1 text-xs text-[#9CA3AF]">
                  <MapPin className="h-3 w-3 text-[#F59E0B]" />
                  {partner.zone}
                </p>
              </div>
              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-[#9CA3AF]">{partner.status}</span>
                <span className="rounded bg-[#F59E0B]/15 px-2 py-0.5 text-[#F59E0B]">
                  rank {partner.rank}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Customer Booking + Razorpay + MSG91 */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#111827] px-3.5 py-3 text-xs">
        <div>
          <p className="font-medium text-[#F9FAFB]">
            Customer Flow: Kitchen &amp; Bath · ₹199/hr
          </p>
          <p className="mt-0.5 text-[#9CA3AF]">
            MSG91 + WhatsApp OTP · Start OTP redacted in API
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-[#F59E0B]/15 px-3 py-1.5 font-mono text-xs">
          <CreditCard className="h-3.5 w-3.5 text-[#F59E0B]" />
          <span className="text-[#F9FAFB]">Razorpay</span>
          <span className="text-[#F59E0B]">₹398</span>
        </div>
      </div>
    </div>
  );
}
