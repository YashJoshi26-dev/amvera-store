export type ProductDetail = { label: string; value: string };

export type Product = {
  id: string;
  slug: string;
  name: string;
  weight: string;
  price: number;
  mrp: number;
  category: string;
  image?: string;
  images?: string[];
  description?: string;
  highlights?: string[];
  details?: ProductDetail[];
  bestSeller?: boolean;
  inStock: boolean;
};