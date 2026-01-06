using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Site_API.Data;
using Site_API.Models.DTOs.Internship;
using Site_API.Models.Entities;
using Site_API.Services;

namespace Site_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class InternshipController : ControllerBase
    {
        private readonly WebDbContext _context;
        private readonly IWebHostEnvironment _environment;
        private readonly IEmailService _emailService;

        public InternshipController(WebDbContext context, IWebHostEnvironment environment, IEmailService emailService)
        {
            _context = context;
            _environment = environment;
            _emailService = emailService;
        }

        // GET: api/internship
        [HttpGet]
        public async Task<ActionResult<IEnumerable<InternshipApplicationResponse>>> GetApplications()
        {
            var applications = await _context.InternshipApplications
                .Select(a => new InternshipApplicationResponse
                {
                    Id = a.Id,
                    FullName = a.FullName,
                    Email = a.Email,
                    Phone = a.Phone,
                    LinkedIn = a.LinkedIn,
                    JobTitle = a.JobTitle,
                    Department = a.Department,
                    EmploymentType = a.EmploymentType,
                    CvFilePath = a.CvFilePath,
                    Message = a.Message,
                    ApplicationDate = a.ApplicationDate
                })
                .ToListAsync();

            return Ok(applications);
        }

        // GET: api/internship/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<InternshipApplicationResponse>> GetApplication(Guid id)
        {
            var application = await _context.InternshipApplications.FindAsync(id);

            if (application == null)
            {
                return NotFound();
            }

            var response = new InternshipApplicationResponse
            {
                Id = application.Id,
                FullName = application.FullName,
                Email = application.Email,
                Phone = application.Phone,
                LinkedIn = application.LinkedIn,
                JobTitle = application.JobTitle,
                Department = application.Department,
                EmploymentType = application.EmploymentType,
                CvFilePath = application.CvFilePath,
                Message = application.Message,
                ApplicationDate = application.ApplicationDate
            };

            return Ok(response);
        }

        // GET: api/internship/employment-types
        [HttpGet("employment-types")]
        public ActionResult<IEnumerable<EmploymentTypeOption>> GetEmploymentTypes()
        {
            var options = Enum.GetValues(typeof(EmploymentType))
                .Cast<EmploymentType>()
                .Select(e => new EmploymentTypeOption
                {
                    Value = (int)e,
                    Text = e.ToString()
                })
                .ToList();

            return Ok(options);
        }

        // POST: api/internship
        [HttpPost]
        public async Task<IActionResult> SubmitApplication([FromForm] InternshipApplicationRequest request)
        {
            try
            {
                // Handle file upload
                string cvFilePath = await SaveCvFile(request.Cv);

                // Create new internship application
                var application = new InternshipApplication
                {
                    Id = Guid.NewGuid(),
                    FullName = request.FullName,
                    Email = request.Email,
                    Phone = request.Phone,
                    LinkedIn = request.LinkedIn,
                    JobTitle = request.JobTitle,
                    Department = request.Department,
                    EmploymentType = request.EmploymentType,
                    CvFilePath = cvFilePath,
                    Message = request.Message,
                    ApplicationDate = DateTime.UtcNow
                };

                // Save to database
                await _context.InternshipApplications.AddAsync(application);
                await _context.SaveChangesAsync();

                var response = new InternshipApplicationResponse
                {
                    Id = application.Id,
                    FullName = application.FullName,
                    Email = application.Email,
                    Phone = application.Phone,
                    LinkedIn = application.LinkedIn,
                    JobTitle = application.JobTitle,
                    Department = application.Department,
                    EmploymentType = application.EmploymentType,
                    CvFilePath = application.CvFilePath,
                    Message = application.Message,
                    ApplicationDate = application.ApplicationDate
                };

                // Send email notification
                await _emailService.SendInternshipApplicationEmailAsync(response);

                return CreatedAtAction(nameof(GetApplication), new { id = application.Id }, response);
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = "An error occurred while submitting the application." });
            }
        }

        // PUT: api/internship/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateApplication(Guid id, [FromForm] InternshipApplicationRequest request)
        {
            var application = await _context.InternshipApplications.FindAsync(id);

            if (application == null)
            {
                return NotFound();
            }

            // If a new CV is provided, update it
            if (request.Cv != null)
            {
                // Delete old CV file if it exists
                if (!string.IsNullOrEmpty(application.CvFilePath))
                {
                    var oldFilePath = Path.Combine(_environment.WebRootPath, application.CvFilePath.TrimStart('/'));
                    if (System.IO.File.Exists(oldFilePath))
                    {
                        System.IO.File.Delete(oldFilePath);
                    }
                }

                application.CvFilePath = await SaveCvFile(request.Cv);
            }

            application.FullName = request.FullName;
            application.Email = request.Email;
            application.Phone = request.Phone;
            application.LinkedIn = request.LinkedIn;
            application.JobTitle = request.JobTitle;
            application.Department = request.Department;
            application.EmploymentType = request.EmploymentType;
            application.Message = request.Message;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ApplicationExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // DELETE: api/internship/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteApplication(Guid id)
        {
            var application = await _context.InternshipApplications.FindAsync(id);
            if (application == null)
            {
                return NotFound();
            }

            // Delete CV file if it exists
            if (!string.IsNullOrEmpty(application.CvFilePath))
            {
                var filePath = Path.Combine(_environment.WebRootPath, application.CvFilePath.TrimStart('/'));
                if (System.IO.File.Exists(filePath))
                {
                    System.IO.File.Delete(filePath);
                }
            }

            _context.InternshipApplications.Remove(application);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private async Task<string> SaveCvFile(IFormFile file)
        {
            if (file == null || file.Length == 0)
                throw new ArgumentException("No file was uploaded");

            // Create uploads directory if it doesn't exist
            var uploadsFolder = Path.Combine(_environment.WebRootPath, "uploads", "cvs");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            // Generate unique filename
            var uniqueFileName = $"{Guid.NewGuid()}_{Path.GetFileName(file.FileName)}";
            var filePath = Path.Combine(uploadsFolder, uniqueFileName);

            // Save file
            using (var fileStream = new FileStream(filePath, FileMode.Create))
            {
                await file.CopyToAsync(fileStream);
            }

            return $"/uploads/cvs/{uniqueFileName}";
        }

        private bool ApplicationExists(Guid id)
        {
            return _context.InternshipApplications.Any(e => e.Id == id);
        }
    }
} 