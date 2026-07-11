import React from "react";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import HeroGsap from "@/components/animations/HeroGsap";
import ScrollReveal from "@/components/animations/ScrollReveal";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full">
      {/* =====================================================================
          1. HERO SECTION (Editorial Print Aesthetic - CuongInCloud Style with Spatial Depth)
          ===================================================================== */}
      <section className="relative w-full overflow-hidden bg-white border-b border-[#e4e4e7] py-16 md:py-24 flex items-center justify-center min-h-[55vh]">
        {/* Subtle Radial Gradient Depth Grid */}
        <div className="absolute inset-0 blueprint-grid radial-mask-grid pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center flex flex-col items-center mt-8 md:mt-12">
          <div className="font-editorial-mono-badge">
            {locale === "vi"
              ? "CLOUD ENGINEER / BUILDER"
              : "CLOUD ENGINEER / BUILDER"}
          </div>

          <HeroGsap
            text="KATS205"
            className="font-editorial-hero tracking-tighter text-6xl md:text-8xl lg:text-[7rem] leading-none mb-8"
          />

          <p className="font-editorial-subheading">
            {locale === "vi"
              ? "Designing systems that scale, elegantly and reliably."
              : "Designing systems that scale, elegantly and reliably."}
          </p>


        </div>
      </section>

      {/* =====================================================================
          2. QUOTE & PHILOSOPHY SECTION
          ===================================================================== */}
      <section className="w-full border-t border-[#e4e4e7]">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="layout-quote-2col">
            <div>
              <ScrollReveal direction="left" distance={30}>
                <blockquote className="font-editorial-quote">
                  &ldquo;I build systems that scale.&rdquo;
                </blockquote>
              </ScrollReveal>
            </div>
            <div className="space-y-6 text-[#3f3f46] text-lg leading-relaxed">
              <ScrollReveal direction="right" distance={30} delay={0.1}>
                <p className="mb-4">
                  {locale === "vi"
                    ? "Tôi là một Kỹ sư Backend & Cloud tập trung vào việc xây dựng các hệ thống phân tán khả chịu lỗi cao, kiến trúc vi dịch vụ ASP.NET Core và nền tảng dữ liệu PostgreSQL."
                    : "I am a Cloud & Backend Engineer focused on building resilient distributed architectures, ASP.NET Core microservices, and high-availability PostgreSQL platforms."}
                </p>
                <p>
                  {locale === "vi"
                    ? "Kết hợp tư duy kỹ thuật hệ thống chặt chẽ với quy trình CI/CD tự động hóa, tôi thiết kế những giải pháp tối ưu cho khả năng xử lý đồng thời lớn, vận hành ổn định và dễ dàng duy trì lâu dài."
                    : "Combining rigorous systems engineering with automated CI/CD pipelines, I architect solutions designed for high concurrency, zero-downtime scalability, and long-term maintainability."}
                </p>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CORE SKILLS & CERTIFICATIONS SECTION (Deep Black Contrast)
          ===================================================================== */}
      <section className="section-dark-editorial">
        <div className="mx-auto max-w-5xl px-6">
          {/* CORE SKILLS */}
          <div className="mb-24">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 tracking-wide uppercase mb-12 text-white">
                CORE SKILLS
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {/* Column 1 */}
              <ScrollReveal direction="up" distance={30} delay={0.1} className="h-full">
                <div className="h-full">
                  <h3 className="font-serif italic text-lg text-white font-light border-b border-white/20 pb-3 mb-6">
                    Cloud &amp; Infrastructure
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        AWS (EC2, S3, LAMBDA, VPC)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        IAM
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        CLOUDFRONT
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        DOCKER &amp; KUBERNETES
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        TERRAFORM (IAC)
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Column 2 */}
              <ScrollReveal direction="up" distance={30} delay={0.2} className="h-full">
                <div className="h-full">
                  <h3 className="font-serif italic text-lg text-white font-light border-b border-white/20 pb-3 mb-6">
                    Development
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        ASP.NET CORE 8 &amp; 9
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        C# / PYTHON
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        POSTGRESQL / SQL
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        NEXT.JS &amp; REACT
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        TAILWIND CSS / REST APIS
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Column 3 */}
              <ScrollReveal direction="up" distance={30} delay={0.3} className="h-full">
                <div className="h-full">
                  <h3 className="font-serif italic text-lg text-white font-light border-b border-white/20 pb-3 mb-6">
                    Tools &amp; Practices
                  </h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        GIT &amp; GITHUB
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        GITHUB ACTIONS (CI/CD)
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        LINUX SYSTEMS
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        NGINX REVERSE PROXY
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1.5 w-1.5 h-1.5 bg-white shrink-0" />
                      <span className="font-mono text-[11px] md:text-xs tracking-widest text-[#a1a1aa] uppercase">
                        JWT &amp; WEB SECURITY
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <div className="border-t border-white/10 pt-16">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 tracking-wide uppercase mb-12 text-white">
                CERTIFICATIONS
              </h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1 */}
              <ScrollReveal direction="up" distance={30} delay={0.1} className="h-full">
                <a
                  href="https://aws.amazon.com/verification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full block border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/30 transition-all duration-500 p-8 min-h-[250px] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-white font-light leading-snug">
                      AWS Cloud Practitioner (CLF-C02)
                    </h3>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="px-3 py-1.5 border border-white/30 text-[9px] font-mono tracking-widest text-white uppercase font-bold bg-black">
                      VERIFIED
                    </span>
                    <span className="text-white text-lg font-light transition-transform duration-500 group-hover:translate-x-1.5">
                      &rarr;
                    </span>
                  </div>
                </a>
              </ScrollReveal>

              {/* Card 2 */}
              <ScrollReveal direction="up" distance={30} delay={0.2} className="h-full">
                <div className="h-full border border-dashed border-white/20 bg-transparent p-8 min-h-[250px] flex flex-col justify-between items-center text-center">
                  <div className="my-auto">
                    <h3 className="font-serif text-xl md:text-2xl text-white/40 font-light leading-snug mb-2">
                      Future Certification
                    </h3>
                    <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                      [COMING SOON]
                    </p>
                  </div>
                  <div className="mt-auto w-full flex justify-center">
                    <span className="px-3 py-1.5 border border-white/10 text-[9px] font-mono tracking-widest text-white/30 uppercase">
                      [EMPTY SLOT]
                    </span>
                  </div>
                </div>
              </ScrollReveal>

              {/* Card 3 */}
              <ScrollReveal direction="up" distance={30} delay={0.3} className="h-full">
                <Link
                  href="#"
                  className="group h-full block border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/30 transition-all duration-500 p-8 min-h-[250px] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl text-white font-light leading-snug mb-3">
                      Course Certificates
                    </h3>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed">
                      Completion certificates from online courses &mdash; AWS Skill Builder, Cisco NetAcad, and more.
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="px-3 py-1.5 border border-white/30 text-[9px] font-mono tracking-widest text-white uppercase font-bold bg-black">
                      VIEW ALL
                    </span>
                    <span className="text-white text-lg font-light transition-transform duration-500 group-hover:translate-x-1.5">
                      &rarr;
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SELECTED WORKS SECTION (Architectural Blueprint Grid)
          ===================================================================== */}
      <section className="blueprint-grid py-24 border-b border-[#e4e4e7]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 text-[#09090b] uppercase">
                SELECTED WORKS
              </h2>
              <div className="font-editorial-label mt-1">
                FEATURED ARCHITECTURES &amp; TECHNICAL SYSTEMS
              </div>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-8">
            {/* Hero Card 1 (Full-width / col-span-6) */}
            <div className="md:col-span-6">
              <ScrollReveal direction="up" distance={30} delay={0.1}>
                <div className="card-editorial min-h-[300px] flex flex-col justify-between p-8 md:p-12">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                        ASP.NET CORE
                      </span>
                      <span className="tag-editorial">POSTGRESQL</span>
                      <span className="tag-editorial">NEXT.JS</span>
                      <span className="tag-editorial">SUPABASE</span>
                    </div>
                    <h3 className="font-editorial-h2 text-[#09090b] mb-4 text-2xl md:text-3xl">
                      Production Fullstack Portfolio &amp; Technical Blog
                    </h3>
                    <p className="text-sm md:text-base text-[#52525b] leading-relaxed mb-8 max-w-3xl">
                      Architected with ASP.NET Core 8 Web API, PostgreSQL on Supabase, and Next.js App Router. Features single-admin JWT security, Entity Framework Core migrations, and SSG/ISR static generation.
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/projects"
                      className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                    >
                      View Architecture &nearr;
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Asymmetric Split: Card 2 (col-span-4) & Quote/Stats block (col-span-2) */}
            <div className="md:col-span-4">
              <ScrollReveal direction="left" distance={30} delay={0.2}>
                <div className="card-editorial min-h-[250px] flex flex-col justify-between p-8">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                        AWS
                      </span>
                      <span className="tag-editorial">TERRAFORM</span>
                      <span className="tag-editorial">DOCKER</span>
                    </div>
                    <h3 className="font-editorial-h3 text-[#09090b] mb-3 text-lg">
                      Static Website CI/CD Pipeline Infrastructure
                    </h3>
                    <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                      Automated cloud infrastructure deployment pipeline with zero-downtime releases, automated edge CDN invalidation, SSL certificate provisioning, and containerized integration testing.
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/projects"
                      className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                    >
                      View Architecture &nearr;
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="md:col-span-2">
              <ScrollReveal direction="right" distance={30} delay={0.3}>
                <div className="border border-black/5 bg-black/[0.02] p-8 flex flex-col justify-between items-start min-h-[250px] h-full">
                  <div>
                    <div className="text-5xl font-editorial-hero text-[#09090b]/20">99.9%</div>
                    <div className="font-editorial-label mt-2 text-[#09090b]/60">UPTIME OBJECTIVE</div>
                  </div>
                  <p className="text-xs text-[#71717a] leading-relaxed italic">
                    &ldquo;High concurrency, automated orchestration, and resilient design are not premium options—they are system mandates.&rdquo;
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. EXPERIENCE SECTION
          ===================================================================== */}
      <section className="w-full border-b border-[#e4e4e7]">
        <div className="mx-auto max-w-5xl px-6 py-24">
        <div className="mb-16">
          <ScrollReveal direction="up" distance={20}>
            <h2 className="font-editorial-h2 text-[#09090b] uppercase">
              EXPERIENCE
            </h2>
          </ScrollReveal>
        </div>

        <div className="relative border-l border-black/10 ml-4 pl-8 space-y-16">
          {/* Timeline Item 1 */}
          <div className="relative">
            <ScrollReveal direction="right" distance={20} delay={0.1}>
              {/* Bullet indicator */}
              <span className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#09090b]" />

              <div className="font-editorial-label mb-2 text-[#09090b]/60">2024 — PRESENT</div>
              <h3 className="font-editorial-h3 text-xl text-[#09090b] mb-3">
                Independent Systems Architecture
              </h3>
              <p className="text-sm text-[#52525b] leading-relaxed max-w-3xl">
                Architecting end-to-end fullstack platforms combining robust ASP.NET Core backend services with modern responsive Next.js frontends. Designing relational PostgreSQL database schemas, writing efficient EF Core queries, and automating cloud deployments.
              </p>
            </ScrollReveal>
          </div>

          {/* Timeline Item 2 */}
          <div className="relative">
            <ScrollReveal direction="right" distance={20} delay={0.2}>
              {/* Bullet indicator */}
              <span className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-white border-2 border-[#09090b]" />

              <div className="font-editorial-label mb-2 text-[#09090b]/60">2023 — 2024</div>
              <h3 className="font-editorial-h3 text-xl text-[#09090b] mb-3">
                Continuous Systems Deep-Dive
              </h3>
              <p className="text-sm text-[#52525b] leading-relaxed max-w-3xl">
                Intensive study of distributed systems design, AWS cloud networking, container orchestration with Docker, Linux administration, and performance optimization in C# and ASP.NET Core applications.
              </p>
            </ScrollReveal>
          </div>
        </div>
        </div>
      </section>

      {/* =====================================================================
          6. BLOG / WRITING SECTION (Architectural Grid Parchment)
          ===================================================================== */}
      <section className="blueprint-grid-parchment py-24 border-b border-[#e4e4e7]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 text-[#09090b] uppercase">
                BLOG / WRITING
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Article 1 */}
            <ScrollReveal direction="up" distance={30} delay={0.1}>
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JULY 09, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    Architecting ASP.NET Core 8 Web APIs with PostgreSQL &amp; Supabase
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    Exploring clean architecture patterns, Entity Framework Core migrations, and secure single-admin JWT authentication for production cloud deployments.
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Article 2 */}
            <ScrollReveal direction="up" distance={30} delay={0.2}>
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JUNE 28, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    Why High-Performance Systems Demand Clean Data Modeling
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    How database indexing, relational normal forms, query execution plans, and proper domain modeling prevent scalability bottlenecks under real traffic.
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Article 3 */}
            <ScrollReveal direction="up" distance={30} delay={0.3}>
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JUNE 15, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    Zero-Downtime CI/CD Pipelines with Docker &amp; GitHub Actions
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    A practical guide to building containerized deployment pipelines with automated health checks, CDN invalidation, and rollback capabilities.
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    Read Article &rarr;
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
