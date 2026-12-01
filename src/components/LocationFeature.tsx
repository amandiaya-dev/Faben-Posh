import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';

export default function LocationFeature() {
  const location = import.meta.env.VITE_STORE_LOCATION || 'Bortianor, Accra, Ghana';
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.5!2d-0.3!3d5.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sBortianor!5e0!3m2!1sen!2sgh!4v1690000000000!5m2!1sen!2sgh";

  return (
    <section id="location" className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Visit Our Store</h2>
          <p className="mt-2 text-gray-600">Feel the texture of our premium fabrics in person.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-start">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-brand-100 p-3 rounded-full text-brand-600 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">Address</h3>
                <p className="text-gray-600 mt-1">{location}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-brand-100 p-3 rounded-full text-brand-600 shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg">Opening Hours</h3>
                <p className="text-gray-600 mt-1">Mon - Sat: 8:00 AM - 6:00 PM<br />Sun: 12:00 PM - 5:00 PM</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
            <div className="bg-brand-100 p-3 rounded-full text-brand-600 shrink-0">
           <Phone className="w-6 h-6" />
              </div>
            <div>
         <h3 className="font-semibold text-gray-900 text-lg">Contact Us</h3>
                   <div className="mt-2 space-y-2">
            {/* WhatsApp Link */}
            <a 
              href={`https://wa.me/${import.meta.env.VITE_WHATSAPP_PRIMARY}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors text-sm font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {import.meta.env.VITE_WHATSAPP_PRIMARY}</span>
            </a>
            
            {/* Hotline Link */}
            <a 
              href={`tel:${import.meta.env.VITE_WHATSAPP_BACKUP}`}
              className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium"
            >
              <Phone className="w-4 h-4" />
              <span>Hotline: {import.meta.env.VITE_WHATSAPP_BACKUP}</span>
            </a>
          </div>
    </div>

  </div>
</div>
          <div className="rounded-xl overflow-hidden shadow-sm border border-gray-200 h-80 md:h-[400px] w-full bg-gray-200">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}