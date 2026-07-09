using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using PortfolioBlog.Api.Data;
using PortfolioBlog.Api.Models;

namespace PortfolioBlog.Api.Scripts
{
    public static class SeedAdmin
    {
        public static async Task InitializeAsync(IServiceProvider serviceProvider, IConfiguration config)
        {
            using var scope = serviceProvider.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();
            var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<Admin>>();

            if (await context.Admins.AnyAsync())
            {
                return;
            }

            var defaultUsername = config["Admin:Username"] ?? "admin";
            var defaultPassword = config["Admin:Password"] ?? "Admin@Kasts205!2026";

            var admin = new Admin
            {
                Id = Guid.NewGuid(),
                Username = defaultUsername,
                CreatedAt = DateTime.UtcNow
            };

            admin.PasswordHash = passwordHasher.HashPassword(admin, defaultPassword);

            context.Admins.Add(admin);
            await context.SaveChangesAsync();
        }
    }
}
