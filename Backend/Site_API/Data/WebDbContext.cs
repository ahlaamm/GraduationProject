using Microsoft.EntityFrameworkCore;
using Site_API.Models.Entities;

namespace Site_API.Data
{
    public class WebDbContext : DbContext
    {
        public WebDbContext(DbContextOptions<WebDbContext> options): base(options) { }

        public DbSet<CompanyContact> CompanyContacts { get; set; }
        public DbSet<InternshipApplication> InternshipApplications { get; set; }
    }
}