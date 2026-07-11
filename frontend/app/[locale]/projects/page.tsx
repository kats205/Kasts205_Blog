import React from "react";
import { setRequestLocale } from "next-intl/server";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const projects = [
    {
      title: "ASP.NET Core 8 & Next.js Fullstack Platform",
      tags: ["ASP.NET CORE", "POSTGRESQL", "NEXT.JS", "SUPABASE"],
      description:
        "Production-grade portfolio & technical blog with single-admin JWT auth, EF Core migrations, and SSG/ISR static caching.",
      github: "https://github.com/kats205",
    },
    {
      title: "Static Website CI/CD Pipeline & Cloud Architecture",
      tags: ["AWS", "TERRAFORM", "DOCKER", "GITHUB ACTIONS"],
      description:
        "Automated zero-downtime deployment pipeline infrastructure with cloud CDN edge caching and SSL certificate automation.",
      github: "https://github.com/kats205",
    },
    {
      title: "Distributed Caching & High-Concurrency Microservice",
      tags: ["ASP.NET CORE", "REDIS", "POSTGRESQL", "DOCKER"],
      description:
        "High-throughput caching layer and rate-limited API gateway engineered for sub-10ms response times under spike traffic.",
      github: "https://github.com/kats205",
    },
  ];

  return (
    <div className="blueprint-grid py-24 min-h-[75vh]">
      <div className="mx-auto max-w-5xl px-6">
        {/* Asymmetric Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-12 items-end mb-16">
          <div className="md:col-span-8">
            <ScrollReveal direction="left" distance={30}>
              <h1 className="font-editorial-h2 text-[#09090b] uppercase">
                SELECTED PROJECTS
              </h1>
            </ScrollReveal>
          </div>
          <div className="md:col-span-4 border-l border-black/10 pl-6 md:pb-1">
            <ScrollReveal direction="right" distance={30} delay={0.1}>
              <div className="font-editorial-label text-[10px] text-[#09090b]/80 mb-2">
                [ 03 SYSTEM REPOSITORIES ]
              </div>
              <p className="text-xs text-[#52525b] leading-relaxed">
                Exploration of distributed cloud infrastructure, backend microservices, and automated DevOps pipelines.
              </p>
            </ScrollReveal>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Project 1 (col-span-2) */}
          <div className="md:col-span-2">
            <ScrollReveal direction="up" distance={35} delay={0.1}>
              <div className="card-editorial min-h-[300px] flex flex-col justify-between p-8 md:p-10">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                      {projects[0].tags[0]}
                    </span>
                    {projects[0].tags.slice(1).map((t) => (
                      <span key={t} className="tag-editorial">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-editorial-h2 text-xl md:text-2xl text-[#09090b] mb-4">
                    {projects[0].title}
                  </h2>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    {projects[0].description}
                  </p>
                </div>
                <div>
                  <a
                    href={projects[0].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    GitHub Repository &nearr;
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Project 2 (col-span-1) */}
          <div className="md:col-span-1">
            <ScrollReveal direction="up" distance={35} delay={0.2}>
              <div className="card-editorial min-h-[300px] flex flex-col justify-between p-8">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                      {projects[1].tags[0]}
                    </span>
                    {projects[1].tags.slice(1).map((t) => (
                      <span key={t} className="tag-editorial">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-editorial-h3 text-[#09090b] mb-3 text-lg leading-snug">
                    {projects[1].title}
                  </h2>
                  <p className="text-xs text-[#52525b] leading-relaxed mb-6">
                    {projects[1].description}
                  </p>
                </div>
                <div>
                  <a
                    href={projects[1].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    GitHub Repository &nearr;
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Project 3 (col-span-1) */}
          <div className="md:col-span-1">
            <ScrollReveal direction="up" distance={35} delay={0.15}>
              <div className="card-editorial min-h-[300px] flex flex-col justify-between p-8">
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                      {projects[2].tags[0]}
                    </span>
                    {projects[2].tags.slice(1).map((t) => (
                      <span key={t} className="tag-editorial">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-editorial-h3 text-[#09090b] mb-3 text-lg leading-snug">
                    {projects[2].title}
                  </h2>
                  <p className="text-xs text-[#52525b] leading-relaxed mb-6">
                    {projects[2].description}
                  </p>
                </div>
                <div>
                  <a
                    href={projects[2].github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    GitHub Repository &nearr;
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Conceptual Card to avoid orphan cell (col-span-2) */}
          <div className="md:col-span-2">
            <ScrollReveal direction="up" distance={35} delay={0.25}>
              <div className="border border-black/5 bg-black/[0.01] p-8 md:p-10 flex flex-col justify-between items-start min-h-[300px] h-full">
                <div>
                  <h3 className="font-editorial-label mb-2 text-[#09090b]/60">SYSTEM INTEGRITY</h3>
                  <h4 className="font-editorial-h2 text-xl md:text-2xl text-[#09090b] mb-4">
                    Engineering for Uptime and Resiliency
                  </h4>
                  <p className="text-xs md:text-sm text-[#71717a] leading-relaxed max-w-2xl">
                    Every repository represents a design decision based on performance benchmarks, data safety, and zero-downtime operations. Code is modularized, typed, and run through strict lint and validation checks before deploy.
                  </p>
                </div>
                <div className="text-xs font-mono text-[#a1a1aa]">
                  LATENCY OBJECTIVE: &lt;10ms · CACHE HIT RATIO: 95%
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </div>
  );
}
