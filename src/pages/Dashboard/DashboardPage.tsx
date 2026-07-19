import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchDashboardStats, selectDashboard } from "../../features/dashboard/dashboardSlice";

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { totalSales, billCount, avgBillValue, topProducts, loading, error } = useAppSelector(selectDashboard);

  useEffect(() => {
    dispatch(fetchDashboardStats());
  }, [dispatch]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4">
      <div className="bg-white rounded shadow p-6 flex flex-col items-center">
        <div className="text-lg font-bold">Today's Total Sales</div>
        <div className="text-2xl">₹{totalSales}</div>
      </div>
      <div className="bg-white rounded shadow p-6 flex flex-col items-center">
        <div className="text-lg font-bold">Today's Bill Count</div>
        <div className="text-2xl">{billCount}</div>
      </div>
      <div className="bg-white rounded shadow p-6 flex flex-col items-center">
        <div className="text-lg font-bold">Average Bill Value</div>
        <div className="text-2xl">₹{avgBillValue.toFixed(2)}</div>
      </div>
      <div className="bg-white rounded shadow p-6 flex flex-col items-center">
        <div className="text-lg font-bold mb-2">Top Selling Products</div>
        <ul>
          {topProducts.map((p: any, i: number) => (
            <li key={i} className="flex justify-between w-48">
              <span>{p.name}</span>
              <span className="font-bold">x{p.qty}</span>
            </li>
          ))}
        </ul>
      </div>
      {loading && <div className="col-span-2 text-center">Loading...</div>}
      {error && <div className="col-span-2 text-center text-red-500">{error}</div>}
    </div>
  );
}
