namespace PortfolioBlog.Api.Models;

public class Tag
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string Slug { get; set; } = null!;

    public List<Post> Posts { get; set; } = new();
    public List<Project> Projects { get; set; } = new();
}
