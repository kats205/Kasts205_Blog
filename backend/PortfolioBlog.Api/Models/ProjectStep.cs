namespace PortfolioBlog.Api.Models;

public class ProjectStep
{
    public Guid Id { get; set; }
    public Guid ProjectId { get; set; }
    public int StepNumber { get; set; }
    public string Title { get; set; } = null!;
    public string Content { get; set; } = null!;

    public Project? Project { get; set; }
}
