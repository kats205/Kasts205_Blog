import React from "react";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import ScrollReveal from "@/components/animations/ScrollReveal";
import { apiFetch } from "@/lib/api";
import type { Metadata } from "next";

interface PostDetailDto {
  id?: string;
  title: string;
  slug: string;
  summary?: string;
  category?: string;
  content: string;
  publishedAt?: string;
  createdAt?: string;
  viewCount?: number;
  tags?: { name: string }[];
}

const FALLBACK_ARTICLES: Record<string, { vi: PostDetailDto; en: PostDetailDto }> = {
  "architecting-aspnet-core-postgres": {
    vi: {
      title: "Kiến trúc ASP.NET Core 8 Web API với PostgreSQL & Supabase",
      slug: "architecting-aspnet-core-postgres",
      category: "BACKEND ENG",
      summary:
        "Tìm hiểu mô hình Clean Architecture, EF Core migrations và xác thực single-admin JWT an toàn cho hệ thống triển khai trên Cloud.",
      publishedAt: "2026-07-09T00:00:00Z",
      tags: [{ name: "ASP.NET CORE" }, { name: "POSTGRESQL" }, { name: "SUPABASE" }, { name: "JWT" }],
      content: `
### 1. Đặt vấn đề & Mục tiêu thiết kế
Trong các dự án cá nhân và sản phẩm quy mô vừa, việc xây dựng một Backend vững chắc đòi hỏi sự cân bằng giữa tính tinh gọn và khả năng mở rộng. Khi kết hợp ASP.NET Core 8 với PostgreSQL (hosted trên Supabase), chúng ta tận dụng được:
- **Tốc độ thực thi cực nhanh** của runtime .NET 8 Kestrel.
- **Tính toàn vẹn dữ liệu** của cơ sở dữ liệu quan hệ PostgreSQL.
- **Tiện ích sao lưu & connection pooling** của Supabase.

### 2. Mô hình bảo mật Single-Admin JWT
Hệ thống blog chỉ có một quản trị viên duy nhất tạo và chỉnh sửa bài viết. Thay vì xây dựng hệ thống phân quyền phức tạp (Role-based Authorization), chúng ta triển khai cơ chế:
- Mọi endpoint \`GET\` (đọc bài viết, danh mục, dự án) đều **công khai (Public)**, không yêu cầu xác thực.
- Các endpoint thay đổi trạng thái (\`POST\`, \`PUT\`, \`DELETE\`) được bảo vệ bằng attribute \`[Authorize]\` với JWT token ký bằng thuật toán HMAC-SHA256.

### 3. Tối ưu hóa truy vấn với EF Core 8 & Npgsql
Khi truy vấn dữ liệu chỉ đọc phục vụ render phía Frontend, luôn sử dụng \`AsNoTracking()\` để vô hiệu hóa Change Tracker, giảm tải cấp phát bộ nhớ:
\`\`\`csharp
[HttpGet]
public async Task<ActionResult<IEnumerable<PostResponseDto>>> GetAll()
{
    var posts = await _context.Posts
        .AsNoTracking()
        .Where(p => p.IsPublished)
        .OrderByDescending(p => p.CreatedAt)
        .ToListAsync();

    return Ok(posts.Select(MapToDto));
}
\`\`\`

### 4. Kết luận
Kiến trúc này mang lại độ trễ dưới 20ms cho các API công khai và bảo vệ an toàn tài nguyên quản trị mà không cần phụ thuộc vào các dịch vụ Identity cồng kềnh.
      `,
    },
    en: {
      title: "Architecting ASP.NET Core 8 Web APIs with PostgreSQL & Supabase",
      slug: "architecting-aspnet-core-postgres",
      category: "BACKEND ENG",
      summary:
        "Exploring clean architecture patterns, Entity Framework Core migrations, and secure single-admin JWT authentication for production cloud deployments.",
      publishedAt: "2026-07-09T00:00:00Z",
      tags: [{ name: "ASP.NET CORE" }, { name: "POSTGRESQL" }, { name: "SUPABASE" }, { name: "JWT" }],
      content: `
### 1. Problem Statement & Architecture Goals
Designing a production-grade backend requires striking the right balance between simplicity and maintainability. By combining ASP.NET Core 8 with PostgreSQL (hosted on Supabase), we leverage:
- **Blazing-fast throughput** powered by .NET 8's Kestrel engine.
- **Strict relational data integrity** with PostgreSQL.
- **Managed backups and connection pooling** through Supabase.

### 2. Single-Admin JWT Security Model
A personal engineering blog requires only one authenticated writer. Instead of bloated multi-tenant role frameworks, we implement:
- All \`GET\` routes (reading posts, projects, skills) are **publicly accessible**.
- State-mutating routes (\`POST\`, \`PUT\`, \`DELETE\`) enforce \`[Authorize]\` headers using HMAC-SHA256 JWT tokens.

### 3. Query Optimization with EF Core 8
For public read-only requests, disabling tracking with \`AsNoTracking()\` eliminates memory allocation overhead in the EF change tracker:
\`\`\`csharp
[HttpGet]
public async Task<ActionResult<IEnumerable<PostResponseDto>>> GetAll()
{
    var posts = await _context.Posts
        .AsNoTracking()
        .Where(p => p.IsPublished)
        .OrderByDescending(p => p.CreatedAt)
        .ToListAsync();

    return Ok(posts.Select(MapToDto));
}
\`\`\`

### 4. Key Takeaways
This lean architecture delivers sub-20ms response latencies for public content while keeping administrative mutation endpoints completely secure.
      `,
    },
  },
  "high-performance-data-modeling": {
    vi: {
      title: "Tại sao hệ thống tải cao đòi hỏi mô hình hóa dữ liệu chuẩn xác",
      slug: "high-performance-data-modeling",
      category: "CLOUD INFRA",
      summary:
        "Cách thiết lập database indexing, normal forms, tối ưu query execution plans và domain modeling nhằm ngăn chặn điểm nghẽn chịu tải trong thực tế.",
      publishedAt: "2026-06-28T00:00:00Z",
      tags: [{ name: "DATABASE" }, { name: "OPTIMIZATION" }, { name: "POSTGRESQL" }],
      content: `
### 1. Sai lầm phổ biến khi thiết kế Database
Nhiều kỹ sư thường chọn giải pháp mở rộng phần cứng (scale up / scale out) khi database chậm mà bỏ qua nguyên nhân cốt lõi: mô hình dữ liệu thiếu chuẩn hóa và thiếu chỉ mục (indexes) phù hợp.

### 2. Chiến lược Indexing với PostgreSQL
- **B-Tree Index:** Dành cho các trường tìm kiếm chính xác hoặc phạm vi (\`=\`, \`<\`, \`>\`).
- **GIN Index:** Cực kỳ hiệu quả cho tìm kiếm toàn văn bản (Full-Text Search) hoặc cột kiểu mảng (\`string[]\`, JSONB).
- **Composite Index:** Khi một câu truy vấn thường xuyên lọc theo cặp điều kiện (ví dụ \`WHERE is_published = true AND created_at > ...\`).

### 3. Phân tích kế hoạch thực thi (EXPLAIN ANALYZE)
Trước khi đưa câu truy vấn vào production, hãy luôn chạy \`EXPLAIN ANALYZE\` để kiểm tra:
- Có xảy ra \`Seq Scan\` (quét toàn bảng) trên bảng hàng triệu bản ghi không?
- Chi phí I/O đọc đĩa có vượt quá giới hạn RAM buffer pool không?
      `,
    },
    en: {
      title: "Why High-Performance Systems Demand Clean Data Modeling",
      slug: "high-performance-data-modeling",
      category: "CLOUD INFRA",
      summary:
        "How database indexing, relational normal forms, query execution plans, and proper domain modeling prevent scalability bottlenecks under real traffic.",
      publishedAt: "2026-06-28T00:00:00Z",
      tags: [{ name: "DATABASE" }, { name: "OPTIMIZATION" }, { name: "POSTGRESQL" }],
      content: `
### 1. The Real Cost of Neglected Data Models
Scaling hardware is often an expensive band-aid for poor relational design. Bottlenecks under real traffic almost always stem from missing composite indexes and accidental table scans.

### 2. Indexing Strategy in PostgreSQL
- **B-Tree Indexes:** Essential for equality and range queries.
- **GIN Indexes:** Optimal for JSONB payloads, tag arrays, and full-text search.
- **Covering Indexes:** Prevent disk heap lookups by including all needed columns directly in the index page.

### 3. Profiling with EXPLAIN ANALYZE
Always evaluate query execution plans before shipping code to production to confirm index scans and avoid sequential scans over large datasets.
      `,
    },
  },
  "zero-downtime-cicd-docker": {
    vi: {
      title: "Quy trình CI/CD Zero-Downtime với Docker & GitHub Actions",
      slug: "zero-downtime-cicd-docker",
      category: "DEVOPS & CI/CD",
      summary:
        "Hướng dẫn thực chiến xây dựng deployment pipeline containerized với automated health check, CDN cache invalidation và cơ chế rollback tự động.",
      publishedAt: "2026-06-15T00:00:00Z",
      tags: [{ name: "DOCKER" }, { name: "GITHUB ACTIONS" }, { name: "CI/CD" }],
      content: `
### 1. Kiến trúc Pipeline hiện đại
Một quy trình CI/CD tin cậy cần đảm bảo các bước xác thực tuần tự:
1. **Pre-flight Lint & Test:** Chạy kiểm tra tĩnh mã nguồn và unit test trước khi build.
2. **Multi-stage Docker Build:** Tối ưu hóa kích thước image bằng cách loại bỏ SDK và build tools khỏi production container.
3. **Blue/Green hoặc Rolling Deployment:** Khởi chạy container mới và chờ Health Check phản hồi 200 OK trước khi định tuyến traffic.

### 2. Tự động hóa Rollback khi có sự cố
Nếu container mới không vượt qua bước kiểm tra sức khỏe trong vòng 30 giây, GitHub Actions sẽ hủy tiến trình và giữ nguyên phiên bản cũ đang chạy ổn định.
      `,
    },
    en: {
      title: "Zero-Downtime CI/CD Pipelines with Docker & GitHub Actions",
      slug: "zero-downtime-cicd-docker",
      category: "DEVOPS & CI/CD",
      summary:
        "A practical guide to building containerized deployment pipelines with automated health checks, CDN invalidation, and rollback capabilities.",
      publishedAt: "2026-06-15T00:00:00Z",
      tags: [{ name: "DOCKER" }, { name: "GITHUB ACTIONS" }, { name: "CI/CD" }],
      content: `
### 1. Modern Pipeline Architecture
Reliable deployment pipelines require strict validation stages:
1. **Static Analysis & Automated Tests:** Ensure code quality before container compilation.
2. **Multi-Stage Docker Builds:** Keep container images under 150MB by discarding build toolchains.
3. **Health-Check-Driven Traffic Routing:** Verify health endpoints before retiring the preceding container.

### 2. Instant Rollback Safeguards
Automate canary monitoring to gracefully abort promotions if 5xx error spikes or latency anomalies occur post-deploy.
      `,
    },
  },
};

