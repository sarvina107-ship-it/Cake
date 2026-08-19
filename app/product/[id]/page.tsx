'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { PRODUCTS, Product } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { useCart } from '@/context/CartContext';
import { Star, Heart, ShoppingBag, ArrowLeft, ShieldCheck, Clock, Award, Plus, Minus, Check, Sparkles, MessageSquare } from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();

  const productId = params?.id as string;
  const product = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.availableSizes?.[0] || '');
  const [selectedMilk, setSelectedMilk] = useState(
    product.category === 'coffee' || product.category === 'tea' ? 'Whole Grass-fed Milk' : ''
  );
  const [customText, setCustomText] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'ingredients' | 'reviews'>('details');

  const isFavorite = isInWishlist(product.id);

  // Recommendations (3 other products from same or related category)
  const recommendations = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity, {
      size: selectedSize,
      milk: selectedMilk,
      customText: customText
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C4A4E] hover:text-[#D87093] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Bakery Catalog</span>
      </button>

      {/* Main Grid: Left Image, Right Customization */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Big Image Display */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-[4/3] rounded-[2.5rem] overflow-hidden bg-[#FAF6F0] border-4 border-white shadow-xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
            {product.bestseller && (
              <span className="absolute top-4 left-4 bg-[#D87093] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md z-10">
                Signature Bestseller
              </span>
            )}
          </div>

          {/* Quick guarantees */}
          <div className="grid grid-cols-3 gap-3 pt-2 text-center text-[11px] text-[#5C4A4E]">
            <div className="bg-white p-3 rounded-2xl border border-[#EFE6DD] flex flex-col items-center gap-1">
              <Clock className="w-4 h-4 text-[#D87093]" />
              <span>{product.prepTime || 'Baked Daily'}</span>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-[#EFE6DD] flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>100% Organic</span>
            </div>
            <div className="bg-white p-3 rounded-2xl border border-[#EFE6DD] flex flex-col items-center gap-1">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Artisanal Quality</span>
            </div>
          </div>
        </div>

        {/* Right Column: Customization Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="text-xs font-bold text-[#D87093] uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1 bg-[#FFF8EA] px-3 py-1 rounded-full border border-[#F2E8DC]">
                <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                <span className="font-bold text-xs text-[#2C1A1D]">{product.rating}</span>
                <span className="text-xs text-[#8C7A7E]">({product.reviewsCount} reviews)</span>
              </div>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D] leading-tight">
              {product.name}
            </h1>

            <div className="mt-3 flex items-baseline gap-3">
              <span className="font-serif text-3xl font-bold text-[#D87093]">
                ${(product.price * quantity).toFixed(2)}
              </span>
              {quantity > 1 && (
                <span className="text-xs text-[#8C7A7E]">
                  (${product.price.toFixed(2)} each)
                </span>
              )}
            </div>
          </div>

          <p className="text-sm text-[#5C4A4E] leading-relaxed">
            {product.description}
          </p>

          {/* Portion/Size Options */}
          {product.availableSizes && product.availableSizes.length > 0 && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2C1A1D] uppercase tracking-wider">
                Select Size / Portions:
              </label>
              <div className="flex flex-wrap gap-2.5">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 rounded-2xl text-xs font-semibold border transition-all ${
                      selectedSize === size
                        ? 'border-[#D87093] bg-[#F8E8EE] text-[#D87093] shadow-sm'
                        : 'border-[#EFE6DD] bg-white text-[#5C4A4E] hover:border-[#D87093]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Milk Options for Drinks */}
          {(product.category === 'coffee' || product.category === 'tea') && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#2C1A1D] uppercase tracking-wider">
                Milk & Base Option:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {['Whole Grass-fed Milk', 'Organic Oat Milk (+$0.75)', 'Almond Milk (+$0.75)', 'Coconut Milk'].map((milk) => (
                  <button
                    key={milk}
                    type="button"
                    onClick={() => setSelectedMilk(milk)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border text-left transition-all ${
                      selectedMilk === milk
                        ? 'border-[#D87093] bg-[#F8E8EE] text-[#D87093] font-bold'
                        : 'border-[#EFE6DD] bg-white text-[#5C4A4E]'
                    }`}
                  >
                    {milk}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom Cake Chocolate Inscription */}
          {product.category === 'cakes' && (
            <div className="space-y-2 bg-[#FFF8EA] p-4 rounded-2xl border border-[#F2E8DC]">
              <label className="block text-xs font-bold text-[#2C1A1D] uppercase tracking-wider">
                Personalized Chocolate Inscription:
              </label>
              <input
                type="text"
                maxLength={45}
                placeholder='e.g., "Happy Birthday Sarah!"'
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white rounded-xl text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
              />
              <p className="text-[10px] text-[#8C7A7E]">Hand-piped on a white chocolate plaque at no extra charge.</p>
            </div>
          )}

          {/* Quantity & Add to Cart Controls */}
          <div className="pt-4 border-t border-[#F2E8DC] flex items-center gap-4 flex-wrap">
            <div className="flex items-center border border-[#EFE6DD] rounded-full bg-white p-1 shadow-sm">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 rounded-full bg-[#FAF6F0] text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold text-[#2C1A1D]">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 rounded-full bg-[#FAF6F0] text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#D87093] hover:bg-[#B85B7C] text-white py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#D87093]/20 transition-all hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Add to Cart • ${(product.price * quantity).toFixed(2)}</span>
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-4 rounded-full border border-[#EFE6DD] transition-colors ${
                isFavorite ? 'bg-[#D87093] text-white' : 'bg-white text-[#2C1A1D] hover:bg-[#F8E8EE]'
              }`}
              aria-label="Save to Wishlist"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Section (Details, Ingredients, Reviews) */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE6DD] shadow-sm">
        <div className="flex border-b border-[#F2E8DC] gap-6 mb-6">
          {[
            { id: 'details', label: 'Product Details' },
            { id: 'ingredients', label: 'Ingredients & Allergens' },
            { id: 'reviews', label: `Reviews (${product.reviewsCount})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-3 text-sm font-bold transition-all relative ${
                activeTab === tab.id
                  ? 'text-[#D87093]'
                  : 'text-[#8C7A7E] hover:text-[#2C1A1D]'
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D87093] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {activeTab === 'details' && (
          <div className="space-y-4 text-xs text-[#5C4A4E] leading-relaxed max-w-3xl">
            <p>
              Crafted in our NYC flagship pastry studio using traditional French techniques. Every order is prepared freshly prior to dispatch to preserve moist texture and aromatic delicate floral notes.
            </p>
            {product.calories && (
              <p className="font-semibold text-[#2C1A1D]">
                Nutritional Energy: ~{product.calories} kcal per serving.
              </p>
            )}
          </div>
        )}

        {activeTab === 'ingredients' && (
          <div className="space-y-4 text-xs text-[#5C4A4E]">
            <h4 className="font-bold text-[#2C1A1D] uppercase tracking-wider">Natural Ingredients:</h4>
            <div className="flex flex-wrap gap-2">
              {product.ingredients?.map((ing) => (
                <span key={ing} className="bg-[#FAF6F0] px-3 py-1.5 rounded-xl border border-[#EFE6DD] text-[#2C1A1D] font-medium">
                  {ing}
                </span>
              )) || <span>Organic Wheat Flour, Pure Butter, Eggs, Natural Vanilla</span>}
            </div>
            <p className="text-[11px] text-[#8C7A7E] pt-2">
              Allergen Note: Contains Dairy & Gluten (Unless marked Gluten-Free/Vegan tag). Processed in a kitchen that handles tree nuts.
            </p>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="space-y-4">
            <div className="flex items-center gap-4 bg-[#FAF6F0] p-4 rounded-2xl border border-[#EFE6DD] max-w-sm">
              <span className="font-serif text-3xl font-bold text-[#2C1A1D]">{product.rating}</span>
              <div>
                <div className="flex text-[#D4AF37] gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs text-[#8C7A7E]">Based on {product.reviewsCount} verified purchases</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Recommended Products */}
      <div className="space-y-6 pt-6">
        <h2 className="font-serif text-2xl font-bold text-[#2C1A1D]">Pairs Perfectly With</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendations.map((rec) => (
            <ProductCard key={rec.id} product={rec} />
          ))}
        </div>
      </div>
    </div>
  );
}
