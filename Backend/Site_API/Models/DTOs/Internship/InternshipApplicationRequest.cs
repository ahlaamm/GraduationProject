using System.ComponentModel.DataAnnotations;
using Site_API.Models.Entities;

namespace Site_API.Models.DTOs.Internship
{
    public class InternshipApplicationRequest
    {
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
        [AllowedFileExtensions(".pdf", ".doc", ".docx")]
        public required IFormFile Cv { get; set; }
        
        [Required]
        public required string Message { get; set; }
    }
} 