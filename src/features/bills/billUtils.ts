import type { Bill, CartItem, PaymentMethod } from "../../types";

interface CreateBillParams {
  items: CartItem[];
  paymentMethod: PaymentMethod;
  billCount: number;
}

export function createBill({ items, paymentMethod, billCount }: CreateBillParams): Bill {
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  return {
    id: crypto.randomUUID(),
    billNumber: `BILL-${Date.now()}`,
    items,
    subtotal,
    tax: 0,
    discount: 0,
    grandTotal: subtotal,
    paymentMethod,
    createdAt: new Date().toISOString(),
  };
}
