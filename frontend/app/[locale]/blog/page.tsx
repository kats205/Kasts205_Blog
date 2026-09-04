import React from "react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import ScrollReveal from "@/components/animations/ScrollReveal";
import FadeInRiseUp from "@/components/animations/FadeInRiseUp";
import { apiFetch } from "@/lib/api";

interface PostDto {
  id?: string;
  title: string;
  slug: string;
  summary?: string;
  category?: string;
  publishedAt?: string;
  createdAt?: string;
  tags?: { name: string }[];
}

export const dynamic = "force-dynamic";

const FALLBACK_POSTS_VI: PostDto[] = [
  {
    title: "Kiến trúc ASP.NET Core 8 Web API với PostgreSQL & Supabase",
    slug: "architecting-aspnet-core-postgres",
    category: "BACKEND ENG",
    summary:
      "Tìm hiểu mô hình Clean Architecture, EF Core migrations và xác thực single-admin JWT an toàn cho hệ thống triển khai trên Cloud.",
    publishedAt: "2026-07-09T00:00:00Z",
    tags: [{ name: "ASP.NET CORE" }, { name: "POSTGRESQL" }, { name: "SUPABASE" }],
  },
  {
    title: "Tại sao hệ thống tải cao đòi hỏi mô hình hóa dữ liệu chuẩn xác",
    slug: "high-performance-data-modeling",
    category: "CLOUD INFRA",
    summary:
      "Cách thiết lập database indexing, normal forms, tối ưu query execution plans và domain modeling nhằm ngăn chặn điểm nghẽn chịu tải trong thực tế.",
    publishedAt: "2026-06-28T00:00:00Z",
    tags: [{ name: "DATABASE" }, { name: "OPTIMIZATION" }, { name: "POSTGRESQL" }],
  },
  {
    title: "Quy trình CI/CD Zero-Downtime với Docker & GitHub Actions",
    slug: "zero-downtime-cicd-docker",
    category: "DEVOPS & CI/CD",
    summary:
      "Hướng dẫn thực chiến xây dựng deployment pipeline containerized với automated health check, CDN cache invalidation và cơ chế rollback tự động.",
    publishedAt: "2026-06-15T00:00:00Z",
    tags: [{ name: "DOCKER" }, { name: "GITHUB ACTIONS" }, { name: "CI/CD" }],
  },
];

const FALLBACK_POSTS_EN: PostDto[] = [
  {
    title: "Architecting ASP.NET Core 8 Web APIs with PostgreSQL & Supabase",
    slug: "architecting-aspnet-core-postgres",
    category: "BACKEND ENG",
    summary:
      "Exploring clean architecture patterns, Entity Framework Core migrations, and secure single-admin JWT authentication for production cloud deployments.",
    publishedAt: "2026-07-09T00:00:00Z",
    tags: [{ name: "ASP.NET CORE" }, { name: "POSTGRESQL" }, { name: "SUPABASE" }],
  },
  {
    title: "Why High-Performance Systems Demand Clean Data Modeling",
    slug: "high-performance-data-modeling",
    category: "CLOUD INFRA",
    summary:
      "How database indexing, relational normal forms, query execution plans, and proper domain modeling prevent scalability bottlenecks under real traffic.",
    publishedAt: "2026-06-28T00:00:00Z",
    tags: [{ name: "DATABASE" }, { name: "OPTIMIZATION" }, { name: "POSTGRESQL" }],
  },
  {
    title: "Zero-Downtime CI/CD Pipelines with Docker & GitHub Actions",
    slug: "zero-downtime-cicd-docker",
    category: "DEVOPS & CI/CD",
    summary:
      "A practical guide to building containerized deployment pipelines with automated health checks, CDN invalidation, and rollback capabilities.",
    publishedAt: "2026-06-15T00:00:00Z",
    tags: [{ name: "DOCKER" }, { name: "GITHUB ACTIONS" }, { name: "CI/CD" }],
  },
];

const CATEGORIES = [
  { key: "ALL", labelVi: "TẤT CẢ BÀI VIẾT", labelEn: "ALL ARTICLES" },
  { key: "CLOUD INFRA", labelVi: "CLOUD INFRA", labelEn: "CLOUD INFRA" },
  { key: "BACKEND ENG", labelVi: "BACKEND ENG", labelEn: "BACKEND ENG" },
  { key: "DEVOPS & CI/CD", labelVi: "DEVOPS & CI/CD", labelEn: "DEVOPS & CI/CD" },
];

function formatDate(dateString?: string, locale = "vi") {
  if (!dateString) return "";
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).toUpperCase();
  } catch {
    return dateString;
  }
}

