"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Download } from "lucide-react";
import { GithubIcon } from "./BrandIcons";
import { PROFILE } from "@/data/portfolio";

export function Navbar() {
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

        <nav className="hidden items-center gap-7 text-sm text-mute md:flex">
          <a href="#projects" className="transition-colors hover:text-ink">
            Projects
          </a>
          <a href="#stack" className="transition-colors hover:text-ink">
            Tech Stack
          </a>
          <a href="#contact" className="transition-colors hover:text-ink">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden items-center gap-2 rounded-full border border-line bg-card px-3 py-1 text-xs font-medium text-green sm:inline-flex">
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
            className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-transparent px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-card"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3 text-faint" />
          </a>
        </div>
      </div>
    </header>
  );
}
