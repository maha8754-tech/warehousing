
import Link from "next/link";
import { Package, Warehouse } from "lucide-react";
import { useEffect, useState } from "react";

const WAREHOUSES = [
  { id: "main", name: "Main Warehouse", quantity: 546, icon: Warehouse, iconClass: "bg-blue-50 text-blue-600", barClass: "bg-blue-500" },
  { id: "east", name: "East Warehouse", quantity: 8320, icon: Warehouse, iconClass: "bg-teal-50 text-teal-600", barClass: "bg-teal-500" },
  { id: "west", name: "West Warehouse", quantity: 5550, icon: Warehouse, iconClass: "bg-violet-50 text-violet-600", barClass: "bg-violet-500" },
];
// warehouses = WAREHOUSES,
export default function StockByWarehouse({  viewAllHref = "/Movements" }) {

  const [warehouse, setWarehouse] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadGetWarehouse = async () => {
    try {
      const baseUrl = process.env.NEXT_PUBLIC_API_URL;
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${baseUrl}/api/Portfolio/Warehouse`,
        {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      if (!response.ok) {
        throw new Error("Error Get Warehouse");
      }

      const data = await response.json();
      setWarehouse(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGetWarehouse();
  }, []);

  // const percentage = warehouse?.warehouseTotal > 0
  //   ? Math.round((warehouse.quantityTotal / warehouse.warehouseTotal) * 100)
  //   : 0;

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">

      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Stock by Warehouse
        </h2>

        <Link href={viewAllHref} className="text-xs font-medium text-blue-600 hover:underline">
          View All
        </Link>
      </header>

      {loading ? (
        <p className="p-6 text-center text-sm text-slate-500">
          Loading...
        </p>
      ) : error ? (
        <p className="p-6 text-center text-sm text-red-500">
          {error}
        </p>
      ) : (
        <ul className="px-4 py-2">

          <li className="flex items-center gap-3 py-2.5">

            <span className="grid size-9 shrink-0 place-items-center rounded-full">
              <Warehouse />
            </span>

            <span className="w-28 shrink-0 truncate text-xs text-slate-600">
              {warehouse?.wareHouseName}
            </span>

            <div className="min-w-0 flex-1">

              <div className="mb-1.5 flex items-baseline justify-between tabular-nums">

                <span className="text-sm font-medium text-slate-900">
                  {warehouse?.productCount?.toLocaleString("en-US")}
                </span>

                <span className="text-xs text-slate-500">
                  {warehouse?.percentage}%
                </span>

              </div>

              <div
                role="progressbar"
                aria-label={`${warehouse?.wareHouseName} share of stock`}
                aria-valuenow={warehouse?.percentage}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-1 overflow-hidden rounded-full bg-slate-100"
              >
                <div
                  className="h-full rounded-full bg-blue-500"
                  style={{ width: `${warehouse?.percentage}%` }}
                />
              </div>

            </div>

          </li>

        </ul>
      )}

    </section>
  );
}