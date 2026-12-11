import React from "react";
import { GraduationCap } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectCard } from "@/components/ProjectCard";
import { StickyProjectIndex } from "@/components/StickyProjectIndex";
import { TechStackSection } from "@/components/TechStackSection";
import { ContactSection } from "@/components/ContactSection";
import { PROJECTS, PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="bg-grid-pattern min-h-screen flex flex-col">
      <Navbar />
      <StickyProjectIndex />

      <main className="flex-1">
        <HeroSection />

        {/* Flagship Projects Showroom */}
        <section id="projects" className="py-16 lg:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                01–03 · Production Systems
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F9FAFB] sm:text-4xl">
                Engineered for Scale &amp; Reliability
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-300">
                Each system below includes live telemetry, an inline data flow,
                and an interactive{" "}
                <span className="font-mono text-blue-400">Mermaid.js</span>{" "}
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

        {/* Education & Background Strip */}
        <section className="border-t border-white/[0.06] py-12">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  Education
                </p>
                <p className="mt-0.5 text-sm font-medium text-[#F9FAFB] sm:text-base">
                  {PROFILE.education}
                </p>
              </div>
            </div>
            <p className="font-mono text-xs text-slate-300">
              3 Live Production Deployments · Bengaluru, India
            </p>
          </div>
        </section>

        <TechStackSection />
        <ContactSection />
      </main>

      <footer className="border-t border-white/[0.06] py-8 text-center text-xs text-slate-300">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
          <span>
            © 2026 {PROFILE.name} · B.Tech CSE (AI &amp; ML), SRM University-AP
          </span>
          <span className="font-mono text-emerald-400">
            Deployed on Vercel
          </span>
        </div>
      </footer>
    </div>
  );
}
