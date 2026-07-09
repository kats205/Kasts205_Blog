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
    public class PostsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public PostsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<PostResponseDto>>> GetAll([FromQuery] bool? publishedOnly = true)
        {
            var query = _context.Posts.AsNoTracking().Include(p => p.Tags).AsQueryable();

            if (publishedOnly == true && !User.Identity?.IsAuthenticated == true)
            {
                query = query.Where(p => p.IsPublished);
            }

            var posts = await query.OrderByDescending(p => p.CreatedAt).ToListAsync();

            return Ok(posts.Select(MapToDto));
        }

        [HttpGet("{slug}")]
        public async Task<ActionResult<PostResponseDto>> GetBySlug(string slug)
        {
            var post = await _context.Posts.AsNoTracking().Include(p => p.Tags)
                .FirstOrDefaultAsync(p => p.Slug == slug);

            if (post == null || (!post.IsPublished && !User.Identity?.IsAuthenticated == true))
            {
                return NotFound(new { message = "Không tìm thấy bài viết." });
            }

            return Ok(MapToDto(post));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<PostResponseDto>> Create([FromBody] CreatePostDto dto)
        {
            var post = new Post
            {
                Id = Guid.NewGuid(),
                Title = dto.Title,
                Slug = dto.Slug,
                Category = dto.Category,
                Summary = dto.Summary,
                Content = dto.Content,
                CoverImageUrl = dto.CoverImageUrl,
                IsPublished = dto.IsPublished,
                PublishedAt = dto.IsPublished ? DateTime.UtcNow : null,
                CreatedAt = DateTime.UtcNow,
                UpdatedAt = DateTime.UtcNow
            };

            var distinctTags = dto.TagNames.Where(t => !string.IsNullOrWhiteSpace(t)).Distinct().ToList();
            if (distinctTags.Any())
            {
                var existingTags = await _context.Tags.Where(t => distinctTags.Contains(t.Name)).ToListAsync();
                post.Tags.AddRange(existingTags);
            }

            _context.Posts.Add(post);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetBySlug), new { slug = post.Slug }, MapToDto(post));
        }

        [Authorize]
        [HttpPut("{id:guid}")]
        public async Task<ActionResult<PostResponseDto>> Update(Guid id, [FromBody] UpdatePostDto dto)
        {
            var post = await _context.Posts.Include(p => p.Tags).FirstOrDefaultAsync(p => p.Id == id);
            if (post == null)
            {
                return NotFound();
            }

            post.Title = dto.Title;
            post.Slug = dto.Slug;
            post.Category = dto.Category;
            post.Summary = dto.Summary;
            post.Content = dto.Content;
            post.CoverImageUrl = dto.CoverImageUrl;

            if (dto.IsPublished && !post.IsPublished)
            {
                post.PublishedAt = DateTime.UtcNow;
            }
            post.IsPublished = dto.IsPublished;
            post.UpdatedAt = DateTime.UtcNow;

            post.Tags.Clear();
            var distinctTags = dto.TagNames.Where(t => !string.IsNullOrWhiteSpace(t)).Distinct().ToList();
            if (distinctTags.Any())
            {
                var existingTags = await _context.Tags.Where(t => distinctTags.Contains(t.Name)).ToListAsync();
                post.Tags.AddRange(existingTags);
            }

            await _context.SaveChangesAsync();
            return Ok(MapToDto(post));
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var post = await _context.Posts.FindAsync(id);
            if (post == null)
            {
                return NotFound();
            }

            _context.Posts.Remove(post);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        private static PostResponseDto MapToDto(Post post) => new()
        {
            Id = post.Id,
            Title = post.Title,
            Slug = post.Slug,
            Category = post.Category,
            Summary = post.Summary,
            Content = post.Content,
            CoverImageUrl = post.CoverImageUrl,
            IsPublished = post.IsPublished,
            PublishedAt = post.PublishedAt,
            ViewCount = post.ViewCount,
            CreatedAt = post.CreatedAt,
            UpdatedAt = post.UpdatedAt,
            Tags = post.Tags.Select(t => t.Name).ToList()
        };
    }
}
