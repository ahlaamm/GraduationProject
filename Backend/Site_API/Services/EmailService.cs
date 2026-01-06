using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;
using Site_API.Models.DTOs.CompanyContact;
using Site_API.Models.DTOs.Internship;
using Site_API.Models.Settings;
using Microsoft.Extensions.Logging;

namespace Site_API.Services
{
    public interface IEmailService
    {
        Task SendCompanyContactEmailAsync(CompanyContactResponse contact);
        Task SendInternshipApplicationEmailAsync(InternshipApplicationResponse application);
    }

    public class EmailService : IEmailService
    {
        private readonly EmailSettings _emailSettings;
        private readonly IWebHostEnvironment _environment;
        private readonly ILogger<EmailService> _logger;

        public EmailService(IOptions<EmailSettings> emailSettings, IWebHostEnvironment environment, ILogger<EmailService> logger)
        {
            _emailSettings = emailSettings.Value;
            _environment = environment;
            _logger = logger;
        }

        public async Task SendCompanyContactEmailAsync(CompanyContactResponse contact)
        {
            try
            {
                _logger.LogInformation("Starting email send process for company contact");
                _logger.LogInformation("Email settings: From={FromEmail}, To={ToEmail}, Server={SmtpServer}, Port={Port}", 
                    _emailSettings.FromEmail, _emailSettings.ToEmail, _emailSettings.SmtpServer, _emailSettings.Port);
                
                var subject = $"New Company Contact Form Submission - {contact.Company}";
                var body = FormatCompanyContactEmail(contact);
                
                // Create mail message
                var mail = new MailMessage
                {
                    From = new MailAddress(_emailSettings.FromEmail),
                    Subject = subject,
                    Body = body,
                    IsBodyHtml = true
                };
                mail.To.Add(_emailSettings.ToEmail);

                // Add CC to sender for testing
                mail.CC.Add(_emailSettings.FromEmail);

                _logger.LogInformation("Mail message created: Subject={Subject}, Body length={BodyLength}", 
                    subject, body.Length);

                // Configure SMTP client with more detailed settings
                using var smtp = new SmtpClient
                {
                    Host = _emailSettings.SmtpServer,
                    Port = _emailSettings.Port,
                    EnableSsl = true,
                    DeliveryMethod = SmtpDeliveryMethod.Network,
                    UseDefaultCredentials = false,
                    Credentials = new NetworkCredential(_emailSettings.Username, _emailSettings.Password),
                    Timeout = 30000 // 30 seconds timeout
                };

                _logger.LogInformation("SMTP Client configured: Server={SmtpServer}, Port={Port}, Username={Username}", 
                    _emailSettings.SmtpServer, _emailSettings.Port, _emailSettings.Username);
                
                try
                {
                    _logger.LogInformation("Attempting to send email...");
                    await smtp.SendMailAsync(mail);
                    _logger.LogInformation("Email sent successfully");
                }
                catch (SmtpException ex)
                {
                    _logger.LogError(ex, "SMTP Error: StatusCode={StatusCode}, Message={Message}", ex.StatusCode, ex.Message);
                    throw new Exception($"SMTP Error: {ex.Message}", ex);
                }
                catch (Exception ex)
                {
                    _logger.LogError(ex, "Error sending email: {Message}", ex.Message);
                    throw;
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error in SendCompanyContactEmailAsync: {Message}", ex.Message);
                throw;
            }
        }

        public async Task SendInternshipApplicationEmailAsync(InternshipApplicationResponse application)
        {
            try
            {
                _logger.LogInformation("Attempting to send internship application email to {ToEmail}", _emailSettings.ToEmail);
                
                var subject = $"New Internship Application - {application.FullName}";
                var body = FormatInternshipApplicationEmail(application);
                
                // Create mail message
                var mail = new MailMessage
                {
                    From = new MailAddress(_emailSettings.FromEmail),
                    Subject = subject,
                    Body = body,
                    IsBodyHtml = true
                };
                mail.To.Add(_emailSettings.ToEmail);

                // Attach resume if exists
                if (!string.IsNullOrEmpty(application.CvFilePath))
                {
                    var resumePath = Path.Combine(_environment.WebRootPath, application.CvFilePath.TrimStart('/'));
                    if (File.Exists(resumePath))
                    {
                        mail.Attachments.Add(new Attachment(resumePath));
                    }
                }

                // Send email
                using var smtp = new SmtpClient(_emailSettings.SmtpServer, _emailSettings.Port);
                smtp.Credentials = new NetworkCredential(_emailSettings.Username, _emailSettings.Password);
                smtp.EnableSsl = true;
                
                _logger.LogInformation("SMTP Client configured: Server={SmtpServer}, Port={Port}, Username={Username}", 
                    _emailSettings.SmtpServer, _emailSettings.Port, _emailSettings.Username);
                
                await smtp.SendMailAsync(mail);
                _logger.LogInformation("Internship application email sent successfully");
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error sending internship application email: {Message}", ex.Message);
                throw;
            }
        }

        private string FormatCompanyContactEmail(CompanyContactResponse contact)
        {
            return $@"
                <h2>New Company Contact Form Submission</h2>
                <hr/>
                <table style='width: 100%; border-collapse: collapse;'>
                    <tr>
                        <th style='text-align: left; padding: 8px; background-color: #f2f2f2;'>Field</th>
                        <th style='text-align: left; padding: 8px; background-color: #f2f2f2;'>Value</th>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Name:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Name}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Email:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Email}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Phone:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Phone}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Company:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Company}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Job Title:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Jobtitle}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Industry:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Industry ?? "Not specified"}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Message:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.Massege}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Submission Date:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{contact.SubmissionDate:g}</td>
                    </tr>
                </table>";
        }

        private string FormatInternshipApplicationEmail(InternshipApplicationResponse application)
        {
            return $@"
                <h2>New Internship Application</h2>
                <hr/>
                <table style='width: 100%; border-collapse: collapse;'>
                    <tr>
                        <th style='text-align: left; padding: 8px; background-color: #f2f2f2;'>Field</th>
                        <th style='text-align: left; padding: 8px; background-color: #f2f2f2;'>Value</th>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Full Name:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.FullName}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Email:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.Email}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Phone:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.Phone}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>LinkedIn Profile:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'><a href='{application.LinkedIn}'>{application.LinkedIn}</a></td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Job Title:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.JobTitle}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Department:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.Department}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Employment Type:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.EmploymentType}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Message:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.Message}</td>
                    </tr>
                    <tr>
                        <td style='padding: 8px; border: 1px solid #ddd;'><strong>Application Date:</strong></td>
                        <td style='padding: 8px; border: 1px solid #ddd;'>{application.ApplicationDate:g}</td>
                    </tr>
                </table>
                <p><strong>Note:</strong> CV is attached to this email.</p>";
        }
    }
} 