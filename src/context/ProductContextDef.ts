import { createContext } from 'react';
import type { Product } from '../types';

export interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProductBySlug: (slug: string) => Product | undefined;
}

export const ProductContext = createContext<ProductContextType | null>(null);