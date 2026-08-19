'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { Heart, ArrowLeft, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const { wishlist } = useCart();

  const favoriteProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C4A4E] hover:text-[#D87093] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping Catalog</span>
      </Link>

      <div className="border-b border-[#F2E8DC] pb-4">
        <h1 className="font-serif text-3xl font-bold text-[#2C1A1D] flex items-center gap-2.5">
          <Heart className="w-7 h-7 text-[#D87093] fill-[#D87093]" />
          My Favorite Delights ({favoriteProducts.length})
        </h1>
        <p className="text-xs text-[#8C7A7E] mt-1">
          Your saved artisan cakes, pastries, and drinks
        </p>
      </div>

      {favoriteProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-[#EFE6DD] text-center space-y-4 max-w-lg mx-auto">
          <div className="w-16 h-16 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#2C1A1D]">No favorites saved yet</h2>
          <p className="text-xs text-[#5C4A4E]">
            Click the heart icon on any product card in the catalog to save your favorite cakes and drinks!
          </p>
          <Link
            href="/catalog"
            className="inline-block bg-[#D87093] hover:bg-[#B85B7C] text-white px-7 py-3 rounded-full text-xs font-bold transition-all shadow-md"
          >
            Explore Catalog
          </Link>
        </div>
      )}
    </div>
  );
}
