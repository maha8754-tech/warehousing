
using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.@internal;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace Backend_Feature_api.src.Controllers
{
	[Route("api/Stock")]
	[ApiController]
	[Authorize]
	public class Stock_Controller : ControllerBase
	{
		private readonly IPortfolioRepository _portfolioRepo;

		public Stock_Controller(IPortfolioRepository portfolioRepo)
		{
			_portfolioRepo = portfolioRepo;
		}

		// GET: api/Stock/report
		// Get stock report for the current authenticated user
		[HttpGet("report")]
		public async Task<IActionResult> GetStockReport()
		{
			// Extract current user's ID from JWT
			var userID = User.FindFirstValue(
				ClaimTypes.NameIdentifier
			);

			if (string.IsNullOrEmpty(userID))
				return Unauthorized();

			// Get report information
			var total = await _portfolioRepo.GetTotalSum(userID);

			var low = await _portfolioRepo.GetLowStock(userID);

			var average = await _portfolioRepo.GetAverageStock(userID);

			var high = await _portfolioRepo.GetHighStock(userID);

			return Ok(new
			{
				TotalInventoryValue = total,
				LowStock = low,
				AverageStock = average,
				HighStock = high
			});
		}
	}
}
