'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import confetti from 'canvas-confetti';
import { ShieldCheck, Lock, CreditCard, Truck, Store, ArrowLeft, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, total, subtotal, discount, deliveryFee, clearCart, showToast } = useCart();

  const [fulfillmentType, setFulfillmentType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'cash'>('card');
  const [formData, setFormData] = useState({
    firstName: 'Emma',
    lastName: 'Watson',
    email: 'emma.watson@example.com',
    phone: '+1 (555) 234-5678',
    address: '450 Park Avenue, Apt 12B',
    city: 'New York',
    zip: '10022',
    pickupLocation: 'Downtown Flagship Boutique (428 Grand Blossom Ave)',
    cardNumber: '4532 •••• •••• 8892',
    expDate: '08/28',
    cvc: '382'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      // Trigger festive confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      const orderNumber = `VB-${Math.floor(100000 + Math.random() * 900000)}`;
      clearCart();
      showToast('Order successfully placed! 🎉');
      router.push(`/order-success?orderId=${orderNumber}`);
    }, 1200);
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-bold text-[#2C1A1D]">No items in checkout</h1>
        <p className="text-xs text-[#5C4A4E]">Please add items to your cart before proceeding to checkout.</p>
        <Link href="/catalog" className="inline-block bg-[#D87093] text-white px-6 py-2.5 rounded-full text-xs font-bold">
          Go to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      <Link
        href="/cart"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#5C4A4E] hover:text-[#D87093] transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Return to Shopping Bag</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Form Fields */}
        <div className="lg:col-span-7 space-y-6">
          <form onSubmit={handleSubmitOrder} className="space-y-6">
            {/* Fulfillment Type Toggle */}
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                1. Delivery or Pickup
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFulfillmentType('delivery')}
                  className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    fulfillmentType === 'delivery'
                      ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093] text-[#D87093] font-bold'
                      : 'border-[#EFE6DD] text-[#5C4A4E]'
                  }`}
                >
                  <Truck className="w-5 h-5" />
                  <span className="text-xs">Local Delivery</span>
                </button>

                <button
                  type="button"
                  onClick={() => setFulfillmentType('pickup')}
                  className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                    fulfillmentType === 'pickup'
                      ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093] text-[#D87093] font-bold'
                      : 'border-[#EFE6DD] text-[#5C4A4E]'
                  }`}
                >
                  <Store className="w-5 h-5" />
                  <span className="text-xs">In-Store Pickup</span>
                </button>
              </div>
            </div>

            {/* Contact Details */}
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                2. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">First Name</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Last Name</label>
                  <input
                    type="text"
                    required
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                  />
                </div>
              </div>
            </div>

            {/* Address or Pickup selection */}
            {fulfillmentType === 'delivery' ? (
              <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                  3. Shipping Address
                </h2>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#2C1A1D] mb-1">Postal Code</label>
                      <input
                        type="text"
                        required
                        value={formData.zip}
                        onChange={(e) => setFormData({ ...formData, zip: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
                <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                  3. Select Pickup Cafe Branch
                </h2>
                <select
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-[#FAF6F0] rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D] focus:outline-none focus:border-[#D87093]"
                >
                  <option>Downtown Flagship Boutique (428 Grand Blossom Ave, NYC)</option>
                  <option>Botanical Garden Conservatory (150 Flora Way, Brooklyn)</option>
                  <option>Old Town Corner (88 Cobblestone Lane, Hoboken)</option>
                </select>
              </div>
            )}

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                4. Payment Options
              </h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 rounded-2xl border border-[#EFE6DD] cursor-pointer hover:bg-[#FAF6F0]">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="accent-[#D87093]"
                  />
                  <CreditCard className="w-4 h-4 text-[#D87093]" />
                  <span className="text-xs font-semibold text-[#2C1A1D]">Credit or Debit Card</span>
                </label>

                {paymentMethod === 'card' && (
                  <div className="p-4 bg-[#FAF6F0] rounded-2xl border border-[#EFE6DD] space-y-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-[#2C1A1D] mb-1">Card Number</label>
                      <input
                        type="text"
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: e.target.value })}
                        className="w-full px-3 py-2 bg-white rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-[#2C1A1D] mb-1">Expires</label>
                        <input
                          type="text"
                          value={formData.expDate}
                          onChange={(e) => setFormData({ ...formData, expDate: e.target.value })}
                          className="w-full px-3 py-2 bg-white rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-[#2C1A1D] mb-1">CVC</label>
                        <input
                          type="text"
                          value={formData.cvc}
                          onChange={(e) => setFormData({ ...formData, cvc: e.target.value })}
                          className="w-full px-3 py-2 bg-white rounded-xl text-xs border border-[#EFE6DD] text-[#2C1A1D]"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-lg shadow-[#D87093]/30 transition-all hover:scale-105"
            >
              <Lock className="w-4 h-4" />
              <span>{isSubmitting ? 'Processing Order...' : `Pay $${total.toFixed(2)} & Complete Order`}</span>
            </button>
          </form>
        </div>

        {/* Right Column: Mini Summary */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4">
            <h3 className="font-serif font-bold text-lg text-[#2C1A1D]">Items in Order ({cart.length})</h3>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-xs text-[#5C4A4E] pb-2 border-b border-[#F2E8DC]">
                  <div>
                    <p className="font-bold text-[#2C1A1D]">{item.product.name} × {item.quantity}</p>
                    {item.selectedSize && <p className="text-[10px] text-[#8C7A7E]">{item.selectedSize}</p>}
                  </div>
                  <span className="font-serif font-bold text-[#2C1A1D]">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="pt-2 text-xs space-y-1.5 text-[#5C4A4E]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Delivery</span>
                <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="pt-2 border-t border-[#F2E8DC] flex justify-between font-serif text-base font-bold text-[#2C1A1D]">
                <span>Total</span>
                <span className="text-[#D87093]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
