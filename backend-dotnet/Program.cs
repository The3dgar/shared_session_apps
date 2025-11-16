using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

internal class Program
{
    private static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);

        // ----------------------------
        // Configure cookie auth
        // ----------------------------
        builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
            .AddCookie(options =>
            {
                options.Cookie.Name = "sessionId";
                options.Cookie.HttpOnly = true;

                // NECESARIO para que funcione entre diferentes puertos (locales) o subdominios
                // REQUIERE HTTPS (SecurePolicy.Always)
                options.Cookie.SameSite = SameSiteMode.None;
                options.Cookie.SecurePolicy = CookieSecurePolicy.Always;

                // Si vas a usar subdominios locales (ej: next.test.com, angular.test.com), 
                // descomenta la siguiente línea y ajusta el dominio base:
                // options.Cookie.Domain = ".test.com";

                options.Cookie.Path = "/";
                options.ExpireTimeSpan = TimeSpan.FromHours(2);
                options.Events = new CookieAuthenticationEvents
                {
                    OnRedirectToLogin = context =>
                    {
                        context.Response.StatusCode = (int)System.Net.HttpStatusCode.Unauthorized; // 401
                        return Task.CompletedTask;
                    }
                };
            });

        builder.Services.AddAuthorization();

        // ----------------------------
        // CORS CORREGIDO: Especifica los orígenes con AllowCredentials
        // ----------------------------
        builder.Services.AddCors(options =>
        {
            options.AddDefaultPolicy(policy =>
            {
                policy
                    // Añade aquí todas las URLs y puertos de tus frontends
                    .WithOrigins("http://localhost:3000", "http://localhost:4200", "http://localhost:4201")
                    .AllowAnyHeader()
                    .AllowAnyMethod()
                    .AllowCredentials(); // CLAVE para enviar cookies
            });
        });

        var app = builder.Build();

        // Middleware setup
        app.UseHttpsRedirection(); // Asegura el uso de HTTPS para la cookie "Secure"
        app.UseCors();
        app.UseAuthentication();
        app.UseAuthorization();

        // ----------------------------
        // ENDPOINTS
        // ----------------------------
        app.MapPost("/auth/login", async (HttpContext ctx) =>
        {
            var req = await ctx.Request.ReadFromJsonAsync<LoginRequest>();
            if (req == null) return Results.BadRequest();

            // Lógica de Autenticación
            bool validUser = req.Phone == "+56123456789" && req.Otp == "123456";
            bool validAdmin = req.Email == "admin@test.com" && req.Password == "admin123";

            if (!validUser && !validAdmin)
                return Results.Unauthorized();

            // Creación de Claims
            var claims = new List<Claim>
            {
                new("role", validAdmin ? "admin" : "user"),
                new("name", validAdmin ? req.Email! : req.Phone!)
            };

            var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);

            // Firmar y crear la cookie de sesión
            await ctx.SignInAsync(
                CookieAuthenticationDefaults.AuthenticationScheme,
                new ClaimsPrincipal(identity)
            );

            return Results.Ok(new { message = "Logged in", role = claims[0].Value });
        });

        app.MapGet("/auth/me", [Authorize] (HttpContext ctx) =>
        {
            return Results.Ok(new
            {
                name = ctx.User.FindFirst("name")?.Value,
                role = ctx.User.FindFirst("role")?.Value,
                isAuthenticated = true
            });
        });

        app.MapPost("/auth/logout", async (HttpContext ctx) =>
        {
            await ctx.SignOutAsync();
            return Results.Ok(new { message = "Logged out" });
        });

        app.Run();
    }
}

// Login model
public record LoginRequest(string? Phone, string? Otp, string? Email, string? Password);
