using Backend_Feature_api.DTO.Product_DTO;
using Backend_Feature_api.src.dbcontext;
using Backend_Feature_api.src.DTO.Movement_DTO;
using Backend_Feature_api.src.DTO.Product_DTO;
using Backend_Feature_api.src.Helpers;
using Backend_Feature_api.src.@interface;
using Backend_Feature_api.src.Mapper;
using Backend_Feature_api.src.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using Utils = Backend_Feature_api.Util.Util;
using warehouse.Models;
using System.Globalization;
using Backend_Feature_api.src.@internal;

namespace Backend_Feature_api.src.Service
{
	public class ProductRepository : IProductRepository
    {
        private readonly ApplicationDbContext _context;
        private readonly IMovementRepository _movementRepo;
		private readonly IPortfolioRepository _portfolioRepo;
		public ProductRepository(ApplicationDbContext context,IMovementRepository movementRepo
            ,IPortfolioRepository portfolioRepo)
        {
            _context = context;
            _movementRepo = movementRepo;
            _portfolioRepo = portfolioRepo;
        }

		public async Task<Product> CreateAsync(
	CreateProductDTO productDTO,
	string userId)
		{
			await using var transaction =
				await _context.Database.BeginTransactionAsync();

			try
			{
				// 0. Check duplicate product for current user
				var duplicateExists = await _context.Portfolios
					.AnyAsync(p =>
						p.AppUserID == userId &&
						p.Product.ProductName.ToLower() ==
						productDTO.ProductName.Trim().ToLower()
					);

				if (duplicateExists)
				{
					throw new InvalidOperationException(
						"You have already added this product."
					);
				}

				// 1. Create Product
				var product = productDTO.ToProduct();

				if (product.Quantity >= 1 && product.Quantity <= 100)
					product.Status = "Low Stock";
				else if (product.Quantity >= 101 && product.Quantity <= 500)
					product.Status = "Average Stock";
				else if (product.Quantity > 500)
					product.Status = "High Stock";

				product.Code = $"TEMP-{Guid.NewGuid():N}";

				product.Price =
					Utils.ConvertTo_Formal_Price(productDTO.Price).comma_format;

				product.Previous_Quantity = 0;
				product.Quantity = productDTO.Quantity;

				await _context.product.AddAsync(product);
				await _context.SaveChangesAsync();

				product.Code = $"SKU-{product.ProductId + 99}";

				await _context.SaveChangesAsync();

				// 2. Create Movement
				var movement = new Movement
				{
					ProductId = product.ProductId,
					AppUserID = userId,

					ProductName = product.ProductName,
					Datetime = Utils.Get_Date_Time(),
					Quantity = product.Quantity,
					Type = "+In",
					warehouse = Utils.Bind_To_WareHouse(product.Category)
				};

				await _movementRepo.CreateAsync(movement);

				// 3. Assign Product to Current User
				var portfolio = new Portfolio
				{
					AppUserID = userId,
					ProductId = product.ProductId
				};

				await _portfolioRepo.CreateAsync(portfolio);

				await transaction.CommitAsync();

				return product;
			}
			catch
			{
				await transaction.RollbackAsync();
				throw;
			}
		}

		public async Task<Product?> DeleteAsync(int id, string userId)
		{
			await using var transaction =
				await _context.Database.BeginTransactionAsync();

			try
			{
				// 1. Verify ownership
				var portfolio = await _context.Portfolios
					.Include(p => p.Product)
					.FirstOrDefaultAsync(p =>
						p.ProductId == id &&
						p.AppUserID == userId);

				if (portfolio == null)
					return null;

				var product = portfolio.Product;

				// 2. Remove this user's portfolio relationship
				_context.Portfolios.Remove(portfolio);

				// 3. Check whether another user still owns this product
				var belongsToAnotherUser = await _context.Portfolios
					.AnyAsync(p => p.ProductId == id &&
								   p.AppUserID != userId);

				// 4. Delete the product and its movements only
				// if no other portfolio references it
				if (!belongsToAnotherUser)
				{
					// Use your actual Movement DbSet name here.
					var movements = await _context.movements
						.Where(m => m.ProductId == id &&
									m.AppUserID == userId)
						.ToListAsync();

					_context.movements.RemoveRange(movements);
					_context.product.Remove(product);
				}

				await _context.SaveChangesAsync();
				await transaction.CommitAsync();

				return product;
			}
			catch
			{
				await transaction.RollbackAsync();
				throw;
			}
		}


		public async Task<bool> Exist(int id)
        {
            return await _context.product.AnyAsync(i => i.ProductId == id);
        }

