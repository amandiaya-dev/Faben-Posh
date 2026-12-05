import { useState, type FormEvent, type ChangeEvent } from 'react'
import { useProducts } from '../../hooks/useProducts'
import type { Product } from '../../context/ProductContext'

interface ProductFormProps {
  productToEdit?: Product | null
  onClose?: () => void
}

export default function ProductForm({ productToEdit, onClose = () => {} }: ProductFormProps) {
  const { addProduct, updateProduct } = useProducts()
  const [name, setName] = useState(productToEdit?.name || '')
  const [description, setDescription] = useState(productToEdit?.description || '')
  const [price, setPrice] = useState(productToEdit?.price.toString() || '')
  const [unit, setUnit] = useState(productToEdit?.unit || 'Piece')
  const [category, setCategory] = useState(productToEdit?.category || '')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [inStock, setInStock] = useState(productToEdit?.in_stock ?? true)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const data = { name, description, price: parseFloat(price), unit, category, image_url: productToEdit?.image_url || '', in_stock: inStock }
    try {
      if (productToEdit) await updateProduct(productToEdit.id, data, imageFile)
      else await addProduct(data, imageFile)
      onClose()
    } catch (err) { console.error(err) } finally { setLoading(false) }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md">
      <input type="text" required value={name} onChange={(e: ChangeEvent<HTMLInputElement>) => setName(e.target.value)} placeholder="Product Name" className="w-full p-2 border rounded" />
      
      <textarea required value={description} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setDescription(e.target.value)} placeholder="Description" className="w-full p-2 border rounded" />
      
      <div className="grid grid-cols-2 gap-4">
        <input type="number" required value={price} onChange={(e: ChangeEvent<HTMLInputElement>) => setPrice(e.target.value)} placeholder="Price (GHS)" className="w-full p-2 border rounded" />
        <select value={unit} onChange={(e: ChangeEvent<HTMLSelectElement>) => setUnit(e.target.value)} className="w-full p-2 border rounded">
          <option value="Piece">Piece</option>
          <option value="Yard">Yard</option>
          <option value="Meter">Meter</option>
          <option value="Item">Item</option>
        </select>
      </div>

      {/* ✅ UPDATED: Category Dropdown with all your specific fabrics */}
      <select required value={category} onChange={(e: ChangeEvent<HTMLSelectElement>) => setCategory(e.target.value)} className="w-full p-2 border rounded bg-white">
        <option value="" disabled>Select a Category</option>
        <option value="Hitarget">Hitarget</option>
        <option value="Hillantex">Hillantex</option>
        <option value="Pro Holland">Pro Holland</option>
        <option value="Super Royal Satin">Super Royal Satin</option>
        <option value="VIP Gold">VIP Gold</option>
        <option value="ABC">ABC</option>
        <option value="GTP Adepa Premium">GTP Adepa Premium</option>
        <option value="GTP Adepa Dumas">GTP Adepa Dumas</option>
        <option value="GTP Ohemaa">GTP Ohemaa</option>
        <option value="Woodin">Woodin</option>
        <option value="Plain Woodin">Plain Woodin</option>
        <option value="Kaftan Woodin">Kaftan Woodin</option>
        <option value="Holland Vlisco">Holland Vlisco</option>
        <option value="Adire">Adire</option>
        <option value="Ashoke">Ashoke</option>
        <option value="North Kente">North Kente</option>
        <option value="Ashante Kente">Ashante Kente</option>
        <option value="Super Wax Stones">Super Wax Stones</option>
        <option value="Supreme Bazin Diamond">Supreme Bazin Diamond</option>
        <option value="Supreme Osikani">Supreme Osikani</option>
        <option value="Anningtex">Anningtex</option>
        <option value="Exclusive Obama">Exclusive Obama</option>
        <option value="President">President</option>
        <option value="Necklaces">Necklaces</option>
        <option value="Ahenema">Ahenema</option>
        <option value="Chiganvy">Chiganvy</option>
        <option value="Sonna Seersucker Gold">Sonna Seersucker Gold</option>
      </select>

      <input type="file" accept="image/*" onChange={(e: ChangeEvent<HTMLInputElement>) => setImageFile(e.target.files?.[0] || null)} className="w-full p-2 border rounded" />
      
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={inStock} onChange={(e: ChangeEvent<HTMLInputElement>) => setInStock(e.target.checked)} className="w-4 h-4" /> 
        <span>In Stock</span>
      </label>

      <div className="flex gap-4">
        <button type="submit" disabled={loading} className="bg-green-600 text-white px-6 py-2 rounded font-bold hover:bg-green-700 transition-colors">
          {loading ? 'Saving...' : 'Save Product'}
        </button>
        <button type="button" onClick={onClose} className="bg-gray-500 text-white px-6 py-2 rounded font-bold hover:bg-gray-600 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  )
}