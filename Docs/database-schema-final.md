# Database Schema — Portfolio & Blog Hybrid (Bản Hoàn Chỉnh)

Stack: **PostgreSQL (Supabase)** · **ASP.NET Core 8 Web API (EF Core 8)** · **Next.js (App Router)**

Tài liệu này tổng hợp toàn bộ các lần review, đã xử lý hết các thiếu sót: bổ sung bảng `Admin` cho auth, thêm lại Fluent API indexes, chuẩn hóa kiểu Date, và cấu trúc lại các trường JSONB dạng object.

---

## 1. Tổng quan các bảng

| Bảng | Mục đích |
|---|---|
| `Admins` | Tài khoản đăng nhập quản trị (JWT auth) |
| `Posts` | Bài viết blog |
| `Projects` | Dự án portfolio (Selected Works + Case Study) |
| `ProjectSteps` | Lộ trình triển khai theo bước của từng project |
| `Tags` | Nhãn dùng chung cho Post và Project |
| `PostTags` / `ProjectTags` | Bảng nối many-to-many |
| `Skills` | Kỹ năng theo nhóm (Cloud, Development, Tools...) |
| `Certifications` | Chứng chỉ |
| `Experiences` | Timeline kinh nghiệm |

---

## 2. SQL DDL đầy đủ

```sql
-- ============================================
-- ADMIN (Auth)
-- ============================================
CREATE TABLE "Admins" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Username" varchar(100) NOT NULL,
    "PasswordHash" varchar(255) NOT NULL,
    "CreatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX "IX_Admins_Username" ON "Admins" ("Username");


-- ============================================
-- TAGS (dùng chung Post + Project)
-- ============================================
CREATE TABLE "Tags" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Name" varchar(100) NOT NULL,
    "Slug" varchar(100) NOT NULL
);
CREATE UNIQUE INDEX "IX_Tags_Slug" ON "Tags" ("Slug");


-- ============================================
-- POSTS (Blog)
-- ============================================
CREATE TABLE "Posts" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Title" varchar(255) NOT NULL,
    "Slug" varchar(255) NOT NULL,
    "Category" varchar(100) NULL,           -- vd: "AWS Tips", "Networking"
    "Summary" varchar(500) NULL,
    "Content" text NOT NULL,                -- Markdown, hỗ trợ callout + ảnh nhúng
    "CoverImageUrl" varchar(500) NULL,
    "IsPublished" boolean NOT NULL DEFAULT false,
    "PublishedAt" timestamptz NULL,
    "ViewCount" bigint NOT NULL DEFAULT 0,
    "CreatedAt" timestamptz NOT NULL DEFAULT now(),
    "UpdatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX "IX_Posts_Slug" ON "Posts" ("Slug");
CREATE INDEX "IX_Posts_Published" ON "Posts" ("IsPublished", "PublishedAt" DESC);


CREATE TABLE "PostTags" (
    "PostId" uuid NOT NULL REFERENCES "Posts"("Id") ON DELETE CASCADE,
    "TagId" uuid NOT NULL REFERENCES "Tags"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("PostId", "TagId")
);


-- ============================================
-- PROJECTS (Portfolio + Case Study)
-- ============================================
CREATE TABLE "Projects" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Title" varchar(255) NOT NULL,
    "Slug" varchar(255) NOT NULL,
    "Summary" varchar(500) NULL,
    "Content" text NULL,                    -- Tổng quan / kiến trúc case study
    "TroubleshootingGuide" jsonb NULL,       -- [{ "title": "...", "description": "..." }]
    "KeyTakeaways" jsonb NULL,               -- [{ "title": "...", "description": "..." }]
    "ThumbnailUrl" varchar(500) NULL,
    "DemoUrl" varchar(500) NULL,
    "GithubUrl" varchar(500) NULL,
    "IsFeatured" boolean NOT NULL DEFAULT false,
    "DisplayOrder" integer NOT NULL DEFAULT 0,
    "IsPublished" boolean NOT NULL DEFAULT true,
    "CreatedAt" timestamptz NOT NULL DEFAULT now(),
    "UpdatedAt" timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX "IX_Projects_Slug" ON "Projects" ("Slug");
CREATE INDEX "IX_Projects_Featured" ON "Projects" ("IsPublished", "IsFeatured", "DisplayOrder");


CREATE TABLE "ProjectTags" (
    "ProjectId" uuid NOT NULL REFERENCES "Projects"("Id") ON DELETE CASCADE,
    "TagId" uuid NOT NULL REFERENCES "Tags"("Id") ON DELETE CASCADE,
    PRIMARY KEY ("ProjectId", "TagId")
);


CREATE TABLE "ProjectSteps" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "ProjectId" uuid NOT NULL REFERENCES "Projects"("Id") ON DELETE CASCADE,
    "StepNumber" integer NOT NULL,
    "Title" varchar(255) NOT NULL,
    "Content" text NOT NULL
);
CREATE UNIQUE INDEX "IX_ProjectSteps_Project_StepNumber" ON "ProjectSteps" ("ProjectId", "StepNumber");


-- ============================================
-- SKILLS
-- ============================================
CREATE TABLE "Skills" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Category" varchar(100) NOT NULL,       -- "Cloud & Infrastructure", "Development", "Tools & Practices"
    "Name" varchar(100) NOT NULL,
    "DisplayOrder" integer NOT NULL DEFAULT 0
);
CREATE INDEX "IX_Skills_Category_Order" ON "Skills" ("Category", "DisplayOrder");


-- ============================================
-- CERTIFICATIONS
-- ============================================
CREATE TABLE "Certifications" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Name" varchar(255) NOT NULL,
    "Issuer" varchar(150) NULL,
    "IssuedDate" date NULL,
    "ExpiryDate" date NULL,
    "CredentialUrl" varchar(500) NULL,
    "DisplayOrder" integer NOT NULL DEFAULT 0
);
CREATE INDEX "IX_Certifications_Order" ON "Certifications" ("DisplayOrder");


-- ============================================
-- EXPERIENCES
-- ============================================
CREATE TABLE "Experiences" (
    "Id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    "Title" varchar(255) NOT NULL,
    "Company" varchar(150) NULL,
    "StartDate" date NOT NULL,
    "EndDate" date NULL,                    -- NULL = đang diễn ra (hiển thị "Present")
    "Description" text NULL,
    "DisplayOrder" integer NOT NULL DEFAULT 0
);
CREATE INDEX "IX_Experiences_Order" ON "Experiences" ("DisplayOrder");
```

