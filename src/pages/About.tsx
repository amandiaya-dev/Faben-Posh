import { Link } from 'react-router-dom';
import { MapPin, Phone, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Hero */}
      <div className="text-center mb-12">
        <img src="/logo.jpeg" alt="Faben Posh Ventures" className="h-24 w-auto mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Faben Posh Ventures</h1>
        <p className="text-xl text-brand-600 italic max-w-2xl mx-auto">
          "Home of quality and affordable African print and many more."
        </p>
      </div>

      {/* Our Story */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-10">
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Award className="w-6 h-6 text-brand-500" /> Our Story
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Welcome to Faben Posh Ventures! We are a proudly Ghanaian business dedicated to bringing you the finest selection of authentic African fabrics and ready-made fashion. 
        </p>
        <p className="text-gray-600 leading-relaxed">
          Whether you are looking for vibrant Ankara prints for a casual outing, majestic Kente for a traditional ceremony, or elegant custom-tailored outfits, we have something for everyone. We believe that everyone deserves to look and feel posh without breaking the bank, which is why we focus on quality and affordability.
        </p>
      </div>

      {/* Visit Us / Contact Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand-500" /> Visit Our Store
          </h3>
          <p className="text-gray-600 mb-2">Come feel the texture of our premium fabrics in person.</p>
          <p className="font-semibold text-gray-900">Bortianor, Accra, Ghana</p>
          <p className="text-sm text-gray-500 mt-1">Mon - Sat: 8:00 AM - 6:00 PM</p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Phone className="w-5 h-5 text-brand-500" /> Get in Touch
          </h3>
          <p className="text-gray-600 mb-4">Have questions or need a custom order? Reach out to us!</p>
          <div className="flex gap-4">
            {/* Facebook SVG */}
            <a href="https://facebook.com/fabenposhfabrics" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 hover:underline">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
              </svg>
              Facebook
            </a>
            
            {/* Instagram SVG */}
            <a href="https://instagram.com/faben_posh_fabric" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-pink-600 hover:underline">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
              </svg>
              Instagram
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mt-12">
        <Link to="/shop" className="inline-block bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-lg transition-colors">
          Shop Our Collection
        </Link>
      </div>
    </div>
  );
}