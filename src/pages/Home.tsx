import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LocationFeature from '../components/LocationFeature';
import { useProducts } from '../context/useProducts';

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.in_stock).slice(0, 4);

   return (
    <div>
           {/* Hero Section - Letting the Custom Image Shine */}
      <section id="home" className="relative min-h-[95vh] flex flex-col justify-end pb-20 text-white overflow-hidden">
        
        {/* Your Custom Background Image */}
        <img
          src="/hero-bg.jpeg"
          alt="Faben Posh Ventures Fabrics"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        
        {/* Subtle bottom gradient overlay ONLY where the button sits */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent pointer-events-none"></div>
        
        {/* Content positioned at the BOTTOM to avoid the logo area */}
        <div className="relative max-w-4xl mx-auto text-center px-4 z-10 w-full">
          
          {/* Removed the separate logo img and motto text entirely! 
              Your background image handles all the branding beautifully. */}
          <p className="text-xxl md:text-2xl font-medium italic mb-6 text-brand-400 drop-shadow-lg">
            "Home of quality and affordable African print and many more."
          </p>
          <p className="text-xl text-gray-200 mb-6 max-w-xl mx-auto drop-shadow-md">
            Premium Kente, GTP, Ankara, and custom-tailored wear available at our Bortianor store.
          </p>
          
          <Link
            to="/shop"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-8 rounded-lg transition-colors text-base shadow-lg border border-white/20 backdrop-blur-sm"
          >
            Browse Collection
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Items</h2>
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