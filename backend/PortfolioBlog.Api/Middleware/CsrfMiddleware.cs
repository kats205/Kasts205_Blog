using System.Security.Cryptography;
using System.Text;

namespace PortfolioBlog.Api.Middleware
{
    public class CsrfMiddleware
    {
        private readonly RequestDelegate _next;

        public CsrfMiddleware(RequestDelegate next)
        {
            _next = next;
        }

        public async Task InvokeAsync(HttpContext context)
        {
            var method = context.Request.Method;
            var path = context.Request.Path.Value?.TrimEnd('/') ?? string.Empty;

            // Enforce CSRF check on modifying methods (POST, PUT, DELETE) excluding login endpoint
            if ((HttpMethods.IsPost(method) || HttpMethods.IsPut(method) || HttpMethods.IsDelete(method))
                && !path.Equals("/api/auth/login", StringComparison.OrdinalIgnoreCase))
            {
                var cookieToken = context.Request.Cookies["csrf_token"];
                var headerToken = context.Request.Headers["X-CSRF-Token"].FirstOrDefault();

                if (string.IsNullOrEmpty(cookieToken) || string.IsNullOrEmpty(headerToken) ||
                    !ConstantTimeEquals(cookieToken, headerToken))
                {
                    context.Response.StatusCode = StatusCodes.Status403Forbidden;
                    context.Response.ContentType = "application/json";
                    await context.Response.WriteAsJsonAsync(new { message = "CSRF verification failed. Missing or invalid X-CSRF-Token." });
                    return;
                }
            }

            await _next(context);
        }

        private static bool ConstantTimeEquals(string a, string b)
        {
            var bytesA = Encoding.UTF8.GetBytes(a);
            var bytesB = Encoding.UTF8.GetBytes(b);

            if (bytesA.Length != bytesB.Length)
            {
                return false;
            }

            return CryptographicOperations.FixedTimeEquals(bytesA, bytesB);
        }
    }
}
