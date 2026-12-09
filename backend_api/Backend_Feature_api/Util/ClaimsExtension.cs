using System.Security.Claims;

namespace Backend_Feature_api.Util
{
	public static class ClaimsExtension
	{
		public static string? GetUserName(this ClaimsPrincipal user)
		{
			return user.FindFirst(ClaimTypes.GivenName)?.Value;
		}

		public static string? GetUserId(this ClaimsPrincipal user)
		{
			return user.FindFirst(ClaimTypes.NameIdentifier)?.Value;
		}
	}
}