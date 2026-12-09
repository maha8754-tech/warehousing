using warehouse.Models;

namespace Backend_Feature_api.src.Model
{
	public class Movement
	{
		public int Movementid { get; set; }

		public string Datetime { get; set; }

		public string Type { get; set; }

		public int? ProductId { get; set; }

		public string ProductName { get; set; }

		public long Quantity { get; set; }

		public string warehouse { get; set; }

		// User who performed the action
		public string ?AppUserID { get; set; }

		public AppUser? AppUser { get; set; }

		// Product relationship
		public Product Product { get; set; }
	}
}