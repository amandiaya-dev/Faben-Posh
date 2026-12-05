import { useParams, Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import { generateWhatsAppLink } from '../lib/whatsapp'

export default function ProductDetail() {
  const { id } = useParams()
  const { products } = useProducts()
  const product = products.find(p => p.id === id)
  if (!product) return <div className="p-10 text-center">Product not found. <Link to="/shop" className="text-brand-600">Back to Shop</Link></div>

  // ✅ correct 4-argument call
  const whatsappLink = generateWhatsAppLink(product.name, product.price, product.unit, product.id)

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <Link to="/shop" className="text-brand-600 mb-6 inline-block">← Back to Shop</Link>
      <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-xl shadow-sm">
        <img src={product.image_url} alt={product.name} className="w-full h-96 object-cover rounded-lg" />
        <div>
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-2xl text-brand-600 font-bold mb-4">GHS {product.price} / {product.unit}</p>
          <p className="text-gray-600 mb-6">{product.description}</p>
          {product.in_stock ? (
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg transition-colors">Buy on WhatsApp</a>
          ) : (
            <div className="bg-red-100 text-red-700 px-6 py-3 rounded-lg font-bold">Currently Sold Out</div>
          )}
        </div>
      </div>
    </div>
  )
}