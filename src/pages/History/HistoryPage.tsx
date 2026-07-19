import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { fetchBills, selectBillsLoading, selectBillsError } from "../../features/history/historySlice";
import { HistoryList } from "../../features/history/HistoryList";
import { HistoryDetails } from "../../features/history/HistoryDetails";

export function HistoryPage() {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(selectBillsLoading);
  const error = useAppSelector(selectBillsError);
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    dispatch(fetchBills());
  }, [dispatch]);
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <div className="flex-1">
        {loading && <div>Loading...</div>}
        {error && <div className="text-red-500">{error}</div>}
        <HistoryList onSelect={setSelected} />
      </div>
      {selected && <HistoryDetails bill={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
