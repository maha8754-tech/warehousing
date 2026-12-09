using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Backend_Feature_api.Migrations
{
    /// <inheritdoc />
    public partial class JwtPortfolio_one : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "9bed60a1-7060-4489-b6e0-379bc4f821d2");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "a4d32d4b-069c-47c6-b0fa-eef17daad7c8");

            migrationBuilder.AddColumn<string>(
                name: "AppUserID",
                table: "movements",
                type: "nvarchar(450)",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "ProductId",
                table: "movements",
                type: "int",
                nullable: true);

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "e5e2d2da-5736-4fda-bae7-b44894507c50", null, "admin", "ADMIN" },
                    { "f7a742a9-877e-421d-b65b-40e50dad1603", null, "user", "USER" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_movements_AppUserID",
                table: "movements",
                column: "AppUserID");

            migrationBuilder.CreateIndex(
                name: "IX_movements_ProductId",
                table: "movements",
                column: "ProductId");

            migrationBuilder.AddForeignKey(
                name: "FK_movements_AspNetUsers_AppUserID",
                table: "movements",
                column: "AppUserID",
                principalTable: "AspNetUsers",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);

            migrationBuilder.AddForeignKey(
                name: "FK_movements_product_ProductId",
                table: "movements",
                column: "ProductId",
                principalTable: "product",
                principalColumn: "ProductId",
                onDelete: ReferentialAction.SetNull);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_movements_AspNetUsers_AppUserID",
                table: "movements");

            migrationBuilder.DropForeignKey(
                name: "FK_movements_product_ProductId",
                table: "movements");

            migrationBuilder.DropIndex(
                name: "IX_movements_AppUserID",
                table: "movements");

            migrationBuilder.DropIndex(
                name: "IX_movements_ProductId",
                table: "movements");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "e5e2d2da-5736-4fda-bae7-b44894507c50");

            migrationBuilder.DeleteData(
                table: "AspNetRoles",
                keyColumn: "Id",
                keyValue: "f7a742a9-877e-421d-b65b-40e50dad1603");

            migrationBuilder.DropColumn(
                name: "AppUserID",
                table: "movements");

            migrationBuilder.DropColumn(
                name: "ProductId",
                table: "movements");

            migrationBuilder.InsertData(
                table: "AspNetRoles",
                columns: new[] { "Id", "ConcurrencyStamp", "Name", "NormalizedName" },
                values: new object[,]
                {
                    { "9bed60a1-7060-4489-b6e0-379bc4f821d2", null, "user", "USER" },
                    { "a4d32d4b-069c-47c6-b0fa-eef17daad7c8", null, "admin", "ADMIN" }
                });
        }
    }
}