        public async Task<List<Product>> GetAllAsync(ProductQueryObject query)
        {
            var Products = _context.product.AsQueryable();

            if (query.Quantity.HasValue)
            {
                Products = Products.Where(p => p.Quantity == query.Quantity.Value);
            }

            if (query.Price.HasValue)
            {
                Products = Products.Where(p => Convert.ToInt32(p.Price) == query.Price.Value);
            }

            if (!string.IsNullOrWhiteSpace(query.ProductName))
            {
                Products = Products.Where(i => i.ProductName.Contains(query.ProductName));
            }
            if (!string.IsNullOrWhiteSpace(query.Status))
            {
                Products = Products.Where(i => i.Status.Contains(query.Status));
            }
            if (!string.IsNullOrWhiteSpace(query.ProductName))
            {
                Products = Products.Where(i => i.ProductName.Contains(query.ProductName));
            }
            if (!string.IsNullOrWhiteSpace(query.Price.ToString()))
            {
                Products = Products.Where(i => i.Price.ToString().Contains(query.Price.ToString()));
            }
            if (!string.IsNullOrWhiteSpace(query.Code))
            {
                Products = Products.Where(i => i.Code.Contains(query.Code));
            }
            if (!string.IsNullOrWhiteSpace(query.Category))
            {
                Products = Products.Where(i => i.Category.Contains(query.Category));
            }

            if (!string.IsNullOrWhiteSpace(query.SortBy))
            {
                if (query.SortBy.Equals("Stock", StringComparison.OrdinalIgnoreCase))
                {
                    Products = query.isDecsending ? Products.OrderByDescending(s => s.Quantity) : Products.OrderBy(s => s.Quantity);
                }

                if (query.SortBy.Equals("Price", StringComparison.OrdinalIgnoreCase))
                {
                    Products = query.isDecsending ? Products.OrderByDescending(s => s.Price) : Products.OrderBy(s => s.Price);
                }
            }

			var pageNumber = Math.Max(query.PageNumber, 1);
			var pageSize = Math.Clamp(query.PageSize, 1, 100);

			var skipNumber = (pageNumber - 1) * pageSize;

			return await Products
				.OrderBy(p => p.ProductId)
				.Skip(skipNumber)
				.Take(pageSize)
				.ToListAsync();

		}

        public async Task<Product?> GetByIdAsync(int id)
        {
            return await _context.product.FirstOrDefaultAsync(i => i.ProductId == id);
        }

		public async Task<Product?> GetByName(string productName)
		{
            return await _context.product.FirstOrDefaultAsync(i => i.ProductName == productName);
		}


		public async Task<Product?> UpdateAsync(
			int id,
			UpdateProductDTO productDTO,
			string userId)
		{
			await using var transaction =
				await _context.Database.BeginTransactionAsync();

			try
			{
				// 1. Find the product through the CURRENT user's portfolio
				var portfolio = await _context.Portfolios
					.Include(p => p.Product)
					.FirstOrDefaultAsync(p =>
						p.ProductId == id &&
						p.AppUserID == userId);

				if (portfolio == null)
					return null;

				var old_product = portfolio.Product;

				// 2. Prevent duplicate product names for this user
				var duplicateExists = await _context.Portfolios
					.AnyAsync(p =>
						p.AppUserID == userId &&
						p.ProductId != id &&
						p.Product.ProductName.ToLower() ==
							productDTO.ProductName.Trim().ToLower());

				if (duplicateExists)
					throw new InvalidOperationException(
						"You have already added this product.");

				// 3. Save previous quantity
				var previousQuantity = old_product.Quantity;

				// 4. Update product information
				old_product.ProductName = productDTO.ProductName.Trim();
				old_product.Price =
					Utils.ConvertTo_Formal_Price(productDTO.Price).comma_format;
				old_product.Category = productDTO.Category;
				old_product.Previous_Quantity = previousQuantity;
				old_product.Quantity = productDTO.Quantity;

				// 5. Update stock status
				if (old_product.Quantity >= 1 && old_product.Quantity <= 100)
					old_product.Status = "Low Stock";
				else if (old_product.Quantity >= 101 && old_product.Quantity <= 500)
					old_product.Status = "Average Stock";
				else if (old_product.Quantity > 500)
					old_product.Status = "High Stock";
				else
					old_product.Status = "Out of Stock";

				// 6. Create movement ONLY if quantity changed
				if (previousQuantity != old_product.Quantity)
				{
					var Type_Quantity = Utils.Set_Movement_Type(
						previousQuantity,
						old_product.Quantity);

					var movement = new Movement
					{
						ProductId = old_product.ProductId,
						AppUserID = userId,

						Datetime = Utils.Get_Date_Time(),
						ProductName = old_product.ProductName,

						Quantity = int.Parse(Type_Quantity.move_quantity),
						Type = Utils.Convert_Movement_string(
							Type_Quantity.move_T),

						warehouse = Utils.Bind_To_WareHouse(
							old_product.Category)
					};

					await _movementRepo.CreateAsync(movement);
				}

				// 7. Commit both changes together
				await _context.SaveChangesAsync();
				await transaction.CommitAsync();

				return old_product;
			}
			catch
			{
				await transaction.RollbackAsync();
				throw;
			}
		}

	}
}
