'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { X, Star, ShoppingBag, Heart, Check, Plus, Minus, ArrowRight } from 'lucide-react';

interface QuickViewModalProps {
  product: Product;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.availableSizes?.[0] || '');
  const [selectedMilk, setSelectedMilk] = useState(product.category === 'coffee' || product.category === 'tea' ? 'Whole Milk' : '');
  const [customText, setCustomText] = useState('');

  const isFavorite = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      size: selectedSize,
      milk: selectedMilk,
      customText: customText
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#EFE6DD] relative flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF6F0] hover:bg-[#F8E8EE] text-[#2C1A1D] flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Product Image Side */}
        <div className="md:w-1/2 relative bg-[#FAF6F0] min-h-[260px] md:min-h-[400px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
          />
          <div className="absolute top-4 left-4 flex flex-col gap-1 z-10">
            {product.bestseller && (
              <span className="bg-[#D87093] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Bestseller
              </span>
            )}
          </div>
        </div>

        {/* Details Side */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-2 text-xs text-[#D87093] font-semibold uppercase tracking-wider mb-1">
            <span>{product.category}</span>
            <span>•</span>
            <div className="flex items-center gap-1 text-[#2C1A1D]">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-bold">{product.rating}</span>
            </div>
          </div>

          <h2 className="font-serif text-2xl font-bold text-[#2C1A1D] mb-2 leading-tight">
            {product.name}
          </h2>

          <div className="text-2xl font-serif font-bold text-[#D87093] mb-4">
            ${(product.price * quantity).toFixed(2)}
          </div>

          <p className="text-xs text-[#5C4A4E] leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Sizing options if available */}
          {product.availableSizes && product.availableSizes.length > 0 && (
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#2C1A1D] uppercase tracking-wider mb-2">
                Select Portion / Size:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      selectedSize === size
                        ? 'border-[#D87093] bg-[#F8E8EE] text-[#D87093] font-bold'
                        : 'border-[#EFE6DD] text-[#5C4A4E] hover:border-[#D87093]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Milk selection for drinks */}
          {(product.category === 'coffee' || product.category === 'tea') && (
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#2C1A1D] uppercase tracking-wider mb-2">
                Choice of Milk / Base:
              </label>
              <select
                value={selectedMilk}
                onChange={(e) => setSelectedMilk(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
              >
                <option value="Whole Milk">Whole Grass-Fed Milk</option>
                <option value="Oat Milk">Organic Oat Milk (+$0.75)</option>
                <option value="Almond Milk">Californian Almond Milk (+$0.75)</option>
                <option value="Skim Milk">Skim Milk</option>
              </select>
            </div>
          )}

          {/* Custom inscription for cakes */}
          {product.category === 'cakes' && (
            <div className="mb-4">
              <label className="block text-xs font-semibold text-[#2C1A1D] uppercase tracking-wider mb-1.5">
                Custom Chocolate Plaque Note (Optional):
              </label>
              <input
                type="text"
                maxLength={40}
                placeholder='e.g. "Happy 30th Birthday Emma! 🎉"'
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-3 py-2 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
              />
            </div>
          )}

          {/* Quantity selector & Add to cart */}
          <div className="mt-auto pt-4 border-t border-[#F2E8DC] flex items-center gap-3">
            <div className="flex items-center border border-[#EFE6DD] rounded-full bg-[#FAF6F0] p-1">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-full bg-white text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-xs font-bold text-[#2C1A1D]">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-7 h-7 rounded-full bg-white text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#D87093] hover:bg-[#B85B7C] text-white py-3 rounded-full text-xs font-bold flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              Add to Cart • ${(product.price * quantity).toFixed(2)}
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 rounded-full border border-[#EFE6DD] transition-colors ${
                isFavorite ? 'bg-[#D87093] text-white' : 'bg-[#FAF6F0] text-[#2C1A1D] hover:bg-[#F8E8EE]'
              }`}
              aria-label="Toggle Wishlist"
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Full detail page link */}
          <Link
            href={`/product/${product.id}`}
            onClick={onClose}
            className="text-center text-xs text-[#D87093] font-medium hover:underline mt-3 flex items-center justify-center gap-1"
          >
            <span>View Full Product Details & Ingredients</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
