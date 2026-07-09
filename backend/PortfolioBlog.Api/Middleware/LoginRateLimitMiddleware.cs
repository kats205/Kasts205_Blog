using System.Collections.Concurrent;

namespace PortfolioBlog.Api.Middleware
{
    public class LoginRateLimitMiddleware
    {
        private readonly RequestDelegate _next;
        private static readonly ConcurrentDictionary<string, (int Count, DateTime WindowStart)> _attempts = new();
        private const int MaxAttempts = 5;
        private static readonly TimeSpan WindowDuration = TimeSpan.FromMinutes(1);

        public LoginRateLimitMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var path = context.Request.Path.Value?.TrimEnd('/') ?? string.Empty;
            if (HttpMethods.IsPost(context.Request.Method) && path.Equals("/api/auth/login", StringComparison.OrdinalIgnoreCase))
            {
                var ip = ResolveClientIp(context);
                var now = DateTime.UtcNow;

                _attempts.AddOrUpdate(ip,
                    (1, now),
                    (key, old) =>
                    {
                        if (now - old.WindowStart > WindowDuration)
                        {
                            return (1, now);
                        }
                        return (old.Count + 1, old.WindowStart);
                    });

                if (_attempts.TryGetValue(ip, out var entry) && entry.Count > MaxAttempts && (now - entry.WindowStart <= WindowDuration))
                {
                    context.Response.StatusCode = StatusCodes.Status429TooManyRequests;
                    context.Response.ContentType = "application/json";
                    await context.Response.WriteAsJsonAsync(new { message = "Quá nhiều lần thử đăng nhập. Vui lòng thử lại sau 1 phút." });
                    return;
                }
            }

            await _next(context);
        }

        private static string ResolveClientIp(HttpContext context)
        {
            var forwardedFor = context.Request.Headers["X-Forwarded-For"].FirstOrDefault();
            if (!string.IsNullOrWhiteSpace(forwardedFor))
            {
                var firstIp = forwardedFor.Split(',')[0].Trim();
                if (!string.IsNullOrEmpty(firstIp))
                {
                    return firstIp;
                }
            }

            return context.Connection.RemoteIpAddress?.ToString() ?? "unknown_ip";
        }
    }
}
