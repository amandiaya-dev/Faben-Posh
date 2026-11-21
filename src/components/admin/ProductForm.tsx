import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../../context/useProducts';
import { categories } from '../../data/mockData';
import type { Product } from '../../types';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

export default function ProductForm() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const { products, addProduct, updateProduct } = useProducts();
  const navigate = useNavigate();

  const existingProduct = isEditing ? products.find(p => p.id === id) : null;

  // Initialize all state directly from existingProduct (no useEffect needed)
  const [name, setName] = useState(existingProduct?.name || '');
  const [slug, setSlug] = useState(existingProduct?.slug || '');
  const [description, setDescription] = useState(existingProduct?.description || '');
  const [price, setPrice] = useState(existingProduct?.price.toString() || '');
  const [unit, setUnit] = useState(existingProduct?.unit || 'piece');
  const [category_id, setCategoryId] = useState(existingProduct?.category_id || '1');
  const [colours, setColours] = useState(existingProduct?.colours.join(', ') || '');
  const [image, setImage] = useState(existingProduct?.image || '');
  const [in_stock, setInStock] = useState(existingProduct?.in_stock ?? true);
  
  const [imagePreview, setImagePreview] = useState<string>(existingProduct?.image || '');
  const [imageError, setImageError] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setImageError('Please select a valid image file (JPG, PNG, WebP).');
      return;
    }

    if (file.size > 500 * 1024) {
      setImageError('Image is too large. Please choose an image under 500KB.');
      return;
    }

    setImageError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setImage(base64String);
      setImagePreview(base64String);
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setImage('');
    setImagePreview('');
    setImageError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!image) {
      setImageError('Please upload an image or provide an image URL.');
      return;
    }

    const productData: Omit<Product, 'id'> = {
      name,
      slug: slug || name.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, ''),
      description,
      price: parseFloat(price),
      unit,
      category_id,
      colours: colours.split(',').map(c => c.trim()).filter(Boolean),
      image,
      in_stock,
    };

    if (isEditing && existingProduct) {
      updateProduct(existingProduct.id, productData);
    } else {
      addProduct(productData);
    }

    navigate('/admin/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">{isEditing ? 'Edit Product' : 'Add New Product'}</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-6">
        
        {/* Image Upload Section */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
          <div className="flex items-start gap-6">
            {/* Image Preview */}
            <div className="relative w-32 h-32 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden shrink-0">
              {imagePreview ? (
                <>
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={clearImage}
                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </>
              ) : (
                <ImageIcon className="w-8 h-8 text-gray-400" />
              )}
            </div>

            {/* Upload Controls */}
            <div className="flex-1 space-y-3">
              <label className="flex items-center gap-2 px-4 py-2 bg-brand-50 text-brand-700 border border-brand-200 rounded-lg cursor-pointer hover:bg-brand-100 transition-colors w-fit">
                <Upload className="w-4 h-4" />
                <span className="text-sm font-medium">Choose Image</span>
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload} 
                  className="hidden" 
                />
              </label>
              <p className="text-xs text-gray-500">Max size: 500KB. Formats: JPG, PNG, WebP.</p>
              {imageError && <p className="text-sm text-red-600">{imageError}</p>}
              
              {/* Fallback URL Input */}
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Or paste an image URL:</p>
                <input 
                  type="url" 
                  value={image.startsWith('data:') ? '' : image} 
                  onChange={(e) => {
                    setImage(e.target.value);
                    setImagePreview(e.target.value);
                    setImageError('');
                  }} 
                  className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" 
                  placeholder="https://example.com/image.jpg" 
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">URL Slug</label>
            <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="auto-generated if empty" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none h-24" required />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price (GHS) *</label>
            <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Unit *</label>
            <select value={unit} onChange={(e) => setUnit(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
              <option value="piece">Piece</option>
              <option value="yard">Yard</option>
              <option value="item">Item</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select value={category_id} onChange={(e) => setCategoryId(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none">
              {categories.filter(c => c.id !== 'all').map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Colours (comma separated)</label>
          <input type="text" value={colours} onChange={(e) => setColours(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-500 outline-none" placeholder="e.g., Red, Blue, Gold" />
        </div>

        <div className="flex items-center gap-2">
          <input type="checkbox" id="in_stock" checked={in_stock} onChange={(e) => setInStock(e.target.checked)} className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500" />
          <label htmlFor="in_stock" className="text-sm font-medium text-gray-700">In Stock</label>
        </div>

        <div className="flex gap-3 pt-4 border-t border-gray-100">
          <button type="submit" className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-2.5 px-6 rounded-lg transition-colors">
            {isEditing ? 'Save Changes' : 'Add Product'}
          </button>
          <button type="button" onClick={() => navigate('/admin/dashboard')} className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2.5 px-6 rounded-lg transition-colors">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}