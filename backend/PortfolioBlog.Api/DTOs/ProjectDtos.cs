using System.ComponentModel.DataAnnotations;
using PortfolioBlog.Api.Models;

namespace PortfolioBlog.Api.DTOs
{
    public class CreateProjectDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Slug { get; set; } = string.Empty;

        public string? Summary { get; set; }
        public string? Content { get; set; }
        public string? ThumbnailUrl { get; set; }
        public string? DemoUrl { get; set; }
        public string? GithubUrl { get; set; }
        public bool IsFeatured { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsPublished { get; set; } = true;
        public List<TakeawayItem> TroubleshootingGuide { get; set; } = new();
        public List<TakeawayItem> KeyTakeaways { get; set; } = new();
        public List<string> TagNames { get; set; } = new();
        public List<CreateProjectStepDto> Steps { get; set; } = new();
    }

    public class UpdateProjectDto : CreateProjectDto { }

    public class CreateProjectStepDto
    {
        public int StepNumber { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
    }

    public class ProjectResponseDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
        public string? Summary { get; set; }
        public string? Content { get; set; }
        public string? ThumbnailUrl { get; set; }
        public string? DemoUrl { get; set; }
        public string? GithubUrl { get; set; }
        public bool IsFeatured { get; set; }
        public int DisplayOrder { get; set; }
        public bool IsPublished { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public List<TakeawayItem> TroubleshootingGuide { get; set; } = new();
        public List<TakeawayItem> KeyTakeaways { get; set; } = new();
        public List<string> Tags { get; set; } = new();
        public List<ProjectStepResponseDto> Steps { get; set; } = new();
    }

    public class ProjectStepResponseDto
    {
        public Guid Id { get; set; }
        public int StepNumber { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Content { get; set; } = string.Empty;
    }
}
