namespace PortfolioBlog.Api.Models;

public class Certification
{
    public Guid Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Issuer { get; set; }
    public DateOnly? IssuedDate { get; set; }
    public DateOnly? ExpiryDate { get; set; }
    public string? CredentialUrl { get; set; }
    public int DisplayOrder { get; set; }
}
