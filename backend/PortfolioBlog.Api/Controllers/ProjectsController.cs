using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using PortfolioBlog.Api.Data;
using PortfolioBlog.Api.DTOs;
using PortfolioBlog.Api.Models;

namespace PortfolioBlog.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProjectsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProjectsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProjectResponseDto>>> GetAll()
        {
            var query = _context.Projects.AsNoTracking().Include(p => p.Tags).Include(p => p.Steps).AsQueryable();
            if (!User.Identity?.IsAuthenticated == true)
            {
                query = query.Where(p => p.IsPublished);
            }

            var projects = await query.OrderBy(p => p.DisplayOrder).ThenByDescending(p => p.CreatedAt).ToListAsync();
            return Ok(projects.Select(MapToDto));
        }

        [HttpGet("{slug}")]
        public async Task<ActionResult<ProjectResponseDto>> GetBySlug(string slug)
        {
            var project = await _context.Projects
                .AsNoTracking()
                .Include(p => p.Tags)
                .Include(p => p.Steps)
                .FirstOrDefaultAsync(p => p.Slug == slug);

            if (project == null || (!project.IsPublished && !User.Identity?.IsAuthenticated == true))
            {
                return NotFound();
            }

            return Ok(MapToDto(project));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<ProjectResponseDto>> Create([FromBody] CreateProjectDto dto)
        {
            var project = new Project
            {
                Id = Guid.NewGuid(),
                Title = dto.Title,
                Slug = dto.Slug,
                Summary = dto.Summary,
                Content = dto.Content,
                ThumbnailUrl = dto.ThumbnailUrl,
                DemoUrl = dto.DemoUrl,
                GithubUrl = dto.GithubUrl,
                IsFeatured = dto.IsFeatured,
                DisplayOrder = dto.DisplayOrder,
                IsPublished = dto.IsPublished,
                TroubleshootingGuide = dto.TroubleshootingGuide,
                KeyTakeaways = dto.KeyTakeaways,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            foreach (var step in dto.Steps)
            {
                project.Steps.Add(new ProjectStep
                {
                    Id = Guid.NewGuid(),
                    ProjectId = project.Id,
                    StepNumber = step.StepNumber,
                    Title = step.Title,
                    Content = step.Content
                });
            }

            var distinctTags = dto.TagNames.Where(t => !string.IsNullOrWhiteSpace(t)).Distinct().ToList();
            if (distinctTags.Any())
            {
                var existingTags = await _context.Tags.Where(t => distinctTags.Contains(t.Name)).ToListAsync();
                project.Tags.AddRange(existingTags);
            }

            _context.Projects.Add(project);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBySlug), new { slug = project.Slug }, MapToDto(project));
        }

        [Authorize]
        [HttpPut("{id:guid}")]
        public async Task<ActionResult<ProjectResponseDto>> Update(Guid id, [FromBody] UpdateProjectDto dto)
        {
            var project = await _context.Projects.Include(p => p.Tags).Include(p => p.Steps).FirstOrDefaultAsync(p => p.Id == id);
            if (project == null)
            {
                return NotFound();
            }

            project.Title = dto.Title;
            project.Slug = dto.Slug;
            project.Summary = dto.Summary;
            project.Content = dto.Content;
            project.ThumbnailUrl = dto.ThumbnailUrl;
            project.DemoUrl = dto.DemoUrl;
            project.GithubUrl = dto.GithubUrl;
            project.IsFeatured = dto.IsFeatured;
            project.DisplayOrder = dto.DisplayOrder;
            project.IsPublished = dto.IsPublished;
            project.TroubleshootingGuide = dto.TroubleshootingGuide;
            project.KeyTakeaways = dto.KeyTakeaways;
            project.UpdatedAt = DateTime.UtcNow;

            project.Tags.Clear();
            var distinctTags = dto.TagNames.Where(t => !string.IsNullOrWhiteSpace(t)).Distinct().ToList();
            if (distinctTags.Any())
            {
                var existingTags = await _context.Tags.Where(t => distinctTags.Contains(t.Name)).ToListAsync();
                project.Tags.AddRange(existingTags);
            }

            _context.ProjectSteps.RemoveRange(project.Steps);
            project.Steps.Clear();

            foreach (var step in dto.Steps)
            {
                project.Steps.Add(new ProjectStep
                {
                    Id = Guid.NewGuid(),
                    ProjectId = project.Id,
                    StepNumber = step.StepNumber,
                    Title = step.Title,
                    Content = step.Content
                });
            }

            await _context.SaveChangesAsync();
            return Ok(MapToDto(project));
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var project = await _context.Projects.FindAsync(id);
            if (project == null)
            {
                return NotFound();
            }

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private static ProjectResponseDto MapToDto(Project project) => new()
        {
            Id = project.Id,
            Title = project.Title,
            Slug = project.Slug,
            Summary = project.Summary,
            Content = project.Content,
            ThumbnailUrl = project.ThumbnailUrl,
            DemoUrl = project.DemoUrl,
            GithubUrl = project.GithubUrl,
            IsFeatured = project.IsFeatured,
            DisplayOrder = project.DisplayOrder,
            IsPublished = project.IsPublished,
            CreatedAt = project.CreatedAt,
            UpdatedAt = project.UpdatedAt,
            TroubleshootingGuide = project.TroubleshootingGuide,
            KeyTakeaways = project.KeyTakeaways,
            Tags = project.Tags.Select(t => t.Name).ToList(),
            Steps = project.Steps.OrderBy(s => s.StepNumber).Select(s => new ProjectStepResponseDto
            {
                Id = s.Id,
                StepNumber = s.StepNumber,
                Title = s.Title,
                Content = s.Content
            }).ToList()
        };
    }
}
