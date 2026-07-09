using System.ComponentModel.DataAnnotations;

namespace PortfolioBlog.Api.DTOs
{
    public class LoginRequestDto
    {
        [Required]
        public string Username { get; set; } = string.Empty;

        [Required]
        public string Password { get; set; } = string.Empty;
    }

    public class AuthResponseDto
    {
        public string Message { get; set; } = string.Empty;
    }
}
