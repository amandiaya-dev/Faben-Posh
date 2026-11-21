import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import LocationFeature from '../components/LocationFeature';
import { useProducts } from '../context/useProducts';

export default function Home() {
  const { products } = useProducts();
  const featuredProducts = products.filter(p => p.in_stock).slice(0, 4);

  return (
    <div>
      <section id="home" className="relative bg-brand-900 text-white py-24 px-4">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: "url('https://commons.wikimedia.org/wiki/Special:FilePath/Different_designs_of_Kente.jpg?width=1200')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Faben Posh - Authentic Ghanaian Fabrics
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Premium Kente, GTP, Ankara, and custom-tailored wear. Delivered to your doorstep or available at our Bortianor store.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg"
          >
            Browse Collection
          </Link>
        </div>
      </section>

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