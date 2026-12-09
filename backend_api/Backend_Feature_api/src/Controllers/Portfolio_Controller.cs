using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.@internal;
using Backend_Feature_api.src.Model;
using Backend_Feature_api.Util;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Formatters.Xml;
using System.Security.Claims;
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

		public Portfolio_Controller(
			UserManager<AppUser> userManager,
			IProductRepository productRepository,
			IPortfolioRepository portfolioRepo)
		{
			_userManager = userManager;
			_productRepository = productRepository;
			_portfolioRepo = portfolioRepo;
		}

		// GET: api/Portfolio
		// Get products belonging to the current user
		#region unused_code
		/*[HttpGet]
		[Authorize]
		public async Task<IActionResult> GetUserPortfolio()
		{
			var username = User.GetUserName();

			var appuser = await _userManager.FindByNameAsync(username);

			if (appuser == null)
				return Unauthorized();

			var userPortfolio =
				await _portfolioRepo.GetUserPortfolio(appuser);

			return Ok(userPortfolio);
		}

		// POST: api/Portfolio
		// Assign an existing general product to the current user
		[HttpPost]
		[Authorize]
		public async Task<IActionResult> AddPortfolio(string productName)
		{
			var username = User.GetUserName();

			var appUser = await _userManager.FindByNameAsync(username);

			if (appUser == null)
				return Unauthorized();

			var product = await _productRepository.GetByName(productName);

			if (product == null)
				return BadRequest("Product not found");

			var userPortfolio =
				await _portfolioRepo.GetUserPortfolio(appUser);

			if (userPortfolio.Any(e =>
				e.ProductName.ToLower() == productName.ToLower()))
			{
				return BadRequest("cannot add an existing product");
			}

			var portfolioModel = new Portfolio
			{
				AppUserID = appUser.Id,
				ProductId = product.ProductId
			};

			await _portfolioRepo.CreateAsync(portfolioModel);

			if (portfolioModel == null)
				return StatusCode(500, "Cant Create");

			return Created();
		}

		// GET: api/Portfolio/total_quantity/{userId}
		[HttpGet("total_quantity/{userId}")]
		public async Task<IActionResult> GetTotalSum(
			[FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var totalQuantity =
				await _portfolioRepo.GetTotalSum(userId);

			return Ok(new
			{
				TotalQuantity = totalQuantity
			});
		}

		// GET: api/Portfolio/total_lowstock/{userId}
		[HttpGet("total_lowstock/{userId}")]
		public async Task<IActionResult> GetLowStockCount(
			[FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var lowStocks =
				await _portfolioRepo.GetLowStock(userId);

			return Ok(new
			{
				LowStocks = lowStocks
			});
		}

		// GET: api/Portfolio/total_highstock/{userId}
		[HttpGet("total_highstock/{userId}")]
		public async Task<IActionResult> GetHighStockCount(
			[FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var highStocks =
				await _portfolioRepo.GetHighStock(userId);

			return Ok(new
			{
				HighStocks = highStocks
			});
		}

		// GET: api/Portfolio/total_averagestock/{userId}
		[HttpGet("total_averagestock/{userId}")]
		public async Task<IActionResult> GetAverageStockCount(
			[FromRoute] string userId)
		{
			if (string.IsNullOrEmpty(userId))
				return BadRequest("User ID is required.");

			var averageStocks =
				await _portfolioRepo.GetAverageStock(userId);

			return Ok(new
			{
				AverageStocks = averageStocks
			});
		}*/
		#endregion

		[Authorize]
		[HttpGet("me_product")]
		public async Task<IActionResult> GetMeProducts()
		{
			var userId = User.FindFirstValue(
				ClaimTypes.NameIdentifier
			);

			if (string.IsNullOrEmpty(userId))
				return Unauthorized();

			var appUser = await _userManager.FindByIdAsync(userId);

			if (appUser == null)
				return Unauthorized();

			var products = await _portfolioRepo.GetUserPortfolio(appUser);

			return Ok(products);
		}

		[HttpGet("low_stock")]
		public async Task<IActionResult> GetLowStockProducts()
		{
			var userID = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (string.IsNullOrEmpty(userID))
				return Unauthorized();

			var products = await _portfolioRepo
				.GetLowStockProducts(userID);

			return Ok(products);
		}

		[HttpGet("warehouse")]
		public async Task<IActionResult> GetStockByWarehouse()
		{
			var userID = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (string.IsNullOrEmpty(userID))
				return Unauthorized();

			var result = await _portfolioRepo.GetStockByWarehouse(userID);

			return Ok(result);
		}

		[HttpGet("stock_category")]
		[Authorize]
		public async Task<IActionResult> GetStockByCategory()
		{
			var userID = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (string.IsNullOrEmpty(userID))
				return Unauthorized();

			var result = await _portfolioRepo.GetStockByCategory(userID);

			return Ok(result);
		}
	}
}