import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

function LocationSection() {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Store</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Come feel the texture of our premium fabrics in person, or reach out to us directly.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-80 w-full">
            <iframe title="Faben Posh Ventures Location" src="https://maps.google.com/maps?q=Bortianor,Accra,Ghana&z=14&output=embed" className="w-full h-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
          <div className="space-y-6 py-4">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Find Us</h3>
              <p className="text-gray-600 flex items-start gap-3 text-base"><MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" /><span>Bortianor, Accra, Ghana</span></p>
              <p className="text-sm text-gray-500 mt-1 ml-8">Mon - Sat: 8:00 AM - 6:00 PM</p>
            </div>
            <a href="https://maps.google.com/maps?q=Bortianor,Accra,Ghana" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"><MapPin className="w-4 h-4" /> Get Directions</a>
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Contact Us</h4>
              <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PRIMARY}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors text-sm font-medium"><div className="bg-green-100 p-2 rounded-full"><MessageCircle className="w-4 h-4 text-green-600" /></div><span>WhatsApp: {import.meta.env.VITE_WHATSAPP_PRIMARY}</span></a>
              <a href={`tel:${import.meta.env.VITE_WHATSAPP_BACKUP}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium"><div className="bg-blue-100 p-2 rounded-full"><Phone className="w-4 h-4 text-blue-600" /></div><span>Hotline: {import.meta.env.VITE_WHATSAPP_BACKUP}</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { products } = useProducts();
  const featured = products.slice(0, 4);

  return (
    <div>
      <section 
        id="home" 
        className="relative w-full min-h-[80vh] flex items-end justify-center pb-12 overflow-hidden bg-black"
      >
        <img
          src="/hero.jpeg"
          alt="Faben Posh Ventures Background"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none"></div>
        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 text-center">
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold uppercase tracking-wide text-white mb-4 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            &ldquo;HOME OF QUALITY AND AFFORDABLE AFRICAN PRINTS AND MANY MORE&rdquo;
          </p>
          <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-white mb-8 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] leading-relaxed">
            Premium Kente, GTP, Ankara, and custom-tailored wear available in our stores.
          </p>
        </div>
      </section>

      <div className="bg-white py-8 px-4 text-center border-b border-gray-100">
        <Link to="/shop" className="inline-block bg-brand-500 hover:bg-brand-600 text-white font-bold py-4 px-12 rounded-lg transition-all duration-300 text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5">
          Browse Collection
        </Link>
        <p className="mt-3 text-sm text-gray-500">Explore our full range of premium fabrics</p>
      </div>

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

      <LocationSection />
    </div>
  );
}