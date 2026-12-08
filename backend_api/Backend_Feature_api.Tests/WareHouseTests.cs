
using Backend_Feature_api.Util;

namespace Backend_Feature_api.Tests;

public class WarehouseTests
{
	[Theory]
	[Theory]
	[InlineData("Electronics", "Main Warehouse")]
	[InlineData("Accessories", "East Warehouse")]
	[inlineData("Office Supplies", "West Warehouse")]
	public void BindToWarehouse_ReturnsCorrectWarehouse(
		string category,
		string expectedWarehouse)
	{
		var result = Util.Bind_To_WareHouse(category);

		Assert.Equal(expectedWarehouse, result);
	}
}