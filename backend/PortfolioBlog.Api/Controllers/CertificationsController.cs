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
    public class CertificationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CertificationsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CertificationDto>>> GetAll()
        {
            var items = await _context.Certifications.OrderBy(c => c.DisplayOrder).ThenByDescending(c => c.IssuedDate).ToListAsync();
            return Ok(items.Select(c => new CertificationDto
            {
                Id = c.Id,
                Name = c.Name,
                Issuer = c.Issuer,
                IssuedDate = c.IssuedDate,
                ExpiryDate = c.ExpiryDate,
                CredentialUrl = c.CredentialUrl,
                DisplayOrder = c.DisplayOrder
            }));
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<CertificationDto>> Create([FromBody] CreateCertificationDto dto)
        {
            var cert = new Certification
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Issuer = dto.Issuer,
                IssuedDate = dto.IssuedDate,
                ExpiryDate = dto.ExpiryDate,
                CredentialUrl = dto.CredentialUrl,
                DisplayOrder = dto.DisplayOrder
            };

            _context.Certifications.Add(cert);
            await _context.SaveChangesAsync();

            return Ok(new CertificationDto
            {
                Id = cert.Id,
                Name = cert.Name,
                Issuer = cert.Issuer,
                IssuedDate = cert.IssuedDate,
                ExpiryDate = cert.ExpiryDate,
                CredentialUrl = cert.CredentialUrl,
                DisplayOrder = cert.DisplayOrder
            });
        }

        [Authorize]
        [HttpPut("{id:guid}")]
        public async Task<ActionResult<CertificationDto>> Update(Guid id, [FromBody] CreateCertificationDto dto)
        {
            var cert = await _context.Certifications.FindAsync(id);
            if (cert == null) return NotFound();

            cert.Name = dto.Name;
            cert.Issuer = dto.Issuer;
            cert.IssuedDate = dto.IssuedDate;
            cert.ExpiryDate = dto.ExpiryDate;
            cert.CredentialUrl = dto.CredentialUrl;
            cert.DisplayOrder = dto.DisplayOrder;

            await _context.SaveChangesAsync();

            return Ok(new CertificationDto
            {
                Id = cert.Id,
                Name = cert.Name,
                Issuer = cert.Issuer,
                IssuedDate = cert.IssuedDate,
                ExpiryDate = cert.ExpiryDate,
                CredentialUrl = cert.CredentialUrl,
                DisplayOrder = cert.DisplayOrder
            });
        }

        [Authorize]
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var cert = await _context.Certifications.FindAsync(id);
            if (cert == null) return NotFound();

            _context.Certifications.Remove(cert);
            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
