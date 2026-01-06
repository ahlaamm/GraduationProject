using System.ComponentModel.DataAnnotations;

namespace Site_API.Models.DTOs.CompanyContact
{
    public class CompanyContactRequest
    {
        [Required]
        public required string Name { get; set; }
        
        [Required]
        [EmailAddress]
        public required string Email { get; set; }
        
        [Required]
        public required string Phone { get; set; }
        
        [Required]
        public required string Massege { get; set; }
        
        [Required]
        public required string Company { get; set; }
        
        [Required]
        public required string Jobtitle { get; set; }
        
        public string? Industry { get; set; }
    }
} 