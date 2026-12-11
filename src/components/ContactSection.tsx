"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Mail,
  Copy,
  Check,
  MapPin,
  FileText,
  CalendarCheck,
  ArrowUpRight,
} from "lucide-react";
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
    <section id="contact" className="border-t border-line py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="surface-card rounded-2xl p-8 text-center sm:p-12"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-green/12 px-3.5 py-1 text-xs font-medium text-green">
            <MapPin className="h-3.5 w-3.5" />
            <span>Bangalore · Open to AI &amp; Full-Stack Roles</span>
          </span>

          <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
            Looking for an AI or Full-Stack Engineer in Bangalore?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-mute">
            Let&apos;s talk about multi-tenant LLM systems, low-latency PyTorch
            inference, or scalable Next.js + Supabase architectures.
          </p>

          <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-faint">
            <CalendarCheck className="h-3.5 w-3.5 text-green" />
            <span>{PROFILE.availability}</span>
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-interactive inline-flex items-center gap-2 rounded-lg bg-btn px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex items-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-raised"
            >
              <LinkedinIcon className="h-4 w-4 text-blue" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-faint" />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Kiran_Kumar_Kotapuri_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-transparent px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-raised"
            >
              <FileText className="h-4 w-4 text-blue" />
              <span>Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-line-strong bg-transparent px-4 py-2.5 font-mono text-xs text-mute transition-colors hover:bg-raised hover:text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green" />
                  <span className="text-green">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
      {/* Floating Copied! toast notification */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-green/40 bg-card px-4 py-2 text-xs font-medium text-ink shadow-xl"
          >
            <Check className="h-3.5 w-3.5 text-green" />
            <span>Copied {PROFILE.email} to clipboard!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
