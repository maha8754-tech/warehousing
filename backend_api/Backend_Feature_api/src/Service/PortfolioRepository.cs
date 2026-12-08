using Backend_Feature_api.src.dbcontext;
using Backend_Feature_api.src.DTO;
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

		public async Task<long> GetTotalSum(string userID)
		{
			var products = await _context.Portfolios
				.Where(p => p.AppUserID == userID)
				.Select(p => new
				{
					p.Product.Quantity,
					p.Product.Price
				})
				.ToListAsync();

			return products.Sum(p =>
				p.Quantity * Util.Util.Get_Real_Price(p.Price));
		}

		public async Task<long> GetLowStock(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID &&
							p.Product.Status == "Low Stock")
				.LongCountAsync();
		}

		public async Task<long> GetAverageStock(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID &&
							p.Product.Status == "Average Stock")
				.LongCountAsync();
		}

		public async Task<long> GetHighStock(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID &&
							p.Product.Status == "High Stock")
				.LongCountAsync();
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

		public async Task<List<Product>> GetLowStockProducts(string userID)
		{
			return await _context.Portfolios
				.Where(p => p.AppUserID == userID &&
							p.Product.Status == "Low Stock")
				.Select(p => new Product
				{
					ProductId = p.Product.ProductId,
					ProductName = p.Product.ProductName,
					Code = p.Product.Code,
					Category = p.Product.Category,
					Status = p.Product.Status,
					Quantity = p.Product.Quantity,
					Previous_Quantity = p.Product.Previous_Quantity,
					Price = p.Product.Price
				})
				.ToListAsync();
		}

		public async Task<List<WareHouseStockDTO>> GetStockByWarehouse(string userID)
		{
			var warehouseCounts = await _context.movements
				.Where(m => m.AppUserID == userID &&
							m.ProductId != null)
				.GroupBy(m => m.warehouse)
				.Select(g => new
				{
					WarehouseName = g.Key,
					ProductCount = g.Select(m => m.ProductId)
									.Distinct()
									.Count()
				})
				.ToListAsync();

			var totalProducts = warehouseCounts.Sum(w => w.ProductCount);

			return warehouseCounts.Select(w => new WareHouseStockDTO
			{
				WareHouseName = w.WarehouseName,
				ProductCount = w.ProductCount,
				percentage = totalProducts == 0
					? 0
					: Math.Round(
						(double)w.ProductCount / totalProducts * 100, 2)
			}).ToList();
		}

		public async Task<List<CategoryStockDTO>> GetStockByCategory(string userID)
		{
			var categoryCounts = await _context.Portfolios
				.Where(p => p.AppUserID == userID)
				.Select(p => p.Product)
				.Where(p => p != null)
				.GroupBy(p => p.Category)
				.Select(g => new
				{
					CategoryName = g.Key,
					ProductCount = g.Count()
				})
				.ToListAsync();

			var totalProducts = categoryCounts.Sum(c => c.ProductCount);

			return categoryCounts.Select(c => new CategoryStockDTO
			{
				CategoryName = c.CategoryName,
				ProductCount = c.ProductCount,
				percentage = totalProducts == 0
					? 0
					: Math.Round(
						(double)c.ProductCount / totalProducts * 100, 2)
			}).ToList();
		}
	}
}
