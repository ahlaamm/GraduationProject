using System.ComponentModel.DataAnnotations;

namespace Site_API.Models.Entities
{
    public class InternshipApplication
    {
        public Guid Id { get; set; }
        
        [Required]
        public required string FullName { get; set; }
        
        [Required]
        [EmailAddress]
        public required string Email { get; set; }
        
        [Required]
        public required string Phone { get; set; }
        
        [Required]
        [Url]
        public required string LinkedIn { get; set; }
        
        [Required]
        public required string JobTitle { get; set; }
        
        [Required]
        public required string Department { get; set; }
        
        [Required]
        public EmploymentType EmploymentType { get; set; }
        
        [Required]
        public required string CvFilePath { get; set; }
        
        [Required]
        public required string Message { get; set; }
        
        public DateTime ApplicationDate { get; set; } = DateTime.UtcNow;
    }
} 