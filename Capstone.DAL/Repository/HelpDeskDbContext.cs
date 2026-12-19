using Capstone.DAL.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace Capstone.DAL.Repository
{
    public class HelpDeskDbContext : DbContext
    {
        public HelpDeskDbContext(DbContextOptions<HelpDeskDbContext> options) 
            : base(options)
        {

        }

        public DbSet<Role> Roles { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<ServiceRequest> ServiceRequests { get; set; }
        public DbSet<Status> Status { get; set; } 
     }

    public class HelpDeskDbContextFactory
        : IDesignTimeDbContextFactory<HelpDeskDbContext>
    {
        public HelpDeskDbContext CreateDbContext(string[] args)
        {
            var dbPath = Path.Combine(
                Directory.GetCurrentDirectory(),
                "..",
                "Capstone.DAL",
                "Database",
                "ServiceDeskDB.db"
                );

            var options = new DbContextOptionsBuilder<HelpDeskDbContext>()
                .UseSqlite($"Data Source={dbPath}")
                .Options;

            return new HelpDeskDbContext(options);
        }
    }
}