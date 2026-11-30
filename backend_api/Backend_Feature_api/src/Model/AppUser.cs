using Microsoft.AspNetCore.Identity;

namespace Backend_Feature_api.src.Model
{
	public class AppUser : IdentityUser
	{
		public List<Portfolio> Portfolios { get; set; } = new List<Portfolio>();
	}
}
