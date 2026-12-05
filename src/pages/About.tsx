import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header with Logo */}
      <div className="text-center mb-12">
        <img src="/logo.jpeg" alt="Faben Posh Ventures" className="h-24 w-auto mx-auto mb-6 bg-white p-2 rounded-lg shadow-sm" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">About Faben Posh Ventures</h1>
        <p className="text-xl text-brand-600 italic font-medium">"Home of quality and affordable African print and many more."</p>
      </div>

      {/* Story Section */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Story</h2>
        <p className="text-gray-600 text-lg leading-relaxed mb-4">
          Faben Posh Ventures is dedicated to providing the highest quality African prints, Kente, and custom-tailored wear. 
          We believe that everyone deserves to look and feel their best, which is why we source only the most vibrant and durable fabrics from the best manufacturers.
        </p>
        <p className="text-gray-600 text-lg leading-relaxed">
          Whether you are preparing for a wedding, a festival, or just want to add a touch of African elegance to your everyday wardrobe, we have the perfect fabric for you. Visit our store in Bortianor, Accra, to experience our premium fabrics firsthand.
        </p>
      </div>

      {/* Location & Contact Section */}
      <div className="grid md:grid-cols-2 gap-8 items-start bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        {/* Map */}
        <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-80 w-full">
          <iframe
            title="Faben Posh Ventures Location"
            src="https://maps.google.com/maps?q=Bortianor,Accra,Ghana&z=14&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Contact Info */}
        <div className="space-y-6 py-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Find Us</h3>
            <p className="text-gray-600 flex items-start gap-3 text-base">
              <MapPin className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" />
              <span>Bortianor, Accra, Ghana</span>
            </p>
            <p className="text-sm text-gray-500 mt-1 ml-8">Mon - Sat: 8:00 AM - 6:00 PM</p>
          </div>

          <a
            href="https://maps.google.com/maps?q=Bortianor,Accra,Ghana"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors shadow-sm"
          >
            <MapPin className="w-4 h-4" /> Get Directions
          </a>

          <div className="pt-4 border-t border-gray-100 space-y-3">
            <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Contact Us</h4>
            <a href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PRIMARY}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors text-sm font-medium group">
              <div className="bg-green-100 p-2 rounded-full group-hover:bg-green-200 transition-colors"><MessageCircle className="w-4 h-4 text-green-600" /></div>
              <span>WhatsApp: {import.meta.env.VITE_WHATSAPP_PRIMARY}</span>
            </a>
            <a href={`tel:${import.meta.env.VITE_WHATSAPP_BACKUP}`} className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium group">
              <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors"><Phone className="w-4 h-4 text-blue-600" /></div>
              <span>Hotline: {import.meta.env.VITE_WHATSAPP_BACKUP}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}