export default async function BlogPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category = "ALL" } = await searchParams;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Blog" });

  let posts: PostDto[] = [];
  try {
    const apiPosts = await apiFetch<PostDto[]>("/api/posts?publishedOnly=true");
    if (Array.isArray(apiPosts) && apiPosts.length > 0) {
      posts = apiPosts;
    } else {
      posts = locale === "vi" ? FALLBACK_POSTS_VI : FALLBACK_POSTS_EN;
    }
  } catch {
    posts = locale === "vi" ? FALLBACK_POSTS_VI : FALLBACK_POSTS_EN;
  }

  // Filter posts by category
  const filteredPosts =
    category === "ALL"
      ? posts
      : posts.filter((p) => {
        const postCat = (p.category || "").toUpperCase();
        const targetCat = category.toUpperCase();
        const hasTag = p.tags?.some((t) => t.name.toUpperCase() === targetCat);
        return postCat === targetCat || hasTag;
      });

  return (
    <div className="blueprint-grid-parchment py-24 min-h-[75vh]">
      <div className="mx-auto max-w-5xl px-6">
        {/* Header Section */}
        <div className="mb-12">
          <ScrollReveal direction="up" distance={20}>
            <h1 className="font-editorial-h2 text-[#09090b] uppercase">
              {t("title")}
            </h1>
            <p className="mt-2 text-[#52525b] max-w-2xl text-sm">
              {t("subtitle")}
            </p>
          </ScrollReveal>
        </div>

        {/* Category Filter Pills */}
        <ScrollReveal direction="left" distance={30} delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none snap-x -mx-6 px-6 md:mx-0 md:px-0">
            {CATEGORIES.map((cat) => {
              const isSelected = category.toUpperCase() === cat.key;
              const label = locale === "vi" ? cat.labelVi : cat.labelEn;
              const href = cat.key === "ALL" ? "/blog" : `/blog?category=${encodeURIComponent(cat.key)}`;

              return (
                <Link
                  key={cat.key}
                  href={href}
                  className={`snap-start shrink-0 px-4 py-2 text-[9px] font-semibold tracking-widest uppercase rounded-full border transition-all duration-300 ${isSelected
                      ? "bg-[#09090b] text-white border-[#09090b]"
                      : "bg-transparent text-[#71717a] border-black/5 hover:border-black/20 hover:text-[#09090b]"
                    }`}
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Empty State */}
        {filteredPosts.length === 0 && (
          <div className="py-16 text-center text-sm text-[#71717a]">
            {t("noPosts")}
          </div>
        )}

        {/* Featured Post */}
        {filteredPosts.length > 0 && (
          <FadeInRiseUp delay={0.1} yOffset={45}>
            <div className="card-editorial mb-8 p-8 md:p-12 min-h-[300px] flex flex-col justify-between">
              <div>
                <div className="font-editorial-label mb-4">
                  {formatDate(filteredPosts[0].publishedAt || filteredPosts[0].createdAt, locale)}
                  {filteredPosts[0].category && (
                    <span className="ml-3 px-2 py-0.5 text-[9px] font-mono uppercase bg-black/5 rounded">
                      {filteredPosts[0].category}
                    </span>
                  )}
                </div>
                <h2 className="font-editorial-h2 text-2xl md:text-4xl text-[#09090b] mb-4 max-w-3xl leading-tight">
                  {filteredPosts[0].title}
                </h2>
                <p className="text-sm md:text-base text-[#52525b] leading-relaxed mb-8 max-w-3xl">
                  {filteredPosts[0].summary}
                </p>
              </div>
              <div>
                <Link
                  href={`/blog/${filteredPosts[0].slug}`}
                  className="text-xs font-semibold uppercase tracking-widest text-[#09090b] hover:opacity-70 transition inline-flex items-center gap-1"
                >
                  {t("readArticle")} →
                </Link>
              </div>
            </div>
          </FadeInRiseUp>
        )}

        {/* Supporting Posts Grid */}
        {filteredPosts.length > 1 && (
          <div className="grid-2col">
            {filteredPosts.slice(1).map((post, idx) => (
              <FadeInRiseUp key={post.slug || idx} delay={0.15 + idx * 0.08} yOffset={40} className="h-full">
                <div className="card-editorial min-h-[260px] h-full flex flex-col justify-between p-8">
                  <div>
                    <div className="font-editorial-label mb-3">
                      {formatDate(post.publishedAt || post.createdAt, locale)}
                      {post.category && (
                        <span className="ml-2 px-2 py-0.5 text-[9px] font-mono uppercase bg-black/5 rounded">
                          {post.category}
                        </span>
                      )}
                    </div>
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
                      {t("readArticle")} →
                    </Link>
                  </div>
                </div>
              </FadeInRiseUp>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
