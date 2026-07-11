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
    public class SkillsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SkillsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<SkillDto>>> GetAll()
        {
            var skills = await _context.Skills.OrderBy(s => s.DisplayOrder).ThenBy(s => s.Name).ToListAsync();
            return Ok(skills.Select(s => new SkillDto
            {
                Id = s.Id,
                Name = s.Name,
                Category = s.Category,
                DisplayOrder = s.DisplayOrder
            }));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<SkillDto>> Create([FromBody] CreateSkillDto dto)
        {
            var skill = new Skill
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Category = dto.Category,
                DisplayOrder = dto.DisplayOrder
            };

            _context.Skills.Add(skill);
            await _context.SaveChangesAsync();

            return Ok(new SkillDto
            {
                Id = skill.Id,
                Name = skill.Name,
                Category = skill.Category,
                DisplayOrder = skill.DisplayOrder
            });
        }

        [Authorize]
        [HttpPut("{id:guid}")]
        public async Task<ActionResult<SkillDto>> Update(Guid id, [FromBody] CreateSkillDto dto)
        {
            var skill = await _context.Skills.FindAsync(id);
            if (skill == null) return NotFound();

            skill.Name = dto.Name;
            skill.Category = dto.Category;
            skill.DisplayOrder = dto.DisplayOrder;

            await _context.SaveChangesAsync();
            return Ok(new SkillDto
            {
                Id = skill.Id,
                Name = skill.Name,
                Category = skill.Category,
                DisplayOrder = skill.DisplayOrder
            });
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var skill = await _context.Skills.FindAsync(id);
            if (skill == null) return NotFound();

            _context.Skills.Remove(skill);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
