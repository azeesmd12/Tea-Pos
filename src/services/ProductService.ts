import type { Product, ProductRow } from "../types";
import type { ProductDraft } from "../features/products/productsSlice";
import { getSupabaseClient } from "./supabase";

const toProduct = (row: ProductRow): Product => ({
  id: row.id,
  name: row.name,
  price: row.price,
  category: row.category as Product["category"],
  description: row.description,
  image: row.image_url,
  favorite: row.favorite,
  available: row.available,
  displayOrder: row.display_order,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

const toProductRow = (product: Product | ProductDraft): Partial<ProductRow> => ({
  name: product.name,
  price: product.price,
  category: product.category,
  description: product.description,
  image_url: product.image,
  favorite: product.favorite,
  available: product.available,
  display_order: product.displayOrder,
});

export const ProductService = {
  async getProducts(): Promise<Product[]> {
    const { data, error } = await getSupabaseClient().from("products").select("*").order("display_order");
    if (error) throw error;
    return (data ?? []).map(toProduct);
  },

  async addProduct(product: ProductDraft): Promise<Product> {
    const { data, error } = await getSupabaseClient()
      .from("products")
      .insert(toProductRow(product) as any)
      .select()
      .single();
    if (error || !data) throw error ?? new Error("Supabase did not return the new product.");
    return toProduct(data);
  },

  async updateProduct(product: Product): Promise<Product> {
    const { data, error } = await getSupabaseClient()
      .from("products")
      .update(toProductRow(product) as never)
      .eq("id", product.id)
      .select()
      .single();
    if (error || !data) throw error ?? new Error("Supabase did not return the updated product.");
    return toProduct(data);
  },

  async deleteProduct(id: string): Promise<string> {
    const { error } = await getSupabaseClient().from("products").delete().eq("id", id);
    if (error) throw error;
    return id;
  },
};
