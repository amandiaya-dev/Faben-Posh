import { createContext } from 'react';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  unit: string;
  category: string;
  image_url: string;
  in_stock: boolean;
}

export interface ProductContextType {
  products: Product[];
  loading: boolean;
  addProduct: (p: Omit<Product, 'id'>, file?: File | null) => Promise<void>;
  updateProduct: (id: string, p: Omit<Product, 'id'>, file?: File | null) => Promise<void>;
  toggleStock: (id: string, in_stock: boolean) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined);