using Microsoft.EntityFrameworkCore;

namespace PortfolioBlog.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    // DbSets for Post, Tag will be added here in the next feature plan
}
