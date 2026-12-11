"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0B0F19]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F9FAFB]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-blue-500/40 bg-[#111827] transition-all group-hover:border-blue-400">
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

        <nav className="hidden items-center gap-7 text-sm text-[#9CA3AF] md:flex">
          <a
            href="#projects"
            className="transition-colors hover:text-[#F9FAFB]"
          >
            Projects
          </a>
          <a
            href="#stack"
            className="transition-colors hover:text-[#F9FAFB]"
          >
            Tech Stack
          </a>
          <a
            href="#contact"
            className="transition-colors hover:text-[#F9FAFB]"
          >
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-400 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Bangalore · Available
          </span>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-300 transition-all hover:border-blue-400/60 hover:bg-blue-500/20"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#F9FAFB] transition-all hover:border-blue-500/40 hover:bg-blue-500/10"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-[#9CA3AF]" />
          </a>
        </div>
      </div>
    </header>
  );
}
