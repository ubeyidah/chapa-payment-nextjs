// types/product.ts

export type ProductCategory = {
  id: string;
  name: string;
  created_at: string;
  updated_at: string;
};

export type Product = {
  id: string;
  product_category_id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  manufacturer: string;
  created_at: string;
  updated_at: string;
  product_category: ProductCategory;
};
