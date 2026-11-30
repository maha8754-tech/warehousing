using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.@internal;
using Backend_Feature_api.src.Model;
using Backend_Feature_api.Util;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Formatters.Xml;
using warehouse.Models;

namespace Backend_Feature_api.src.Controllers
{
	[Route("api/Portfolio")]
	[ApiController]
	public class Portfolio_Controller : ControllerBase
	{
		private readonly UserManager<AppUser> _userManager;
		private readonly IProductRepository _productRepository;
		private readonly IPortfolioRepository _portfolioRepo;
		public Portfolio_Controller(UserManager<AppUser> userManager,
			IProductRepository productRepository,
			IPortfolioRepository portfolioRepo)
		{
			_userManager = userManager;
			_productRepository = productRepository;
			_portfolioRepo = portfolioRepo;
		}

		[HttpGet]
		//[Authorize]
		public async Task<IActionResult> GetUserPortfolio()
		{
			var username = User.GetUserName();
			var appuser = await _userManager.FindByNameAsync(username);
			var userPortfolio = await _portfolioRepo.GetUserPortfolio(appuser);

			return Ok(userPortfolio);
		}

		[HttpPost]
		[Authorize]
		public async Task<IActionResult> AddPortfolio(string productName)
		{
			var username = User.GetUserName();
			var appUser = await _userManager.FindByNameAsync(username);
			var product = await _productRepository.GetByName(productName);

			if (product == null) return BadRequest("Product not found");

			var userPortfolio = await _portfolioRepo.GetUserPortfolio(appUser);

			if (userPortfolio.Any(e => e.ProductName.ToLower() == productName.ToLower())) return BadRequest("cannot add an existing product");

			var portfolioModel = new Portfolio
			{
				AppUserID = appUser.Id,
				ProductId = product.ProductId
			};

			await _portfolioRepo.CreateAsync(portfolioModel);

			if (portfolioModel == null) return StatusCode(500, "Cant Create");
			else return Created();
		}
		

		[HttpGet("total_quantity/{userId}")]
		//[Authorize]

		public async Task<IActionResult> GetTotalSum([FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var totalQuantity = await _portfolioRepo.GetTotalSum(userId); // convert it to the service

			return Ok(new
			{
				TotalQuantity = totalQuantity
			});
		}

		[HttpGet("total_lowstock/{userId}")]
		public async Task<IActionResult> GetLowStockCount([FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var lowStocks = await _portfolioRepo.GetLowStock(userId);

			return Ok(new
			{
				LowStocks = lowStocks
			});
		}

		[HttpGet("total_highstock/{userId}")]
		public async Task<IActionResult> GetHighStockCount([FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var highStocks = await _portfolioRepo.GetHighStock(userId);

			return Ok(new
			{
				HighStocks = highStocks
			});
		}

		[HttpGet("total_averagestock/{userId}")]
		public async Task<IActionResult> GetAverageStockCount([FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var averageStocks = await _portfolioRepo.GetAverageStock(userId);

			return Ok(new
			{
				AverageStocks = averageStocks
			});;

		}
	}
}
