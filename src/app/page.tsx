import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectCard } from "@/components/ProjectCard";
import { StickyProjectIndex } from "@/components/StickyProjectIndex";
import { TechStackSection } from "@/components/TechStackSection";
import { ContactSection } from "@/components/ContactSection";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col bg-[#0B0F19]">
      <Navbar />
      <StickyProjectIndex />

      <main className="flex-1">
        <HeroSection />

        {/* Flagship Projects Showroom */}
        <section
          id="projects"
          className="border-t border-[#243044] py-16 lg:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981]">
                01–03 · Live Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
                Engineered for Scale &amp; Reliability
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#9CA3AF]">
                Each system below includes live telemetry, an inline data flow,
                and an interactive{" "}
                <span className="font-mono text-[#3B82F6]">Mermaid.js</span>{" "}
                architecture modal.
              </p>
            </div>

            <div className="mt-12 space-y-10">
              {PROJECTS.map((project, idx) => (
                <ProjectCard key={project.id} project={project} index={idx} />
              ))}
            </div>
          </div>
        </section>

        <TechStackSection />
        <ContactSection />
      </main>

      <footer className="border-t border-[#243044] py-8 text-center text-xs text-[#9CA3AF]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span>
            © 2026 {PROFILE.name} · {PROFILE.education}
          </span>
          <span className="font-mono text-[#10B981]">Deployed on Vercel</span>
        </div>
      </footer>
    </div>
  );
}
