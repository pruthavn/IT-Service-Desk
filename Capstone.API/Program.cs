using Capstone.DAL.Repository;
using Microsoft.EntityFrameworkCore;

namespace Capstone.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            
            builder.Services.AddControllers();

            
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            
            var dbPath = Path.Combine(
                Directory.GetParent(builder.Environment.ContentRootPath)!.FullName,
                "Capstone.DAL",
                "Database",
                "ServiceDeskDB.db"
            );

            builder.Services.AddDbContext<HelpDeskDbContext>(options =>
                options.UseSqlite($"Data Source={dbPath}")
            );

            
            builder.Services.AddScoped<IRepository, Repository>();

            
            builder.Services.AddCors(options =>
            {
                options.AddPolicy("ReactPolicy", policy =>
                {
                    policy
                        .AllowAnyOrigin()
                        .AllowAnyMethod()
                        .AllowAnyHeader();
                });
            });

            var app = builder.Build();

            
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            
            app.UseHttpsRedirection();

            
            app.UseCors("ReactPolicy");

            
            app.UseAuthorization();

            
            app.MapControllers();

            app.Run();
        }
    }
}