import type { Bill, SaleRow, SaleItemRow } from "../types";
import { getSupabaseClient } from "./supabase";

export const HistoryService = {
  async getBills(): Promise<Bill[]> {
    const client = getSupabaseClient();
    const { data: sales, error: salesError } = await client
      .from("sales")
      .select("*")
      .order("created_at", { ascending: false });
    if (salesError) throw salesError;
    const { data: saleItems, error: itemsError } = await client.from("sale_items").select("*");
    if (itemsError) throw itemsError;
    // Map sale items to bills
    return (sales ?? []).map((sale: SaleRow) => ({
      id: sale.id,
      billNumber: sale.bill_number,
      items: (saleItems ?? [])
        .filter((item: SaleItemRow) => item.sale_id === sale.id)
        .map((item: SaleItemRow) => ({
          product: {
            id: item.product_id,
            name: item.product_name,
            price: item.unit_price,
            category: 'Others',
            image: '',
            description: '',
            favorite: false,
            available: true,
            displayOrder: 0,
            createdAt: '',
            updatedAt: '',
          },
          quantity: item.quantity,
        })),
      subtotal: sale.subtotal,
      tax: sale.tax,
      discount: sale.discount,
      grandTotal: sale.grand_total,
      paymentMethod: sale.payment_method,
      createdAt: sale.created_at,
    }));
  },
};
