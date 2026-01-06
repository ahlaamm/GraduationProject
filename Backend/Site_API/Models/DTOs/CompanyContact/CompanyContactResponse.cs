namespace Site_API.Models.DTOs.CompanyContact
{
    public class CompanyContactResponse
    {
        public Guid Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string Massege { get; set; } = string.Empty;
        public string Company { get; set; } = string.Empty;
        public string Jobtitle { get; set; } = string.Empty;
        public string? Industry { get; set; }
        public DateTime SubmissionDate { get; set; }
    }
} 