export async function generateStaticParams() {
  const slugs = Object.keys(FALLBACK_ARTICLES);
  const locales = ["vi", "en"];
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await getPost(slug, locale);

  if (!post) {
    return {
      title: "Article Not Found | Kats205",
    };
  }

  return {
    title: `${post.title} — Kats205 Blog`,
    description: post.summary || post.title,
  };
}

async function getPost(slug: string, locale: string): Promise<PostDetailDto | null> {
  try {
    const apiPost = await apiFetch<PostDetailDto>(`/api/posts/${slug}`);
    if (apiPost && apiPost.title) {
      return apiPost;
    }
  } catch {
    // Fallback to local articles
  }

  const fallbackEntry = FALLBACK_ARTICLES[slug];
  if (fallbackEntry) {
    return locale === "vi" ? fallbackEntry.vi : fallbackEntry.en;
  }

  return null;
}

function formatDate(dateString?: string, locale = "vi") {
  if (!dateString) return "";
  try {
    const d = new Date(dateString);
    return d.toLocaleDateString(locale === "vi" ? "vi-VN" : "en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });
  } catch {
    return dateString;
  }
}

export default async function BlogPostDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "Blog" });
  const post = await getPost(slug, locale);

  if (!post) {
    notFound();
  }

  return (
    <article className="blueprint-grid-parchment py-24 min-h-[85vh]">
      <div className="mx-auto max-w-4xl px-6">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-xs font-semibold uppercase tracking-widest text-[#52525b] hover:text-[#09090b] transition inline-flex items-center gap-1.5"
          >
            &larr; {t("backToBlog")}
          </Link>
        </div>

        {/* Article Header */}
        <ScrollReveal direction="up" distance={25}>
          <header className="mb-12 border-b border-black/10 pb-8">
            <div className="flex flex-wrap items-center gap-3 font-editorial-label text-xs mb-4 text-[#52525b]">
              <span>{formatDate(post.publishedAt || post.createdAt, locale)}</span>
              {post.category && (
                <>
                  <span>•</span>
                  <span className="px-2.5 py-0.5 font-mono uppercase bg-black/5 text-[#09090b] rounded">
                    {post.category}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-editorial-h2 text-3xl md:text-5xl text-[#09090b] leading-[1.2] mb-6">
              {post.title}
            </h1>

            {post.summary && (
              <p className="text-base md:text-lg text-[#52525b] leading-relaxed font-editorial-subheading">
                {post.summary}
              </p>
            )}
          </header>
        </ScrollReveal>

        {/* Article Body */}
        <ScrollReveal direction="up" distance={30} delay={0.1}>
          <div className="card-editorial p-8 md:p-12 mb-12">
            <div className="prose prose-zinc max-w-none text-[#18181b] leading-relaxed whitespace-pre-line text-sm md:text-base font-sans">
              {post.content}
            </div>
          </div>
        </ScrollReveal>

        {/* Tags Section */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center pt-4 border-t border-black/10">
            <span className="text-xs font-mono uppercase text-[#71717a] mr-2">Tags:</span>
            {post.tags.map((tag) => (
              <span
                key={tag.name}
                className="px-3 py-1 text-[10px] font-mono tracking-wider uppercase bg-white border border-black/10 rounded-full text-[#09090b]"
              >
                #{tag.name}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
