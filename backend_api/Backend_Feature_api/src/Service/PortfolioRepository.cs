using Backend_Feature_api.src.dbcontext;
using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.@internal;
using Backend_Feature_api.src.Model;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata.Ecma335;
using warehouse.Models;

namespace Backend_Feature_api.src.Service
{
	public class PortfolioRepository : IPortfolioRepository
	{
		private readonly ApplicationDbContext _context;
		public PortfolioRepository(ApplicationDbContext context)
		{
			_context = context;
		}

		public async Task<Portfolio> CreateAsync(Portfolio portFolio)
		{
			await _context.Portfolios.AddAsync(portFolio);

			await _context.SaveChangesAsync();

			return portFolio;
		}

		public async Task<long> GetAverageStock(string userID)
		{
			return await _context.Portfolios
					.Where(p => p.AppUserID == userID)
					.CountAsync(p => p.Product.Status == "Average Stock");
		}

		public async Task<long> GetHighStock(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID)
				.CountAsync(p => p.Product.Status == "High Stock");
		}

		public async Task<long> GetLowStock(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID)
				.CountAsync(p => p.Product.Status == "Low Stock");
		}

		/*public async Task<long> GetMainWareHouse(string userID)
		{
			return await _context.Portfolios.Where(p => p.AppUserID == userID)
				.CountAsync(p => p.Product.)
		}*/

		public async Task<long> GetTotalSum(string UserID)
		{
			var products = await _context.Portfolios
				.Where(p => p.AppUserID == UserID)
				.Select(p => new
				{
					p.Product.Quantity,
					p.Product.Price
				})
				.ToListAsync();

			return products.Sum(p =>
				p.Quantity * Util.Util.Get_Real_Price(p.Price));
		}

		public async Task<List<Product>> GetUserPortfolio(AppUser user)
		{
			return await _context.Portfolios.Where(i => i.AppUserID == user.Id)
				.Select(product => new Product
				{
					ProductId = product.ProductId,
					Category = product.Product.Category,
					Code = product.Product.Code,
					Status = product.Product.Status,
					Quantity = product.Product.Quantity,
					ProductName = product.Product.ProductName,
					Previous_Quantity = product.Product.Previous_Quantity,
					Price = product.Product.Price
				}).ToListAsync();
		}
	}
}
