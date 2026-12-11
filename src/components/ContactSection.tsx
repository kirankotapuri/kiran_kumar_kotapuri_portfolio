"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Copy, Check, MapPin, FileText } from "lucide-react";
import { LinkedinIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-white/[0.06] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="glass-card relative overflow-hidden rounded-2xl p-8 text-center sm:p-12"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[80px]"
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              <span>Bangalore · Open to AI &amp; Full-Stack Roles</span>
            </span>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Looking for an AI or Full-Stack Engineer in Bangalore?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-slate-300">
              Let&apos;s talk about multi-tenant LLM systems, low-latency
              PyTorch inference, or scalable Next.js + Supabase architectures.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#3B82F6] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-all hover:border-emerald-400 hover:bg-emerald-500/20"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Kiran_Kumar_Kotapuri_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-[#F9FAFB] transition-all hover:border-white/30 hover:bg-white/[0.08]"
              >
                <FileText className="h-4 w-4 text-blue-400" />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-[#0B0F19]/80 px-4 py-2.5 font-mono text-xs text-slate-300 transition-colors hover:border-white/25 hover:text-[#F9FAFB]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
