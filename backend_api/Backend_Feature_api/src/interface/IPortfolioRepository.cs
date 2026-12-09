using Backend_Feature_api.src.DTO;
using Backend_Feature_api.src.Model;
using Microsoft.AspNetCore.Mvc;
using warehouse.Models;

namespace Backend_Feature_api.src.@internal
{
	public interface IPortfolioRepository
	{
		Task<List<Product>> GetUserPortfolio(AppUser user);
		Task<Portfolio> CreateAsync(Portfolio portFolio);
		// stock by warehouse

		//Task<long> GetMainWareHouse(string userID);
		Task<long> GetTotalSum(string userID);
		Task<long> GetLowStock(string userID);
		Task<long> GetAverageStock(string userID);
		Task<long> GetHighStock(string userID);
		Task<List<Product>> GetLowStockProducts(string userID);
		Task<List<WareHouseStockDTO>> GetStockByWarehouse(string userID);
		Task<List<CategoryStockDTO>> GetStockByCategory(string userID);


	}
}
