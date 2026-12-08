
using Backend_Feature_api.Util;


namespace Backend_Feature_api.Tests;

public class MovementTests
{
	[Theory]
	[InlineData(100, 150, "50", Movement_T.IN)]
	[InlineData(200, 300, "100", Movement_T.IN)]
	[InlineData(500, 100, "-400", Movement_T.OUT)]
	[InlineData(1000, 700, "-300", Movement_T.OUT)]
	public void SetMovementType_ReturnsCorrectMovement(
		long oldQuantity,
		long currentQuantity,
		string expectedQuantity,
		Movement_T expectedType)
	{
		var result = Util.Set_Movement_Type(
			oldQuantity,
			currentQuantity);

		Assert.Equal(expectedQuantity, result.move_quantity);
		Assert.Equal(expectedType, result.move_T);
	}

	[Theory]
	[InlineData(Movement_T.IN, "+In")]
	[InlineData(Movement_T.OUT, "-Out")]
	public void ConvertMovementString_ReturnsCorrectString(
		Movement_T type,
		string expected)
	{
		var result = Util.Convert_Movement_string(type);

		Assert.Equal(expected, result);
	}
}
