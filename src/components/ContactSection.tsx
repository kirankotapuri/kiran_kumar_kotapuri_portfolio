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
      className="border-t border-[#243044] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="surface-card relative overflow-hidden rounded-2xl border-t-white/10 p-8 text-center sm:p-12"
        >
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#10B981]/10 px-3.5 py-1 text-xs font-medium text-[#10B981]">
              <MapPin className="h-3.5 w-3.5 text-[#10B981]" />
              <span>Bangalore · Open to AI &amp; Full-Stack Roles</span>
            </span>

            <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
              Looking for an AI or Full-Stack Engineer in Bangalore?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-[#9CA3AF]">
              Let&apos;s talk about multi-tenant LLM systems, low-latency
              PyTorch inference, or scalable Next.js + Supabase architectures.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#10B981]/40 bg-[#10B981]/10 px-5 py-2.5 text-sm font-semibold text-[#10B981] transition-colors hover:bg-[#10B981]/20"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Kiran_Kumar_Kotapuri_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B0F19] px-5 py-2.5 text-sm font-medium text-[#F9FAFB] transition-colors hover:bg-[#0B0F19]/80"
              >
                <FileText className="h-4 w-4 text-[#3B82F6]" />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0B0F19] px-4 py-2.5 font-mono text-xs text-[#9CA3AF] transition-colors hover:text-[#F9FAFB]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#10B981]" />
                    <span className="text-[#10B981]">Copied!</span>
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
