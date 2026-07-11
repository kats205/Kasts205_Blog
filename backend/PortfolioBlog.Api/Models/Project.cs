namespace PortfolioBlog.Api.Models;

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
