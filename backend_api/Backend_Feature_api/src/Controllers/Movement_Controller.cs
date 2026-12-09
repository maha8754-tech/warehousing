using Backend_Feature_api.src.@interface;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.RateLimiting;
using System.Security.Claims;

namespace Backend_Feature_api.src.Controllers
{
    [Route("api/Movements")]
    [ApiController]
    [EnableRateLimiting("fixed")]
    public class Movement_Controller : ControllerBase
    {
        private readonly IMovementRepository _movementRepo;
        public Movement_Controller(IMovementRepository movementRepo)
        {
            _movementRepo = movementRepo;
        }
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var movements = await _movementRepo.GetAsync();

            return Ok(movements);
        }

		[Authorize]
		[HttpGet("my_movements")]
		public async Task<IActionResult> GetMyMovements()
		{
			var userId = User.FindFirstValue(
				ClaimTypes.NameIdentifier);

			if (userId == null)
				return Unauthorized();

			var movements = await _movementRepo.GetMyMovementsAsync(userId);

			return Ok(movements);
		}
	}
}
