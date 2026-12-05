"use client"

import KpiCard from "@/components/KpiCard"
import LowStockAlerts from "@/components/LowStockAlerts";
import StockByCategory from "@/components/StockByCategory";
import StockByWarehouse from "@/components/StockByWarehouse";
import { ArrowLeft, ArrowRight, ArrowUp, ArrowUp10, ArrowUpFromDot, Bold, Check, CircleArrowRight, FileWarning, Info, MailPen, MapPin, MapPinHouse, MapPinned, MapPinOff, MapPinPen, MapPinPlus, MapPinPlusInside, Package, Package2, SignalHigh, SignalLow, SignalMedium, Sunrise, Sunset, TriangleAlert, Warehouse } from "lucide-react"
import { useEffect, useState } from "react";

export default function Stock() {
    // const [openAction, setOpenAction] = useState(null);
        // const [addProduct, setAddProduct] = useState(false);
        // const [form , setForm] = useState({productName:"", category:"", stock:"", price:"",})
       const [portfolio, setPortfolio] = useState([])
        // const [editId , setEditId] = useState(null)
        // const [editPopup , setEditPopup] = useState(false)
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState("")
        // const baseUrl = process.env.NEXT_PUBLIC_API_URL;
        const loadGetStock = async () => {
            try {
                const baseUrl = process.env.NEXT_PUBLIC_API_URL;
                const token = localStorage.getItem("token")
                const response = await fetch(
                    `${baseUrl}/api/Stock/report`,
                    {
                        method: "GET",
                        headers:{
                            "Authorization": `Bearer ${token}`,
                            "Content-Type": "application/json"
                        }
                    }
                )
                if (!response.ok) {
                    throw new Error("Error Get Stocks")
                }

                const data = await response.json();
                setPortfolio(data);

                // `${baseUrl}/api/Portfolio/total_lowstock/dbf8c644-7649-4173-aa38-67ceb7f9b298`
                // `${baseUrl}/api/Portfolio/total_highstock/dbf8c644-7649-4173-aa38-67ceb7f9b298`
                // `${baseUrl}/api/Portfolio/total_averagestock/dbf8c644-7649-4173-aa38-67ceb7f9b298`
                 
                // const [response1 , response2 , response3 ,response4] = await Promise.all([
                //     fetch(`${baseUrl}/api/Portfolio/total_quantity/`),
                //     fetch(`${baseUrl}/api/Portfolio/total_lowstock/`),
                //     fetch(`${baseUrl}/api/Portfolio/total_averagestock/`),
                //     fetch(`${baseUrl}/api/Portfolio/total_highstock/`)
                // ])
                // if (!response1.ok || !response2.ok || !response3.ok || !response4.ok) {
                //     throw new Error("Error Get portfolio")
                // }
    
                // const [data1 , data2 , data3 , data4] = await Promise.all([
                //     response1.json(),
                //     response2.json(),
                //     response3.json(),
                //     response4.json()
                // ])
                // setPortfolio({
                //     totalQuantity: data1,
                //     lowStocks: data2,
                //     averageStocks: data3,
                //     highStocks: data4
                // });
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        useEffect(() => {
            //eslint-disble-next-line react-hooks/set-state-in-effect
            loadGetStock();
        }, []);
    
    return(
        // className="grid gap-y-5 bg-blue-200 w-265 max-h-screen rounded-2xl"
        // row1
       <div className="grid bg-blue-100 w-full h-139 rounded-2xl">
            <div className="flex justify-between ml-5 mt-1">
                <div>
                    <h1 className="text-2xl text-black">Stock</h1>
                    <span className="flex gap-2 text-sm text-gray-500">
                        Track and manage your current stock levels
                        <Info size={18} className="text-gray-500"/>
                    </span>
                </div>
            </div>
            {/* row2 */}
            
            <div className="grid grid-cols-4 gap-x-0 ml-5.5 -mt-3">
                <KpiCard
                    icon={<Package size={30} className="bg-blue-500/20 p-1.5 rounded-4xl"/>} title="Total Stock Value" value={portfolio?.totalInventoryValue?.totalInventoryValue + "T"} iconp={<ArrowUp/>} percent="8%" color={"flex gap-1.5 text-green-600"}
                />
                <KpiCard
                    icon={<TriangleAlert size={30} className="bg-yellow-500/20 text-orange-500 p-1.5 rounded-4xl"/>} title="Low Stock" value={portfolio?.lowStock?.lowStock} percent="7%" color={"flex gap-1.5 text-yellow-500"}
                />
                <KpiCard
                    icon={<SignalMedium size={30} className="bg-green-500/20 text-green-500 p-1.5  rounded-4xl"/>} title="Average Stock" value={portfolio?.averageStock?.averageStock} percent="8%" color={"flex gap-1.5 text-green-600"}
                />
                <KpiCard
                    icon={<SignalHigh size={30} className="bg-red-500/20 text-red-500 p-1.5 rounded-4xl"/>} title="High Stock" value={portfolio?.highStock?.highStock}  percent="2%" color={"flex gap-1.5 text-red-600"}
                />
            </div>
            {/* row3 */}
            <div className="grid grid-cols-2 ml-6 -mt-3">
                <div className="grid bg-white rounded-2xl w-125 h-55">
                    <StockByWarehouse/>
                </div>
                <div className="bg-white rounded-2xl w-125 h-55">
                    <LowStockAlerts/>
                </div>
            </div>
            {/* row4 */}
            <div className=" w-258 h-30 ml-6">
                <StockByCategory/>
            </div>
       </div>
    )
}

 {/* <div className="flex gap-2.5 h-10">
                            <MapPinHouse color="red"/>
                            <span>Main warehouse</span>
                            <progress aria-label="gyhghj" max={100}  className="text-amber-200 bg-red-400">10%</progress>
                        </div>

                        <div className="flex h-10">
                            <MapPinPlus color="red" className=""/>
                            <ArrowLeft size={18} color="red" className="-translate-x-1.5 translate-y-2.5 z-100"/>
                            <span>West warehouse</span>
                            <progress className="w-50" ></progress>
                        </div>

                        <div className="flex h-10">
                            <MapPinPlus color="red" className=""/>
                            <ArrowRight size={16} color="red" className="-translate-x-1.5 translate-y-2.5 z-100"/>
                            <span>East warehouse</span>
                            <progress ></progress>
                        </div> */}