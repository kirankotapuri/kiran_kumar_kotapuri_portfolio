"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, FileText } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#243044] bg-[#0B0F19]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#F9FAFB]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-lg border border-[#243044] bg-[#111827] transition-colors group-hover:border-[#3B82F6]">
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
          <span className="hidden items-center gap-2 rounded-full border border-[#243044] bg-[#111827] px-3 py-1 text-xs font-medium text-[#10B981] sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse" />
            Bangalore · Available
          </span>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-600"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Resume</span>
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#243044] bg-[#111827] px-3 py-1.5 text-xs font-medium text-[#F9FAFB] transition-colors hover:border-[#3B82F6]"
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
