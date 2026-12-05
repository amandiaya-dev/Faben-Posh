import { MapPin, Phone, MessageCircle } from 'lucide-react';

export default function LocationFeature() {
  return (
    <section id="location" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Visit Our Store</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Come feel the texture of our premium fabrics in person, or reach out to us directly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-start bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          
          {/* Google Map Embed */}
          <div className="rounded-xl overflow-hidden shadow-md border border-gray-200 h-80 w-full">
            <iframe
              title="Faben Posh Ventures Location"
              src="https://maps.google.com/maps?q=Bortianor,Accra,Ghana&z=14&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Address & Contact Info */}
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
              <MapPin className="w-4 h-4" />
              Get Directions
            </a>

            <div className="pt-4 border-t border-gray-100 space-y-3">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Contact Us</h4>
              
              {/* WhatsApp Link */}
              <a 
                href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PRIMARY}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-gray-700 hover:text-green-600 transition-colors text-sm font-medium group"
              >
                <div className="bg-green-100 p-2 rounded-full group-hover:bg-green-200 transition-colors">
                  <MessageCircle className="w-4 h-4 text-green-600" />
                </div>
                <span>WhatsApp: {import.meta.env.VITE_WHATSAPP_PRIMARY}</span>
              </a>
              
              {/* Hotline Link */}
              <a 
                href={`tel:${import.meta.env.VITE_WHATSAPP_BACKUP}`}
                className="flex items-center gap-3 text-gray-700 hover:text-blue-600 transition-colors text-sm font-medium group"
              >
                <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
                  <Phone className="w-4 h-4 text-blue-600" />
                </div>
                <span>Hotline: {import.meta.env.VITE_WHATSAPP_BACKUP}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}