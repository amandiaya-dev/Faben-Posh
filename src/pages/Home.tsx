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
         {/* Hero Section - Image Branding Protected */}
      <section 
        id="home" 
        className="relative w-full min-h-[80vh] flex items-center justify-center bg-black overflow-hidden"
      >
        {/* ✅ object-contain ensures the logo/text in image is NEVER cropped on mobile */}
        <img
          src="/hero.jpeg"
          alt="Faben Posh Ventures Background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Content Container - Pushed DOWN below the baked-in logo */}
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center flex flex-col items-center mt-[45vh]">
          
          {/* Motto - Positioned BELOW image logo */}
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-white mb-4 max-w-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            &ldquo;HOME OF QUALITY AND AFFORDABLE AFRICAN PRINTS AND MANY MORE&rdquo;
          </p>

          {/* Description - Positioned BELOW motto */}
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-white mb-8 max-w-2xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-relaxed">
            Premium Kente, GTP, Ankara, and custom-tailored wear available in our stores.
          </p>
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