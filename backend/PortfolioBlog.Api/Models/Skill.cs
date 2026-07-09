namespace PortfolioBlog.Api.Models;

public class Skill
{
    public Guid Id { get; set; }
    public string Category { get; set; } = null!;
    public string Name { get; set; } = null!;
    public int DisplayOrder { get; set; }
}
