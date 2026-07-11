using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using PortfolioBlog.Api.Data;
using PortfolioBlog.Api.DTOs;
using PortfolioBlog.Api.Models;

namespace PortfolioBlog.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IPasswordHasher<Admin> _passwordHasher;
        private readonly IConfiguration _config;
        private readonly IWebHostEnvironment _env;

        public AuthController(
            AppDbContext context,
            IPasswordHasher<Admin> passwordHasher,
            IConfiguration config,
            IWebHostEnvironment env)
        {
            _context = context;
            _passwordHasher = passwordHasher;
            _config = config;
            _env = env;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequestDto dto)
        {
            var admin = await _context.Admins.FirstOrDefaultAsync(a => a.Username == dto.Username);
            if (admin == null)
            {
                return Unauthorized(new { message = "Sai tên đăng nhập hoặc mật khẩu." });
            }

            var verificationResult = _passwordHasher.VerifyHashedPassword(admin, admin.PasswordHash, dto.Password);
            if (verificationResult == PasswordVerificationResult.Failed)
            {
                return Unauthorized(new { message = "Sai tên đăng nhập hoặc mật khẩu." });
            }

            var configuredSecret = _config["Jwt:SecretKey"];
            if (_env.IsProduction() && string.IsNullOrWhiteSpace(configuredSecret))
            {
                throw new InvalidOperationException("CRITICAL SECURITY ERROR: 'Jwt:SecretKey' must be explicitly configured in environment variables in Production mode.");
            }

            var jwtSecret = configuredSecret ?? "DEV_ONLY_SUPER_SECRET_KEY_MUST_BE_LONG_ENOUGH_FOR_HS256";
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret));
            var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var claims = new[]
            {
                new Claim(ClaimTypes.NameIdentifier, admin.Id.ToString()),
                new Claim(ClaimTypes.Name, admin.Username),
                new Claim(ClaimTypes.Role, "Admin")
            };

            var tokenExpiry = DateTime.UtcNow.AddDays(7);
            var token = new JwtSecurityToken(
                issuer: _config["Jwt:Issuer"] ?? "PortfolioBlogApi",
                audience: _config["Jwt:Audience"] ?? "PortfolioBlogClient",
                claims: claims,
                expires: tokenExpiry,
                signingCredentials: credentials);

            var jwtString = new JwtSecurityTokenHandler().WriteToken(token);

            // Generate cryptographically secure CSRF token
            var csrfBytes = new byte[32];
            RandomNumberGenerator.Fill(csrfBytes);
            var csrfToken = Convert.ToBase64String(csrfBytes);

            var isProd = _env.IsProduction();

            var tokenCookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = isProd,
                SameSite = isProd ? SameSiteMode.None : SameSiteMode.Lax,
                Expires = tokenExpiry,
                Path = "/"
            };

            var csrfCookieOptions = new CookieOptions
            {
                HttpOnly = false, // Accessible by JavaScript to attach as X-CSRF-Token header
                Secure = isProd,
                SameSite = isProd ? SameSiteMode.None : SameSiteMode.Lax,
                Expires = tokenExpiry,
                Path = "/"
            };

            Response.Cookies.Append("token", jwtString, tokenCookieOptions);
            Response.Cookies.Append("csrf_token", csrfToken, csrfCookieOptions);

            return Ok(new AuthResponseDto { Message = "Đăng nhập thành công." });
        }

        [Authorize]
        [HttpPost("logout")]
        public IActionResult Logout()
        {
            var isProd = _env.IsProduction();
            var clearOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = isProd,
                SameSite = isProd ? SameSiteMode.None : SameSiteMode.Lax,
                Expires = DateTime.UtcNow.AddDays(-1),
                Path = "/"
            };

            var csrfClearOptions = new CookieOptions
            {
                HttpOnly = false,
                Secure = isProd,
                SameSite = isProd ? SameSiteMode.None : SameSiteMode.Lax,
                Expires = DateTime.UtcNow.AddDays(-1),
                Path = "/"
            };

            Response.Cookies.Delete("token", clearOptions);
            Response.Cookies.Delete("csrf_token", csrfClearOptions);

            return Ok(new { message = "Đã đăng xuất." });
        }

        [Authorize]
        [HttpGet("me")]
        public IActionResult GetMe()
        {
            return Ok(new
            {
                username = User.Identity?.Name,
                role = "Admin"
            });
        }
    }
}
