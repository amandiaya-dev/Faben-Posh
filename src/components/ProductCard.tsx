import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import type { Product } from '../types';
import { generateWhatsAppLink } from '../lib/whatsapp';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const waLink = generateWhatsAppLink(product.name, product.price, product.unit, product.slug);
  const PLACEHOLDER = "https://placehold.co/400x400/f2e8e5/d35400?text=Photo+Coming+Soon";

  return (
    <div className="product-card bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300">
      <Link to={`/product/${product.slug}`} className="block aspect-square img-container">
        <img
          src={product.image}
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.currentTarget.src = PLACEHOLDER;
            setImageLoaded(true);
          }}
          className={`w-full h-full object-cover product-img ${imageLoaded ? 'loaded' : ''}`}
          loading="lazy"
          decoding="async"
        />
      </Link>
      <div className="p-5">
        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="font-semibold text-gray-900 mb-2 min-h-[3rem] line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-brand-600 font-bold text-xl mb-4">
          GHS {product.price} <span className="text-sm font-normal text-gray-500">/ {product.unit}</span>
        </p>
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-5 h-5" />
          Buy on WhatsApp
        </a>
      </div>
    </div>
  );
}