using Backend_Feature_api.src.Model;
using warehouse.Models;

namespace Backend_Feature_api.src.@internal
{
	public interface IPortfolioRepository
	{
		Task<List<Product>> GetUserPortfolio(AppUser user);
		Task<Portfolio> CreateAsync(Portfolio portFolio);
		Task<int> GetTotalSum(string userID);
		Task<int> GetLowStock(string userID);
		Task<int> GetAverageStock(string userID);
		Task<int> GetHighStock(string userID);
		
	}
}
