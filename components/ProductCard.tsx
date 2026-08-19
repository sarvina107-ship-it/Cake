'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { Heart, Star, ShoppingBag, Eye, Clock, Check } from 'lucide-react';
import { QuickViewModal } from './QuickViewModal';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const isFavorite = isInWishlist(product.id);

  return (
    <>
      <article className="group bg-white rounded-3xl overflow-hidden border border-[#EFE6DD] pastel-shadow-hover flex flex-col h-full relative">
        {/* Image & Badges Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-[#FAF6F0]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Top Badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
            {product.bestseller && (
              <span className="bg-[#D87093] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                Bestseller
              </span>
            )}
            {product.dietary.map((tag) => (
              <span
                key={tag}
                className="bg-[#2C1A1D]/80 backdrop-blur-md text-white text-[10px] font-medium uppercase tracking-wider px-2 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Favorite Heart Button */}
          <button
            onClick={() => toggleWishlist(product.id)}
            className={`absolute top-3 right-3 p-2.5 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${
              isFavorite
                ? 'bg-[#D87093] text-white shadow-md'
                : 'bg-white/80 text-[#2C1A1D] hover:bg-white hover:text-[#D87093]'
            }`}
            aria-label={isFavorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* Quick View Hover Button */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 flex gap-2 z-10">
            <button
              onClick={() => setIsQuickViewOpen(true)}
              className="flex-1 bg-white/90 hover:bg-white backdrop-blur-md text-[#2C1A1D] py-2 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 shadow transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-[#D87093]" />
              Quick View
            </button>
          </div>
        </div>

        {/* Content Details */}
        <div className="p-5 flex flex-col flex-1">
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-[#8C7A7E] mb-1.5">
            <span className="uppercase tracking-wider font-semibold text-[11px] text-[#D87093]">
              {product.category}
            </span>
            <div className="flex items-center gap-1 bg-[#FFF8EA] px-2 py-0.5 rounded-md border border-[#F2E8DC]">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-bold text-[#2C1A1D]">{product.rating}</span>
              <span className="text-[10px] text-[#8C7A7E]">({product.reviewsCount})</span>
            </div>
          </div>

          {/* Product Title */}
          <h3 className="font-serif text-lg font-bold text-[#2C1A1D] mb-1.5 leading-snug line-clamp-1 group-hover:text-[#D87093] transition-colors">
            <Link href={`/product/${product.id}`}>{product.name}</Link>
          </h3>

          {/* Short description */}
          <p className="text-xs text-[#5C4A4E] leading-relaxed line-clamp-2 mb-4 flex-1">
            {product.description}
          </p>

          {/* Footer Card Row: Price & Add to Cart */}
          <div className="flex items-center justify-between pt-3 border-t border-[#F2E8DC] mt-auto">
            <div>
              <span className="text-xs text-[#8C7A7E] block leading-none">Price</span>
              <span className="font-serif text-xl font-bold text-[#2C1A1D]">
                ${product.price.toFixed(2)}
              </span>
            </div>

            <button
              onClick={() => addToCart(product)}
              className="bg-[#F8E8EE] hover:bg-[#D87093] text-[#2C1A1D] hover:text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all duration-300 border border-[#D87093]/30 shadow-sm"
              aria-label={`Add ${product.name} to shopping cart for $${product.price.toFixed(2)}`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </article>

      {/* Quick View Modal */}
      {isQuickViewOpen && (
        <QuickViewModal product={product} onClose={() => setIsQuickViewOpen(false)} />
      )}
    </>
  );
};
