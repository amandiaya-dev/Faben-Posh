import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'

export default function Shop() {
  const { products, loading } = useProducts()
  if (loading) return <div className="p-10 text-center">Loading shop...</div>
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Authentic Fabrics</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Link to={`/product/${product.id}`} key={product.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
            <img src={product.image_url} alt={product.name} className="w-full h-64 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{product.name}</h3>
              <p className="text-brand-600 font-bold mt-2">GHS {product.price} / {product.unit}</p>
              {!product.in_stock && <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded mt-2 inline-block">Sold Out</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}