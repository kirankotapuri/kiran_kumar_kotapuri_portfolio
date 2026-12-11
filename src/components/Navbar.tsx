"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

const NAV_SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Tech Stack" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("");
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0.05 }
    );

    for (const sec of NAV_SECTIONS) {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-ink"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-line bg-card transition-colors group-hover:border-line-strong">
            <Image
              src={PROFILE.avatarUrl}
              alt={PROFILE.name}
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </span>
          <span className="font-mono text-sm">kiran.dev</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm md:flex"
        >
          {NAV_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={`transition-colors ${
                  isActive
                    ? "font-semibold text-blue"
                    : "text-mute hover:text-ink"
                }`}
              >
                {sec.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-green lg:inline-flex">
            <span className="h-2 w-2 rounded-full bg-green" />
            <span>Open to roles · BLR</span>
          </span>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Kiran_Kumar_Kotapuri_Resume.pdf"
            className="inline-flex items-center gap-1.5 px-2 py-1.5 text-xs font-medium text-mute transition-colors hover:text-ink"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-lg border border-line-strong bg-transparent px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-card sm:inline-flex"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-faint" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-btn px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>Contact</span>
          </a>
        </div>
      </div>

      {/* Thin scroll-progress line under header */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { scaleX: scrollYProgress }}
        className="h-[2px] w-full origin-left bg-blue"
      />
    </header>
  );
}
