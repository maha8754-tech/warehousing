using warehouse.Models;

namespace Backend_Feature_api.src.Model
{
	public class Portfolio
	{
		public string AppUserID { get; set; }
		public int ProductId { get; set; }
		public AppUser AppUser { get; set; }
		public Product Product { get; set; }
	}
}
