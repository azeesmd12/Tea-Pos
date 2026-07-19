import { getSupabaseClient } from "./supabase";

// Define the shape of the return data for better autocompletion
export interface DashboardStats {
  totalSales: number;
  billCount: number;
  avgBillValue: number;
  topProducts: Array<{ name: string; qty: number }>;
}

export const DashboardService = {
  async getDashboardStats(): Promise<DashboardStats> {
    const client = getSupabaseClient();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayISO = today.toISOString();

    // 1. Fetch today's sales
    const { data: sales, error: salesError } = await client.from("sales").select("*").gte("created_at", todayISO);

    if (salesError) throw salesError;

    // 2. Fetch today's sale items
    const { data: saleItems, error: itemsError } = await client
      .from("sale_items")
      .select("*")
      .gte("created_at", todayISO);

    if (itemsError) throw itemsError;

    // 3. Calculate financial metrics
    const totalSales = (sales ?? []).reduce((sum, s: any) => sum + (Number(s.grand_total) || 0), 0);
    const billCount = sales?.length || 0;
    const avgBillValue = billCount ? totalSales / billCount : 0;

    // 4. Calculate top selling products (Fixed implicit 'any' error)
    const productMap: Record<string, number> = {};

    (saleItems ?? []).forEach((item: any) => {
      // Ensure product_name exists to prevent runtime crashes
      if (item.product_name) {
        productMap[item.product_name] = (productMap[item.product_name] || 0) + (Number(item.quantity) || 0);
      }
    });

    const topProducts = Object.entries(productMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, qty]) => ({ name, qty }));

    return {
      totalSales,
      billCount,
      avgBillValue,
      topProducts,
    };
  },
};
