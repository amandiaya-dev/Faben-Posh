import { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { ProductContext, type Product, type ProductContextType } from './ProductContext';

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (isMounted) {
        if (error) console.error('Error fetching products:', error.message);
        else setProducts(data || []);
        setLoading(false);
      }
    };
    
    fetchProducts();
    return () => { isMounted = false; };
  }, []);

  const uploadImage = async (file: File): Promise<string> => {
    try {
      const ext = file.name.split('.').pop();
      const path = `${Date.now()}.${ext}`;
      
      console.log('Uploading image:', file.name, 'to path:', path);
      
      const { error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(path, file);
      
      if (uploadError) {
        console.error('Upload error:', uploadError.message);
        throw uploadError;
      }
      
      const { data } = supabase.storage.from('product-images').getPublicUrl(path);
      console.log('Image uploaded successfully:', data.publicUrl);
      
      return data.publicUrl;
    } catch (error) {
      console.error('Failed to upload image:', error);
      throw error;
    }
  };

  const addProduct = async (p: Omit<Product, 'id'>, file?: File | null) => {
    let image_url = p.image_url;
    if (file) image_url = await uploadImage(file);
    await supabase.from('products').insert({ ...p, image_url });
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  const updateProduct = async (id: string, p: Omit<Product, 'id'>, file?: File | null) => {
    let image_url = p.image_url;
    if (file) image_url = await uploadImage(file);
    await supabase.from('products').update({ ...p, image_url }).eq('id', id);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  const toggleStock = async (id: string, in_stock: boolean) => {
    await supabase.from('products').update({ in_stock }).eq('id', id);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  const deleteProduct = async (id: string) => {
    await supabase.from('products').delete().eq('id', id);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
  };

  const value: ProductContextType = { 
    products, 
    loading, 
    addProduct, 
    updateProduct, 
    toggleStock, 
    deleteProduct 
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}