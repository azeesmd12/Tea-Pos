import { useState, useMemo } from "react";
import { useAppSelector } from "../../app/hooks";
import { selectBills } from "./historySlice";

export function HistoryList({ onSelect }: { onSelect: (bill: any) => void }) {
  const bills = useAppSelector(selectBills);
  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bills.filter((bill) => bill.billNumber.toLowerCase().includes(q));
  }, [bills, search]);
  return (
    <div>
      <input
        className="input"
        placeholder="Search bills..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul>
        {filtered.map((bill) => (
          <li key={bill.id} onClick={() => onSelect(bill)} className="cursor-pointer hover:bg-slate-100 p-2">
            <div className="font-bold">{bill.billNumber}</div>
            <div className="text-xs text-gray-500">{new Date(bill.createdAt).toLocaleString()}</div>
            <div className="text-xs">{bill.paymentMethod}</div>
            <div className="text-xs">Total: ₹{bill.grandTotal}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
