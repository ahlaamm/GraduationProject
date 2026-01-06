using Site_API.Models.Entities;

namespace Site_API.Models.DTOs.Internship
{
    public class InternshipApplicationResponse
    {
        public Guid Id { get; set; }
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Phone { get; set; } = string.Empty;
        public string LinkedIn { get; set; } = string.Empty;
        public string JobTitle { get; set; } = string.Empty;
        public string Department { get; set; } = string.Empty;
        public EmploymentType EmploymentType { get; set; }
        public string CvFilePath { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public DateTime ApplicationDate { get; set; }
    }
} 