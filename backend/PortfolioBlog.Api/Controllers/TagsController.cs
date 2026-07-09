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
    public class TagsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TagsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<TagDto>>> GetAll()
        {
            var tags = await _context.Tags.OrderBy(t => t.Name).ToListAsync();
            return Ok(tags.Select(t => new TagDto
            {
                Id = t.Id,
                Name = t.Name,
                Slug = t.Slug
            }));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<TagDto>> Create([FromBody] CreateTagDto dto)
        {
            if (await _context.Tags.AnyAsync(t => t.Name == dto.Name || t.Slug == dto.Slug))
            {
                return BadRequest(new { message = "Tag đã tồn tại." });
            }

            var tag = new Tag
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Slug = dto.Slug
            };

            _context.Tags.Add(tag);
            await _context.SaveChangesAsync();

            return Ok(new TagDto
            {
                Id = tag.Id,
                Name = tag.Name,
                Slug = tag.Slug
            });
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var tag = await _context.Tags.FindAsync(id);
            if (tag == null) return NotFound();

            _context.Tags.Remove(tag);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
