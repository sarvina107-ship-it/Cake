'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/context/CartContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Calendar, Clock, Sparkles, Cake } from 'lucide-react';

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    discount,
    discountCode,
    applyDiscountCode,
    deliveryFee,
    total
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliverySlot, setDeliverySlot] = useState('10:00 AM - 01:00 PM');

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputCode.trim()) {
      applyDiscountCode(inputCode);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="font-serif text-3xl font-bold text-[#2C1A1D]">Your Shopping Cart is Empty</h1>
        <p className="text-sm text-[#5C4A4E] max-w-md mx-auto">
          It looks like you haven't added any artisan cakes, fresh pastries, or specialty drinks yet!
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            href="/catalog"
            className="bg-[#D87093] hover:bg-[#B85B7C] text-white px-8 py-3.5 rounded-full text-xs font-bold transition-all shadow-md"
          >
            Explore Menu Catalog
          </Link>
          <Link
            href="/custom-cake"
            className="bg-white hover:bg-[#F8E8EE] text-[#2C1A1D] border border-[#EFE6DD] px-8 py-3.5 rounded-full text-xs font-bold transition-all"
          >
            Build Custom Cake
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <div className="flex items-center justify-between border-b border-[#F2E8DC] pb-4">
        <div>
          <h1 className="font-serif text-3xl font-bold text-[#2C1A1D]">Your Shopping Bag</h1>
          <p className="text-xs text-[#8C7A7E] mt-1">
            Review your artisan selections and schedule delivery
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-[#8C7A7E] hover:text-red-500 font-semibold transition-colors"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Cart Items List */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 sm:p-6 rounded-3xl border border-[#EFE6DD] shadow-sm flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
            >
              {/* Thumbnail */}
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden bg-[#FAF6F0] shrink-0">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title & Options */}
              <div className="flex-1 space-y-1 text-center sm:text-left">
                <h3 className="font-serif font-bold text-base text-[#2C1A1D]">
                  {item.product.name}
                </h3>

                {item.selectedSize && (
                  <p className="text-xs text-[#8C7A7E]">Size: {item.selectedSize}</p>
                )}
                {item.selectedMilk && (
                  <p className="text-xs text-[#8C7A7E]">Milk: {item.selectedMilk}</p>
                )}
                {item.customText && (
                  <p className="text-xs text-[#D87093] font-medium">
                    Note: "{item.customText}"
                  </p>
                )}
                {item.isCustomCake && item.customDetails && (
                  <div className="text-[11px] text-[#5C4A4E] bg-[#FAF6F0] p-2 rounded-xl border border-[#EFE6DD] space-y-0.5 mt-1">
                    <p>Sponge: {item.customDetails.sponge} | Filling: {item.customDetails.filling}</p>
                    <p>Frosting: {item.customDetails.frosting}</p>
                  </div>
                )}
              </div>

              {/* Quantity Controls & Unit Total */}
              <div className="flex items-center gap-6">
                <div className="flex items-center border border-[#EFE6DD] rounded-full bg-[#FAF6F0] p-1">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-7 h-7 rounded-full bg-white text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#2C1A1D]">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-7 h-7 rounded-full bg-white text-[#2C1A1D] flex items-center justify-center hover:bg-[#F8E8EE] transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-right min-w-[70px]">
                  <span className="font-serif font-bold text-lg text-[#2C1A1D] block">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-2 text-[#8C7A7E] hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* Preferred Delivery Slot Box */}
          <div className="bg-[#FFF8EA] p-6 rounded-3xl border border-[#F2E8DC] space-y-4">
            <h3 className="font-serif font-bold text-base text-[#2C1A1D] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#D87093]" />
              Schedule Delivery or Pickup Date & Time
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">
                  Delivery Date:
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white rounded-xl text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2C1A1D] mb-1">
                  Time Window:
                </label>
                <select
                  value={deliverySlot}
                  onChange={(e) => setDeliverySlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white rounded-xl text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
                >
                  <option>09:00 AM - 12:00 PM (Morning Slot)</option>
                  <option>12:00 PM - 03:00 PM (Afternoon Slot)</option>
                  <option>03:00 PM - 06:00 PM (Evening Slot)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-4 sticky top-28 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EFE6DD] pastel-shadow space-y-6">
            <h3 className="font-serif font-bold text-xl text-[#2C1A1D]">Order Summary</h3>

            {/* Promo Code Input Form */}
            <form onSubmit={handleApplyCode} className="space-y-2">
              <label className="block text-xs font-semibold text-[#2C1A1D]">
                Have a Promo Code? (Try <span className="text-[#D87093]">SWEET10</span>)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#8C7A7E]" />
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={inputCode}
                    onChange={(e) => setInputCode(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] uppercase text-[#2C1A1D]"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-[#2C1A1D] hover:bg-[#3E2723] text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
                >
                  Apply
                </button>
              </div>
              {discountCode && (
                <p className="text-[11px] text-emerald-600 font-bold">
                  Code "{discountCode}" active!
                </p>
              )}
            </form>

            {/* Math Breakdown */}
            <div className="space-y-3 text-xs text-[#5C4A4E] pt-4 border-t border-[#F2E8DC]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-serif font-bold text-[#2C1A1D]">${subtotal.toFixed(2)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Discount ({discountCode})</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Refrigerated Delivery</span>
                <span>{deliveryFee === 0 ? <span className="text-emerald-600 font-bold">FREE</span> : `$${deliveryFee.toFixed(2)}`}</span>
              </div>

              <div className="pt-3 border-t border-[#F2E8DC] flex justify-between items-baseline font-serif">
                <span className="text-lg font-bold text-[#2C1A1D]">Estimated Total:</span>
                <span className="text-2xl font-bold text-[#D87093]">${total.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#D87093]/20 transition-all hover:scale-105"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="text-center text-[10px] text-[#8C7A7E] space-y-1">
              <p>🔒 256-Bit SSL Encrypted Express Checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
