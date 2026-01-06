namespace Site_API.Models.Entities
{
    public class CompanyContact
    {
        public Guid Id { get; set; }
        public required string Name { get; set; }
        public required string Email { get; set; }
        public required string Phone { get; set; }
        public required string Massege { get; set; }
        public required string Company { get; set; } 
        public required string Jobtitle { get; set; }
        public string? Industry { get; set; }
        public DateTime SubmissionDate { get; set; }
    }
}