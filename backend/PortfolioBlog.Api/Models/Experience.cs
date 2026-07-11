namespace PortfolioBlog.Api.Models;

public class Experience
{
    public Guid Id { get; set; }
    public string Title { get; set; } = null!;
    public string? Company { get; set; }
    public DateOnly StartDate { get; set; }
    public DateOnly? EndDate { get; set; }   // null = đang diễn ra (Present)
    public string? Description { get; set; }
    public int DisplayOrder { get; set; }
}
