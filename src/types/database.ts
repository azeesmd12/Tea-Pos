import type { PaymentMethods } from "./settings";

export interface ProductRow {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image_url: string;
  favorite: boolean;
  available: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface SaleRow {
  id: string;
  bill_number: string;
  subtotal: number;
  discount: number;
  tax: number;
  grand_total: number;
  payment_method: string;
  created_at: string;
}

export interface SaleItemRow {
  id: string;
  sale_id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface SettingsRow {
  id: boolean;
  shop_name: string;
  shop_address: string;
  phone: string;
  currency: string;
  currency_symbol: string;
  timezone: string;
  theme: string;
  language: string;
  payment_methods: PaymentMethods;
  qr_image_url: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      products: {
        Row: ProductRow;
        Insert: Omit<ProductRow, "id" | "created_at" | "updated_at"> &
          Partial<Pick<ProductRow, "id" | "created_at" | "updated_at">>;
        Update: Partial<Omit<ProductRow, "id" | "created_at">>;
        Relationships: [];
      };
      sales: {
        Row: SaleRow;
        Insert: Omit<SaleRow, "id" | "created_at"> & Partial<Pick<SaleRow, "id" | "created_at">>;
        Update: Partial<Omit<SaleRow, "id" | "created_at">>;
        Relationships: [];
      };
      sale_items: {
        Row: SaleItemRow;
        Insert: Omit<SaleItemRow, "id"> & Partial<Pick<SaleItemRow, "id">>;
        Update: Partial<Omit<SaleItemRow, "id">>;
        Relationships: [];
      };
      settings: {
        Row: SettingsRow;
        Insert: Omit<SettingsRow, "updated_at"> & Partial<Pick<SettingsRow, "updated_at">>;
        Update: Partial<Omit<SettingsRow, "id">>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
