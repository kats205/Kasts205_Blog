using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.HttpOverrides;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using PortfolioBlog.Api.Data;
using PortfolioBlog.Api.Middleware;
using PortfolioBlog.Api.Models;
using PortfolioBlog.Api.Scripts;

var builder = WebApplication.CreateBuilder(args);

// ── Services ────────────────────────────────────────────────────────────────

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddOpenApi();

// Forwarded Headers for Railway / Render reverse proxy environments
builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
});

// Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

// Password Hasher (PBKDF2)
builder.Services.AddScoped<IPasswordHasher<Admin>, PasswordHasher<Admin>>();

// JWT Authentication
var configuredJwtSecret = builder.Configuration["Jwt:SecretKey"];
if (builder.Environment.IsProduction() && string.IsNullOrWhiteSpace(configuredJwtSecret))
{
    throw new InvalidOperationException("CRITICAL SECURITY ERROR: 'Jwt:SecretKey' must be explicitly configured in environment variables when running in Production mode.");
}

var jwtSecret = configuredJwtSecret ?? "DEV_ONLY_SUPER_SECRET_KEY_MUST_BE_LONG_ENOUGH_FOR_HS256";
var jwtIssuer = builder.Configuration["Jwt:Issuer"] ?? "PortfolioBlogApi";
var jwtAudience = builder.Configuration["Jwt:Audience"] ?? "PortfolioBlogClient";

builder.Services.AddAuthentication(options =>
{
    options.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    options.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
})
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = jwtIssuer,
        ValidAudience = jwtAudience,
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret))
    };

    options.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            var cookieToken = context.Request.Cookies["token"];
            if (!string.IsNullOrEmpty(cookieToken))
            {
                context.Token = cookieToken;
            }
            return Task.CompletedTask;
        }
    };
});

builder.Services.AddAuthorization();

// CORS Policies with AllowCredentials for HttpOnly cookie authentication
builder.Services.AddCors(options =>
{
    options.AddPolicy("LocalDev", policy =>
        policy.WithOrigins("http://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials());

    var prodOrigins = builder.Configuration["AllowedOrigins"]?.Split(',', StringSplitOptions.RemoveEmptyEntries)
                      ?? new[] { "https://localhost:3000" };

    options.AddPolicy("Production", policy =>
        policy.WithOrigins(prodOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials());
});

var app = builder.Build();

// Seed Default Admin Account on startup
await SeedAdmin.InitializeAsync(app.Services, app.Configuration);

// ── Middleware pipeline ──────────────────────────────────────────────────────

app.UseForwardedHeaders();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseMiddleware<LoginRateLimitMiddleware>();

app.UseCors(app.Environment.IsDevelopment() ? "LocalDev" : "Production");

app.UseAuthentication();
app.UseAuthorization();

app.UseMiddleware<CsrfMiddleware>();

app.MapControllers();

// Health check endpoint
app.MapGet("/api/health", () => Results.Ok(new { status = "ok", timestamp = DateTime.UtcNow }));

app.Run();
