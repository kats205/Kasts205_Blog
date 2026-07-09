using System.ComponentModel.DataAnnotations;

namespace PortfolioBlog.Api.DTOs
{
    public class TagDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Slug { get; set; } = string.Empty;
    }

    public class CreateTagDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Slug { get; set; } = string.Empty;
    }

    public class SkillDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public int DisplayOrder { get; set; }
    }

    public class CreateSkillDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        public string Category { get; set; } = string.Empty;

        public int DisplayOrder { get; set; } = 0;
    }

    public class ExperienceDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public string? Company { get; set; }
        public DateOnly StartDate { get; set; }
        public DateOnly? EndDate { get; set; }
        public string? Description { get; set; }
        public int DisplayOrder { get; set; }
    }

    public class CreateExperienceDto
    {
        [Required]
        public string Title { get; set; } = string.Empty;

        public string? Company { get; set; }
        public DateOnly StartDate { get; set; }
        public DateOnly? EndDate { get; set; }
        public string? Description { get; set; }
        public int DisplayOrder { get; set; }
    }

    public class CertificationDto
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string? Issuer { get; set; }
        public DateOnly? IssuedDate { get; set; }
        public DateOnly? ExpiryDate { get; set; }
        public string? CredentialUrl { get; set; }
        public int DisplayOrder { get; set; }
    }

    public class CreateCertificationDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;

        public string? Issuer { get; set; }
        public DateOnly? IssuedDate { get; set; }
        public DateOnly? ExpiryDate { get; set; }
        public string? CredentialUrl { get; set; }
        public int DisplayOrder { get; set; }
    }
}
