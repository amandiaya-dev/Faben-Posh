export interface Category {
  id: string;
  name: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  unit: string;
  category_id: string;
  colours: string[];
  in_stock: boolean;
  image: string;
}