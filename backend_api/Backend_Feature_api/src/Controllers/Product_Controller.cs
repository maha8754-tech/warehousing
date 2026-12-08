using Backend_Feature_api.DTO.Product_DTO;
using Backend_Feature_api.src.dbcontext;
using Backend_Feature_api.src.DTO.Product_DTO;
using Backend_Feature_api.src.Helpers;
using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.Mapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;
using warehouse.Models;
using Backend_Feature_api.src.Model;
using Backend_Feature_api.src.@internal;

namespace Backend_Feature_api.src.Controllers
{
    [Route("api/Products")]
    [ApiController]
    [EnableRateLimiting("fixed")]
    public class Product_Controller : ControllerBase
    {
        private readonly IProductRepository _productRepo;
		private readonly IPortfolioRepository _portfolioRepo;
		private readonly UserManager<AppUser> _userManager;
		public Product_Controller(IProductRepository productRepo,
            UserManager<AppUser> userManager,IPortfolioRepository portfolioRepo)
        {
            _productRepo = productRepo;
            _userManager = userManager;
            _portfolioRepo = portfolioRepo;
        }

        [HttpGet]
        [Authorize]
        public async Task<IActionResult> GetAll([FromQuery] ProductQueryObject query)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState.IsValid);

            var Products = await _productRepo.GetAllAsync(query);

            return Ok(Products);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetById([FromRoute]int id)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState.IsValid);

            var Product = await _productRepo.GetByIdAsync(id);

            if(Product == null)
            {
                return NotFound();
            }

            return Ok(Product);
        }

		[HttpPost]
		[Authorize]
		public async Task<IActionResult> Create([FromBody] CreateProductDTO productDTO)
		{
			if (!ModelState.IsValid)
				return BadRequest(ModelState);

			var userId = User.FindFirstValue(
				ClaimTypes.NameIdentifier
			);

			if (string.IsNullOrEmpty(userId))
				return Unauthorized();

			var appUser = await _userManager.FindByIdAsync(userId);

			if (appUser == null)
				return Unauthorized();

			var product = await _productRepo.CreateAsync(
				productDTO,
				appUser.Id
			);

			return CreatedAtAction(
				nameof(GetById),
				new { id = product.ProductId },
				product
			);
		}

		[Authorize]
		[HttpPut("{id}")]
		public async Task<IActionResult> UpdateProduct(
	int id,
	UpdateProductDTO productDTO)
		{
			var userId = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (userId == null)
				return Unauthorized();

			try
			{
				var product = await _productRepo.UpdateAsync(
					id, productDTO, userId);

				if (product == null)
					return NotFound("Product not found in your portfolio.");

				return Ok(product);
			}
			catch (InvalidOperationException ex)
			{
				return BadRequest(ex.Message);
			}
		}

		[Authorize]
		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteProduct(int id)
		{
			var userId = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (userId == null)
				return Unauthorized();

			var product = await _productRepo.DeleteAsync(id, userId);

			if (product == null)
				return NotFound("Product not found in your portfolio.");

			return Ok(new
			{
				message = "Product deleted successfully."
			});
		}

	}
}
