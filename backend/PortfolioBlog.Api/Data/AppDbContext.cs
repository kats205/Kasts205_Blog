using Microsoft.EntityFrameworkCore;
using PortfolioBlog.Api.Models;

namespace PortfolioBlog.Api.Data;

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
