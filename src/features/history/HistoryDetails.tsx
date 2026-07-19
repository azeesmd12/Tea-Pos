export function HistoryDetails({ bill, onClose }: { bill: any; onClose: () => void }) {
  if (!bill) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6 relative">
        <button className="absolute top-2 right-2" onClick={onClose}>
          ✕
        </button>
        <div className="mb-2 font-bold text-lg">Bill #{bill.billNumber}</div>
        <div className="text-xs text-gray-500 mb-2">{new Date(bill.createdAt).toLocaleString()}</div>
        <div className="mb-2">
          Payment: <span className="font-semibold">{bill.paymentMethod}</span>
        </div>
        <div className="mb-2">
          <div className="font-semibold">Items:</div>
          <ul>
            {bill.items.map((item: any, idx: number) => (
              <li key={idx} className="flex justify-between">
                <span>
                  {item.product.name} x{item.quantity}
                </span>
                <span>₹{item.product.price * item.quantity}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-4 border-t pt-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>₹{bill.subtotal}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax</span>
            <span>₹{bill.tax}</span>
          </div>
          <div className="flex justify-between">
            <span>Discount</span>
            <span>₹{bill.discount}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Grand Total</span>
            <span>₹{bill.grandTotal}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
