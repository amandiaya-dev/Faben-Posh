import { Link } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'

export default function Home() {
  const { products } = useProducts()
  const featured = products.slice(0, 4)

  return (
    <div>
      {/* Hero Section - Your requested code */}
      <section 
        id="home" 
        className="relative w-full min-h-[80vh] flex items-end justify-center pb-12 overflow-hidden bg-black"
      >
        {/* ✅ object-cover + object-top fills screen without black bars */}
        <img
          src="/hero.jpeg"
          alt="Faben Posh Ventures Background"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        
        {/* Dark gradient ONLY behind text for readability */}
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none"></div>
        
        {/* Content anchored to bottom, safely below logo area */}
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center">
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-white mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            &ldquo;HOME OF QUALITY AND AFFORDABLE AFRICAN PRINTS AND MANY MORE&rdquo;
          </p>
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-white mb-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-relaxed">
            Premium Kente, GTP, Ankara, and custom-tailored wear available in our stores.
          </p>
        </div>
      </section>

      {/* CTA Button Bridge */}
      <div className="bg-white py-8 px-4 text-center border-b border-gray-100">
        <Link to="/shop" className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-12 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5">
          Browse Collection
        </Link>
        <p className="mt-3 text-sm text-gray-500">Explore our full range of premium fabrics</p>
      </div>

      {/* Featured Products Section */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Authentic Fabrics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <Link to={`/product/${product.id}`} key={product.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
              <img src={product.image_url} alt={product.name} className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="font-bold">{product.name}</h3>
                <p className="text-brand-600 font-bold">GHS {product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}