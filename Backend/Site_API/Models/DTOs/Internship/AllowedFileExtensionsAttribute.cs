using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http;

namespace Site_API.Models.DTOs.Internship
{
    public class AllowedFileExtensionsAttribute : ValidationAttribute
    {
        private readonly string[] _extensions;

        public AllowedFileExtensionsAttribute(params string[] extensions)
        {
            _extensions = extensions;
        }

        protected override ValidationResult IsValid(object value, ValidationContext validationContext)
        {
            var file = value as IFormFile;
            if (file == null)
                return ValidationResult.Success;

            var extension = Path.GetExtension(file.FileName).ToLowerInvariant();
            if (_extensions.Contains(extension))
                return ValidationResult.Success;

            return new ValidationResult(GetErrorMessage());
        }

        private string GetErrorMessage()
        {
            return $"Only the following file types are allowed: {string.Join(", ", _extensions)}";
        }
    }
} 