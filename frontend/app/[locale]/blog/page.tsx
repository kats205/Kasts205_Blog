import React from "react";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = [
    {
      date: "JULY 09, 2026",
      title: "Architecting ASP.NET Core 8 Web APIs with PostgreSQL & Supabase",
      summary:
        "Exploring clean architecture patterns, Entity Framework Core migrations, and secure single-admin JWT authentication for production cloud deployments.",
      slug: "architecting-aspnet-core-postgres",
    },
    {
      date: "JUNE 28, 2026",
      title: "Why High-Performance Systems Demand Clean Data Modeling",
      summary:
        "How database indexing, relational normal forms, query execution plans, and proper domain modeling prevent scalability bottlenecks under real traffic.",
      slug: "high-performance-data-modeling",
    },
    {
      date: "JUNE 15, 2026",
      title: "Zero-Downtime CI/CD Pipelines with Docker & GitHub Actions",
      summary:
        "A practical guide to building containerized deployment pipelines with automated health checks, CDN invalidation, and rollback capabilities.",
      slug: "zero-downtime-cicd-docker",
    },
  ];

  return (
    <div className="blueprint-grid-parchment py-24 min-h-[75vh]">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header Section */}
        <div className="mb-12">
          <ScrollReveal direction="up" distance={20}>
            <h1 className="font-editorial-h2 text-[#09090b] uppercase">
              BLOG &amp; WRITING
            </h1>
            <p className="mt-2 text-[#52525b] max-w-2xl text-sm">
              In-depth engineering notes on distributed systems, cloud infrastructure, and backend optimization.
            </p>
          </ScrollReveal>
        </div>

        {/* Category Filter Pills */}
        <ScrollReveal direction="left" distance={30} delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none snap-x -mx-6 px-6 md:mx-0 md:px-0">
            {["ALL ARTICLES", "CLOUD INFRA", "BACKEND ENG", "DEVOPs & CI/CD"].map((cat, idx) => (
              <button
                key={cat}
                className={`snap-start shrink-0 px-4 py-2 text-[9px] font-semibold tracking-widest uppercase rounded-full border transition-all duration-300 ${
                  idx === 0
                    ? "bg-[#09090b] text-white border-[#09090b]"
                    : "bg-transparent text-[#71717a] border-black/5 hover:border-black/20 hover:text-[#09090b]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Featured Post */}
        {posts.length > 0 && (
          <ScrollReveal direction="up" distance={35} delay={0.15}>
            <div className="card-editorial mb-8 p-8 md:p-12 min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="font-editorial-label mb-4">{posts[0].date}</div>
                <h2 className="font-editorial-h2 text-2xl md:text-4xl text-[#09090b] mb-4 max-w-3xl leading-tight">
                  {posts[0].title}
                </h2>
                <p className="text-sm md:text-base text-[#52525b] leading-relaxed mb-8 max-w-3xl">
                  {posts[0].summary}
                </p>
              </div>
              <div>
                <Link
                  href={`/blog/${posts[0].slug}`}
                  className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                >
                  Read Article &rarr;
                </Link>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Supporting Posts Grid */}
        {posts.length > 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.slice(1).map((post, idx) => (
              <ScrollReveal key={idx} direction="up" distance={30} delay={0.2 + idx * 0.1}>
                <div className="card-editorial min-h-[260px] h-full flex flex-col justify-between p-8">
                  <div>
                    <div className="font-editorial-label mb-3">{post.date}</div>
                    <h2 className="font-editorial-h3 text-[#09090b] mb-3 text-lg leading-snug">
                      {post.title}
                    </h2>
                    <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                      {post.summary}
                    </p>
                  </div>
                  <div>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                    >
                      Read Article &rarr;
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
