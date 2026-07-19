import type { Bill, SaleItemRow } from "../types";
import { getSupabaseClient } from "./supabase";

export const BillService = {
  async createSale(bill: Bill): Promise<Bill> {
    const client = getSupabaseClient();
    const { error: saleError } = await client.from("sales").insert({
      id: bill.id,
      bill_number: bill.billNumber,
      subtotal: bill.subtotal,
      discount: bill.discount,
      tax: bill.tax,
      grand_total: bill.grandTotal,
      payment_method: bill.paymentMethod,
      created_at: bill.createdAt,
    });
    if (saleError) throw saleError;

    const saleItems: SaleItemRow[] = bill.items.map((item) => ({
      id: crypto.randomUUID(),
      sale_id: bill.id,
      product_id: item.product.id,
      product_name: item.product.name,
      quantity: item.quantity,
      unit_price: item.product.price,
      subtotal: item.product.price * item.quantity,
    }));
    const { error: itemsError } = await client.from("sale_items").insert(saleItems as any);
    if (itemsError) {
      await client.from("sales").delete().eq("id", bill.id);
      throw itemsError;
    }
    return bill;
  },
};
