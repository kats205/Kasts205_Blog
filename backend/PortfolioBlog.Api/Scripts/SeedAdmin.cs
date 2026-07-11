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

            var env = scope.ServiceProvider.GetRequiredService<IWebHostEnvironment>();
            var defaultUsername = config["Admin:Username"] ?? "admin";
            var configuredPassword = config["Admin:Password"];

            if (env.IsProduction() && string.IsNullOrWhiteSpace(configuredPassword))
            {
                throw new InvalidOperationException("CRITICAL SECURITY ERROR: 'Admin:Password' must be explicitly set in environment variables when running in Production mode. Seeding default passwords in Production is prohibited.");
            }

            var defaultPassword = configuredPassword ?? "DevOnly_Admin@Kats205!2026";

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