---

## 3. C# Entity Classes

```csharp
// Entities/Admin.cs
public class Admin
{
    public Guid Id { get; set; }
    public string Username { get; set; } = null!;
    public string PasswordHash { get; set; } = null!;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}

// Entities/Tag.cs
public class Tag
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string Slug { get; set; } = null!;

    public List<Post> Posts { get; set; } = new();
    public List<Project> Projects { get; set; } = new();
}

// Entities/Post.cs
public class Post
{
    public Guid Id { get; set; }
    public string Title { get; set; } = null!;
    public string Slug { get; set; } = null!;
    public string? Category { get; set; }
    public string? Summary { get; set; }
    public string Content { get; set; } = null!;
    public string? CoverImageUrl { get; set; }
    public bool IsPublished { get; set; }
    public DateTime? PublishedAt { get; set; }
    public long ViewCount { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public List<Tag> Tags { get; set; } = new();
}

// Entities/TakeawayItem.cs — dùng chung cho TroubleshootingGuide & KeyTakeaways
public class TakeawayItem
{
    public string Title { get; set; } = null!;
    public string Description { get; set; } = null!;
}

// Entities/Project.cs
public class Project
{
    public Guid Id { get; set; }
    public string Title { get; set; } = null!;
    public string Slug { get; set; } = null!;
    public string? Summary { get; set; }
    public string? Content { get; set; }
    public List<TakeawayItem> TroubleshootingGuide { get; set; } = new();
    public List<TakeawayItem> KeyTakeaways { get; set; } = new();
    public string? ThumbnailUrl { get; set; }
    public string? DemoUrl { get; set; }
    public string? GithubUrl { get; set; }
    public bool IsFeatured { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsPublished { get; set; } = true;
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;

    public List<Tag> Tags { get; set; } = new();
    public List<ProjectStep> Steps { get; set; } = new();
}

// Entities/ProjectStep.cs
public class ProjectStep
{
    public Guid Id { get; set; }
    public Guid ProjectId { get; set; }
    public int StepNumber { get; set; }
    public string Title { get; set; } = null!;
    public string Content { get; set; } = null!;

    public Project? Project { get; set; }
}

// Entities/Skill.cs
public class Skill
{
    public Guid Id { get; set; }
    public string Category { get; set; } = null!;
    public string Name { get; set; } = null!;
    public int DisplayOrder { get; set; }
}

// Entities/Certification.cs
public class Certification
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Issuer { get; set; }
    public DateOnly? IssuedDate { get; set; }
    public DateOnly? ExpiryDate { get; set; }
    public string? CredentialUrl { get; set; }
    public int DisplayOrder { get; set; }
}

// Entities/Experience.cs
public class Experience
{
    public Guid Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Company { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }   // null = đang diễn ra
    public string? Description { get; set; }
    public int DisplayOrder { get; set; }
}
```

