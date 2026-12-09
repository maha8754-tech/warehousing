using Backend_Feature_api.src.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Identity;
using warehouse.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;

namespace Backend_Feature_api.src.dbcontext
{
    public class ApplicationDbContext : IdentityDbContext<AppUser>
    {
        public ApplicationDbContext(DbContextOptions options) : base(options)
        {

        }
      

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Product>().
                HasIndex(p => p.Code)
                .IsUnique();

            modelBuilder.Entity<Product>(entity =>
            {
                entity.HasKey(p => p.ProductId);

                entity.Property(p => p.ProductId)
                    .UseIdentityColumn(1, 1);
            });

            List<IdentityRole> roles = new()
            {
                new IdentityRole {Name = "admin",NormalizedName = "ADMIN"},
                new IdentityRole {Name = "user",NormalizedName = "USER"}
            };

            modelBuilder.Entity<IdentityRole>().HasData(roles);

            modelBuilder.Entity<Portfolio>(x => x.HasKey(p => new { p.AppUserID, p.ProductId }));

            modelBuilder.Entity<Portfolio>()
                   .HasOne(p => p.AppUser)
                   .WithMany(p => p.Portfolios)
                   .HasForeignKey(p => p.AppUserID);

            modelBuilder.Entity<Portfolio>()
                   .HasOne(p => p.Product)
                   .WithMany(p => p.Portfolios)
                   .HasForeignKey(p => p.ProductId);

			modelBuilder.Entity<Movement>()
	               .HasOne(m => m.Product)
	               .WithMany()
	               .HasForeignKey(m => m.ProductId)
	               .OnDelete(DeleteBehavior.SetNull);

			modelBuilder.Entity<Movement>()
				.HasOne(m => m.AppUser)
				.WithMany()
				.HasForeignKey(m => m.AppUserID)
				.OnDelete(DeleteBehavior.Restrict);
		}
        public DbSet<Product> product { get; set; }
        public DbSet<Movement> movements { get; set; }
        public DbSet<Portfolio> Portfolios { get; set; }
    }
}
