import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { generateWhatsAppLink } from '../lib/whatsapp';
import { useState } from 'react';
import { useProducts } from '../context/useProducts';

export default function ProductDetail() {
  const { slug } = useParams();
  const { getProductBySlug } = useProducts();
  const product = getProductBySlug(slug || '');
  const [imageLoaded, setImageLoaded] = useState(false);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900">Product not found</h2>
        <Link to="/shop" className="text-brand-600 hover:underline mt-4 inline-block font-medium">
          Return to Shop
        </Link>
      </div>
    );
  }

  const waLink = generateWhatsAppLink(product.name, product.price, product.unit, product.slug);
  const PLACEHOLDER = "https://placehold.co/800x800/f2e8e5/d35400?text=Photo+Coming+Soon";

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <Link to="/shop" className="inline-flex items-center text-gray-600 hover:text-brand-600 mb-6 font-medium">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <div className="aspect-square rounded-xl overflow-hidden bg-gray-100 img-container">
            <img
              src={product.image}
              alt={product.name}
              onLoad={() => setImageLoaded(true)}
              onError={(e) => {
                e.currentTarget.src = PLACEHOLDER;
                setImageLoaded(true);
              }}
              className={`w-full h-full object-cover product-img ${imageLoaded ? 'loaded' : ''}`}
            />
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-3xl font-bold text-brand-600 mb-6">
            GHS {product.price} <span className="text-lg font-normal text-gray-500">per {product.unit}</span>
          </p>

          <div className="prose prose-gray mb-8 text-gray-600 leading-relaxed">
            <p>{product.description}</p>
          </div>

          <div className="space-y-4 mb-8 bg-gray-50 p-6 rounded-xl border border-gray-100">
            {product.colours && product.colours.length > 0 && (
              <div>
                <span className="font-semibold text-gray-900">Available Colours: </span>
                <span className="text-gray-600">{product.colours.join(', ')}</span>
              </div>
            )}
            <div>
              <span className={`font-semibold flex items-center gap-2 ${product.in_stock ? 'text-green-600' : 'text-red-600'}`}>
                {product.in_stock ? '✓ In Stock' : '✗ Sold Out'}
              </span>
            </div>
          </div>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg transition-colors text-lg w-full md:w-auto"
          >
            <MessageCircle className="w-5 h-5" />
            {product.in_stock ? "Order on WhatsApp" : "Inquire about Restock"}
          </a>

          <p className="text-sm text-gray-500 mt-4 italic">
            Tap the button above to send us a pre-filled message. We will confirm availability and arrange payment (MoMo, Bank, or Cash) and delivery.
          </p>
        </div>
      </div>
    </div>
  );
}