---

## 4. AppDbContext.cs

```csharp
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Admin> Admins => Set<Admin>();
    public DbSet<Post> Posts => Set<Post>();
    public DbSet<Project> Projects => Set<Project>();
    public DbSet<ProjectStep> ProjectSteps => Set<ProjectStep>();
    public DbSet<Tag> Tags => Set<Tag>();
    public DbSet<Skill> Skills => Set<Skill>();
    public DbSet<Certification> Certifications => Set<Certification>();
    public DbSet<Experience> Experiences => Set<Experience>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // ---- Unique constraints ----
        modelBuilder.Entity<Admin>().HasIndex(a => a.Username).IsUnique();
        modelBuilder.Entity<Post>().HasIndex(p => p.Slug).IsUnique();
        modelBuilder.Entity<Project>().HasIndex(p => p.Slug).IsUnique();
        modelBuilder.Entity<Tag>().HasIndex(t => t.Slug).IsUnique();

        // ---- ProjectStep: composite unique + cascade delete ----
        modelBuilder.Entity<ProjectStep>()
            .HasOne(s => s.Project)
            .WithMany(p => p.Steps)
            .HasForeignKey(s => s.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<ProjectStep>()
            .HasIndex(s => new { s.ProjectId, s.StepNumber })
            .IsUnique();

        // ---- Many-to-many: Post <-> Tag ----
        modelBuilder.Entity<Post>()
            .HasMany(p => p.Tags)
            .WithMany(t => t.Posts)
            .UsingEntity(j => j.ToTable("PostTags"));

        // ---- Many-to-many: Project <-> Tag ----
        modelBuilder.Entity<Project>()
            .HasMany(p => p.Tags)
            .WithMany(t => t.Projects)
            .UsingEntity(j => j.ToTable("ProjectTags"));

        // ---- JSONB columns ----
        modelBuilder.Entity<Project>()
            .Property(p => p.TroubleshootingGuide)
            .HasColumnType("jsonb");

        modelBuilder.Entity<Project>()
            .Property(p => p.KeyTakeaways)
            .HasColumnType("jsonb");

        // ---- Composite indexes cho query trang chủ ----
        modelBuilder.Entity<Skill>().HasIndex(s => new { s.Category, s.DisplayOrder });
        modelBuilder.Entity<Certification>().HasIndex(c => c.DisplayOrder);
        modelBuilder.Entity<Experience>().HasIndex(e => e.DisplayOrder);
        modelBuilder.Entity<Project>().HasIndex(p => new { p.IsPublished, p.IsFeatured, p.DisplayOrder });
        modelBuilder.Entity<Post>().HasIndex(p => new { p.IsPublished, p.PublishedAt });
    }
}
```

---

## 5. Ghi chú kỹ thuật quan trọng (không thuộc DB nhưng liên quan trực tiếp)

- **Callout blocks trong `Content`:** Bài viết có các khối cảnh báo màu (tip/warning/danger/info). `Content` vẫn lưu dạng Markdown thuần trong DB — xử lý hiển thị nằm ở frontend, dùng MDX hoặc parser hỗ trợ cú pháp callout (kiểu Docusaurus `:::tip ... :::`).
- **Ảnh nhúng trong nội dung:** Không lưu ảnh trong DB. Upload lên Supabase Storage (hoặc Cloudinary), chèn URL vào Markdown dạng `![alt](url)`.
- **`ViewCount`:** Cân nhắc không update đồng bộ mỗi request để tránh tải DB — có thể dùng debounce phía client hoặc batch update định kỳ nếu traffic tăng.
- **`Category` trên `Post`:** Thêm để tách biệt với `Tags` (dựa theo giao diện có nhãn riêng như "AWS Tips" khác với các tag chip AWS/FREE TIER/TROUBLESHOOTING). Xác nhận lại nhu cầu thực tế trước khi dùng.

---

## 6. Thứ tự migration đề xuất

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

Tạo theo thứ tự bảng không phụ thuộc trước: `Admins`, `Tags`, `Skills`, `Certifications`, `Experiences` → sau đó `Posts`, `Projects` → cuối cùng `PostTags`, `ProjectTags`, `ProjectSteps` (phụ thuộc FK).
