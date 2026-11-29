import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LocationFeature from '../components/LocationFeature';
import { useProducts } from '../context/useProducts';

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.in_stock).slice(0, 4);

   return (
    <div>
               {/* Hero Section with Custom Background */}
      <section id="home" className="relative min-h-[80vh] flex items-center justify-center text-white overflow-hidden">
        
        {/* Custom Background Image */}
        <img
          src="/hero-bg.jpeg"
          alt="Faben Posh Ventures Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
  
        {/* Button Container - Positioned at Bottom Center */}
        <div className="absolute bottom-8 left-0 right-0 z-10 flex justify-center px-4">
        </div>
      </section>
      {/* CTA Button Bridge Between Hero & Products */}
      <div className="bg-white py-8 px-4 text-center border-b border-gray-100">
        <Link
          to="/shop"
          className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-12 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5"
        >
          Browse Collection
        </Link>
      </div>
      {/* Featured Products */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Our Authentic Fabrics</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <LocationFeature />
    </div>
  );
}