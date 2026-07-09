using System.ComponentModel.DataAnnotations;

namespace PortfolioBlog.Api.DTOs
{
    public class CreatePostDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Slug { get; set; } = string.Empty;

        public string? Category { get; set; }
        public string? Summary { get; set; }

        [Required]
        public string Content { get; set; } = string.Empty;

        public string? CoverImageUrl { get; set; }
        public bool IsPublished { get; set; }
        public List<string> TagNames { get; set; } = new();
    }

    public class UpdatePostDto : CreatePostDto { }

    public class PostResponseDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
        public string? Category { get; set; }
        public string? Summary { get; set; }
        public string Content { get; set; } = string.Empty;
        public string? CoverImageUrl { get; set; }
        public bool IsPublished { get; set; }
        public DateTime? PublishedAt { get; set; }
        public long ViewCount { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime UpdatedAt { get; set; }
        public List<string> Tags { get; set; } = new();
    }
}
