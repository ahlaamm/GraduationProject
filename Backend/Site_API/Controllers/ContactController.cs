using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Site_API.Data;
using Site_API.Models.DTOs.CompanyContact;
using Site_API.Models.Entities;
using Site_API.Services;

namespace Site_API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly WebDbContext _context;
        private readonly IEmailService _emailService;

        public ContactController(WebDbContext context, IEmailService emailService)
        {
            _context = context;
            _emailService = emailService;
        }

        // GET: api/contact
        [HttpGet]
        public async Task<ActionResult<IEnumerable<CompanyContactResponse>>> GetContacts()
        {
            var contacts = await _context.CompanyContacts
                .Select(c => new CompanyContactResponse
                {
                    Id = c.Id,
                    Name = c.Name,
                    Email = c.Email,
                    Phone = c.Phone,
                    Massege = c.Massege,
                    Company = c.Company,
                    Jobtitle = c.Jobtitle,
                    Industry = c.Industry,
                    SubmissionDate = c.SubmissionDate
                })
                .ToListAsync();

            return Ok(contacts);
        }

        // GET: api/contact/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<CompanyContactResponse>> GetContact(Guid id)
        {
            var contact = await _context.CompanyContacts.FindAsync(id);

            if (contact == null)
            {
                return NotFound();
            }

            var response = new CompanyContactResponse
            {
                Id = contact.Id,
                Name = contact.Name,
                Email = contact.Email,
                Phone = contact.Phone,
                Massege = contact.Massege,
                Company = contact.Company,
                Jobtitle = contact.Jobtitle,
                Industry = contact.Industry,
                SubmissionDate = contact.SubmissionDate
            };

            return Ok(response);
        }

        // POST: api/contact
        [HttpPost]
        public async Task<IActionResult> SubmitContact([FromForm] CompanyContactRequest request)
        {
            try
            {
                var contact = new CompanyContact
                {
                    Id = Guid.NewGuid(),
                    Name = request.Name,
                    Email = request.Email,
                    Phone = request.Phone,
                    Massege = request.Massege,
                    Company = request.Company,
                    Jobtitle = request.Jobtitle,
                    Industry = request.Industry,
                    SubmissionDate = DateTime.UtcNow
                };

                await _context.CompanyContacts.AddAsync(contact);
                await _context.SaveChangesAsync();

                var response = new CompanyContactResponse
                {
                    Id = contact.Id,
                    Name = contact.Name,
                    Email = contact.Email,
                    Phone = contact.Phone,
                    Massege = contact.Massege,
                    Company = contact.Company,
                    Jobtitle = contact.Jobtitle,
                    Industry = contact.Industry,
                    SubmissionDate = contact.SubmissionDate
                };

                // Send email notification
                await _emailService.SendCompanyContactEmailAsync(response);

                return CreatedAtAction(nameof(GetContact), new { id = contact.Id }, response);
            }
            catch (Exception ex)
            {
                // Log the error (in a production environment)
                return StatusCode(500, new { message = "An error occurred while saving the contact information." });
            }
        }

        // PUT: api/contact/{id}
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateContact(Guid id, [FromForm] CompanyContactRequest request)
        {
            var contact = await _context.CompanyContacts.FindAsync(id);

            if (contact == null)
            {
                return NotFound();
            }

            contact.Name = request.Name;
            contact.Email = request.Email;
            contact.Phone = request.Phone;
            contact.Massege = request.Massege;
            contact.Company = request.Company;
            contact.Jobtitle = request.Jobtitle;
            contact.Industry = request.Industry;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ContactExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // DELETE: api/contact/{id}
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteContact(Guid id)
        {
            var contact = await _context.CompanyContacts.FindAsync(id);
            if (contact == null)
            {
                return NotFound();
            }

            _context.CompanyContacts.Remove(contact);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ContactExists(Guid id)
        {
            return _context.CompanyContacts.Any(e => e.Id == id);
        }
    }
}