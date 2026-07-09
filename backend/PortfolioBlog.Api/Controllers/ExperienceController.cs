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
    public class ExperienceController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ExperienceController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ExperienceDto>>> GetAll()
        {
            var items = await _context.Experiences.OrderBy(e => e.DisplayOrder).ThenByDescending(e => e.StartDate).ToListAsync();
            return Ok(items.Select(e => new ExperienceDto
            {
                Id = e.Id,
                Title = e.Title,
                Company = e.Company,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                Description = e.Description,
                DisplayOrder = e.DisplayOrder
            }));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<ExperienceDto>> Create([FromBody] CreateExperienceDto dto)
        {
            var exp = new Experience
            {
                Id = Guid.NewGuid(),
                Title = dto.Title,
                Company = dto.Company,
                StartDate = dto.StartDate,
                EndDate = dto.EndDate,
                Description = dto.Description,
                DisplayOrder = dto.DisplayOrder
            };

            _context.Experiences.Add(exp);
            await _context.SaveChangesAsync();

            return Ok(new ExperienceDto
            {
                Id = exp.Id,
                Title = exp.Title,
                Company = exp.Company,
                StartDate = exp.StartDate,
                EndDate = exp.EndDate,
                Description = exp.Description,
                DisplayOrder = exp.DisplayOrder
            });
        }

        [Authorize]
        [HttpPut("{id:guid}")]
        public async Task<ActionResult<ExperienceDto>> Update(Guid id, [FromBody] CreateExperienceDto dto)
        {
            var exp = await _context.Experiences.FindAsync(id);
            if (exp == null) return NotFound();

            exp.Title = dto.Title;
            exp.Company = dto.Company;
            exp.StartDate = dto.StartDate;
            exp.EndDate = dto.EndDate;
            exp.Description = dto.Description;
            exp.DisplayOrder = dto.DisplayOrder;

            await _context.SaveChangesAsync();

            return Ok(new ExperienceDto
            {
                Id = exp.Id,
                Title = exp.Title,
                Company = exp.Company,
                StartDate = exp.StartDate,
                EndDate = exp.EndDate,
                Description = exp.Description,
                DisplayOrder = exp.DisplayOrder
            });
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var exp = await _context.Experiences.FindAsync(id);
            if (exp == null) return NotFound();

            _context.Experiences.Remove(exp);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
