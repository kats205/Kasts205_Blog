import React from "react";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import HeroGsap from "@/components/animations/HeroGsap";
import ScrollReveal from "@/components/animations/ScrollReveal";
import FadeInRiseUp from "@/components/animations/FadeInRiseUp";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");

  return (
    <div className="w-full">
      {/* =====================================================================
          1. HERO SECTION (Editorial Print Aesthetic - CuongInCloud Style with Spatial Depth)
          ===================================================================== */}
      <section className="relative w-full overflow-hidden bg-white border-b border-[#e4e4e7] py-16 md:py-24 flex items-center justify-center min-h-[55vh]">
        {/* Subtle Radial Gradient Depth Grid */}
        <div className="absolute inset-0 blueprint-grid radial-mask-grid pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-6 text-center flex flex-col items-center mt-8 md:mt-12">
          <FadeInRiseUp delay={0.1} yOffset={25}>
            <div className="font-editorial-mono-badge">
              {t("heroRole")}
            </div>
          </FadeInRiseUp>

          <HeroGsap
            text="KATS205"
            className="font-editorial-hero tracking-tighter text-6xl md:text-8xl lg:text-[7rem] leading-none mb-8"
          />

          <FadeInRiseUp delay={0.3} yOffset={30}>
            <p className="font-editorial-subheading">
              {t("heroTagline")}
            </p>
          </FadeInRiseUp>
        </div>
      </section>

      {/* =====================================================================
          2. QUOTE & PHILOSOPHY SECTION
          ===================================================================== */}
      <section className="session-divider-black w-full">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="layout-quote-2col">
            <div>
              <FadeInRiseUp yOffset={28} duration={1.2}>
                <blockquote className="font-editorial-quote">
                  {t("philosophyQuote")}
                </blockquote>
              </FadeInRiseUp>
            </div>
            <div className="font-editorial-intro text-xl md:text-[1.35rem] leading-[1.68]">
              <ScrollReveal
                direction="right"
                distance={30}
                duration={1.2}
                delay={0.1}
                staggerSelector="p"
                stagger={0.28}
              >
                <div className="flex flex-col gap-6 md:gap-8">
                  {[0, 1, 2].map((index) => <p key={index}>{t(`intro.${index}`)}</p>)}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          3. CORE SKILLS & CERTIFICATIONS SECTION (Deep Black Contrast)
          ===================================================================== */}
      <section className="section-dark-editorial">
        <div className="mx-auto max-w-6xl px-6">
          {/* CORE SKILLS */}
          <div>
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 tracking-wide uppercase mb-12 text-white">
                {t("skillsTitle")}
              </h2>
            </ScrollReveal>
            <div className="skills-grid-3col">
              {/* Column 1: Cloud & Infrastructure */}
              <ScrollReveal direction="up" distance={30} delay={0.1} className="h-full">
                <div className="skill-column">
                  <h3 className="skill-column-title">
                    {t("cloudInfrastructure")}
                  </h3>
                  <ul className="skill-list">
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        AWS (EC2, S3, LAMBDA, VPC)
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        IAM
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        CLOUDFRONT
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Column 2: Development */}
              <ScrollReveal direction="up" distance={30} delay={0.2} className="h-full">
                <div className="skill-column">
                  <h3 className="skill-column-title">
                    {t("development")}
                  </h3>
                  <ul className="skill-list">
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        PYTHON
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        REACT
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        TAILWIND CSS
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        REST APIS
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Column 3: Tools & Practices */}
              <ScrollReveal direction="up" distance={30} delay={0.3} className="h-full">
                <div className="skill-column">
                  <h3 className="skill-column-title">
                    {t("toolsPractices")}
                  </h3>
                  <ul className="skill-list">
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        GIT
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        GITHUB
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        DOCKER (BASIC)
                      </span>
                    </li>
                    <li className="skill-item">
                      <span className="skill-bullet" />
                      <span className="skill-text">
                        CI/CD (BASIC)
                      </span>
                    </li>
                  </ul>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* Symmetrical Divider Line */}
          {/* CERTIFICATIONS */}
          <div className="certifications-block">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 tracking-wide uppercase mb-12 text-white">
                {t("certificationsTitle")}
              </h2>
            </ScrollReveal>
            <div className="certifications-grid">
              {/* Card 1 */}
              <FadeInRiseUp delay={0.1} yOffset={45} className="certification-card certification-verified h-full">
                <a
                  href="https://aws.amazon.com/verification"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group h-full block border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/30 transition-all duration-500 p-8 min-h-[250px] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-editorial-h3 text-xl md:text-2xl text-white font-light leading-snug">
                      {t("awsCertificate")}
                    </h3>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="certification-action-label px-3 py-1.5 text-[9px] font-mono tracking-widest text-white uppercase font-bold">
                      {t("verified")}
                    </span>
                    <span className="certification-action-arrow text-white text-2xl font-light transition-transform duration-500 group-hover:translate-x-1.5">
                      ↗
                    </span>
                  </div>
                </a>
              </FadeInRiseUp>

              {/* Card 2 */}
              <FadeInRiseUp delay={0.3} yOffset={45} className="certification-card certification-coming-soon h-full">
                <div className="h-full border border-dashed border-white/20 bg-transparent p-8 min-h-[250px] flex flex-col justify-between items-center text-center">
                  <div className="my-auto">
                    <h3 className="font-editorial-h3 text-xl md:text-2xl text-white/40 font-light leading-snug mb-2">
                      {t("futureCertification")}
                    </h3>
                    <p className="font-mono text-[10px] text-white/30 tracking-widest uppercase">
                      {t("comingSoon")}
                    </p>
                  </div>
                  <div className="mt-auto w-full flex justify-center">
                    <span className="certification-empty-label px-3 py-1.5 font-mono tracking-widest text-white/30 uppercase">
                      {t("emptySlot")}
                    </span>
                  </div>
                </div>
              </FadeInRiseUp>

              {/* Card 3 */}
              <FadeInRiseUp delay={0.2} yOffset={45} className="certification-card certification-courses h-full">
                <Link
                  href="/projects"
                  className="group h-full block border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/30 transition-all duration-500 p-8 min-h-[250px] flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-editorial-h3 text-xl md:text-2xl text-white font-light leading-snug mb-3">
                      {t("courseCertificates")}
                    </h3>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed">
                      {t("courseCertificatesDescription")}
                    </p>
                  </div>
                  <div className="flex justify-between items-center mt-6">
                    <span className="certification-action-label px-3 py-1.5 text-[9px] font-mono tracking-widest text-white uppercase font-bold">
                      {t("viewAll")}
                    </span>
                    <span className="certification-action-arrow text-white text-2xl font-light transition-transform duration-500 group-hover:translate-x-1.5">
                      ↗
                    </span>
                  </div>
                </Link>
              </FadeInRiseUp>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          4. SELECTED WORKS SECTION (Architectural Blueprint Grid)
          ===================================================================== */}
      <section className="blueprint-grid py-24 border-b border-[#e4e4e7]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 text-[#09090b] uppercase">
                {t("selectedWorks")}
              </h2>
              <div className="font-editorial-subtitle mt-1">
                {t("featuredArchitectures")}
              </div>
            </ScrollReveal>
          </div>

          <div className="selected-works-grid">
            {/* Featured work */}
            <div className="selected-works-item">
              <ScrollReveal direction="up" distance={30} delay={0.1} className="selected-works-reveal">
                <div className="card-editorial selected-works-card flex flex-col justify-between p-8 md:p-12">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                        ASP.NET CORE
                      </span>
                      <span className="tag-editorial">POSTGRESQL</span>
                      <span className="tag-editorial">NEXT.JS</span>
                      <span className="tag-editorial">SUPABASE</span>
                    </div>
                    <h3 className="selected-works-title font-editorial-h3 text-[#09090b] mb-4">
                      {t("projectPortfolio")}
                    </h3>
                    <p className="text-sm md:text-base text-[#52525b] leading-relaxed mb-8 max-w-3xl">
                      {t("projectPortfolioDescription")}
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/projects"
                      className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                    >
                      {t("viewArchitecture")}
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="selected-works-item">
              <ScrollReveal direction="left" distance={30} delay={0.2} className="selected-works-reveal">
                <div className="card-editorial selected-works-card flex flex-col justify-between p-8">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-2.5 py-1 rounded bg-[#09090b] text-white text-[9px] font-semibold uppercase tracking-widest">
                        AWS
                      </span>
                      <span className="tag-editorial">TERRAFORM</span>
                      <span className="tag-editorial">DOCKER</span>
                    </div>
                    <h3 className="selected-works-title font-editorial-h3 text-[#09090b] mb-3">
                      {t("projectPipeline")}
                    </h3>
                    <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                      {t("projectPipelineDescription")}
                    </p>
                  </div>
                  <div>
                    <Link
                      href="/projects"
                      className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                    >
                      {t("viewArchitecture")}
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            <div className="selected-works-item">
              <ScrollReveal direction="right" distance={30} delay={0.3} className="selected-works-reveal">
                <div className="card-editorial selected-works-card p-8 flex flex-col justify-between items-start">
                  <div>
                    <div className="selected-works-stat font-editorial-h2 text-[#09090b]/20">99.9%</div>
                    <div className="font-editorial-label mt-2 text-[#09090b]/60">{t("uptimeObjective")}</div>
                  </div>
                  <p className="text-xs text-[#71717a] leading-relaxed italic">
                    {t("systemsQuote")}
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
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="experience-heading-spacing">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 text-[#09090b] uppercase">
                {t("experience")}
              </h2>
            </ScrollReveal>
          </div>

          <div className="experience-timeline">
            {/* Timeline Item 1 */}
            <div className="experience-item experience-active experience-first">
              {/* Bullet indicator */}
              <span className="experience-marker" />
              <FadeInRiseUp delay={0.1} yOffset={20}>
                <div className="experience-year">2022 — 2024</div>
                <h3 className="experience-title">
                  {t("experienceStudent")}
                </h3>
                <div className="experience-organization">{t("experienceStudentOrganization")}</div>
                <p className="experience-description">
                  {t("experienceStudentDescription")}
                </p>
              </FadeInRiseUp>
            </div>

            {/* Timeline Item 2 */}
            <div className="experience-item experience-active">
              {/* Bullet indicator */}
              <span className="experience-marker" />
              <FadeInRiseUp delay={0.2} yOffset={20}>
                <div className="experience-year">2024 — 2025</div>
                <h3 className="experience-title">
                  {t("experienceSelfStudy")}
                </h3>
                <div className="experience-organization">{t("experienceSelfStudyOrganization")}</div>
                <p className="experience-description">
                  {t("experienceSelfStudyDescription")}
                </p>
              </FadeInRiseUp>
            </div>

            <div className="experience-item experience-active">
              <span className="experience-marker" />
              <FadeInRiseUp delay={0.3} yOffset={20}>
                <div className="experience-year">2026</div>
                <h3 className="experience-title">{t("experienceProjects")}</h3>
                <div className="experience-organization">{t("experienceProjectsOrganization")}</div>
                <p className="experience-description">{t("experienceProjectsDescription")}</p>
              </FadeInRiseUp>
            </div>

            <div className="experience-item experience-future">
              <span className="experience-marker" />
              <FadeInRiseUp delay={0.4} yOffset={20}>
                <div className="experience-year">{t("futureRole")}</div>
                <h3 className="experience-title">{t("futureRoleTitle")}</h3>
                <div className="experience-organization">{t("futureRoleOrganization")}</div>
                <p className="experience-description">{t("futureRoleDescription")}</p>
              </FadeInRiseUp>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. BLOG / WRITING SECTION (Architectural Grid Parchment)
          ===================================================================== */}
      <section className="section-editorial-close blueprint-grid-parchment py-24 border-b border-[#e4e4e7]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12">
            <ScrollReveal direction="up" distance={20}>
              <h2 className="font-editorial-h2 text-[#09090b] uppercase">
                {t("blogWriting")}
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid-3col">
            {/* Article 1 */}
            <FadeInRiseUp delay={0.1} yOffset={45} className="h-full">
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JULY 09, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    {t("blogOneTitle")}
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    {t("blogOneDescription")}
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog/architecting-aspnet-core-postgres"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    {t("readArticle")}
                  </Link>
                </div>
              </div>
            </FadeInRiseUp>

            {/* Article 2 */}
            <FadeInRiseUp delay={0.2} yOffset={45} className="h-full">
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JUNE 28, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    {t("blogTwoTitle")}
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    {t("blogTwoDescription")}
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog/high-performance-data-modeling"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    {t("readArticle")}
                  </Link>
                </div>
              </div>
            </FadeInRiseUp>

            {/* Article 3 */}
            <FadeInRiseUp delay={0.3} yOffset={45} className="h-full">
              <div className="card-editorial h-full flex flex-col justify-between">
                <div>
                  <div className="font-editorial-label mb-3">JUNE 15, 2026</div>
                  <h3 className="font-editorial-h3 text-[#09090b] mb-3">
                    {t("blogThreeTitle")}
                  </h3>
                  <p className="text-sm text-[#52525b] leading-relaxed mb-6">
                    {t("blogThreeDescription")}
                  </p>
                </div>
                <div>
                  <Link
                    href="/blog/zero-downtime-cicd-docker"
                    className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                  >
                    {t("readArticle")}
                  </Link>
                </div>
              </div>
            </FadeInRiseUp>
          </div>
        </div>
      </section>
    </div>
  );
}
