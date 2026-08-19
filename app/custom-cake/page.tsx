'use client';

import React, { useState } from 'react';
import { CAKE_BUILDER_OPTIONS } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import { Cake, Sparkles, Check, ArrowRight, ShieldCheck, Heart, RefreshCw } from 'lucide-react';
import Link from 'next/link';

export default function CustomCakePage() {
  const { addCustomCakeToCart } = useCart();

  const [selectedTier, setSelectedTier] = useState(CAKE_BUILDER_OPTIONS.tiers[0]);
  const [selectedSponge, setSelectedSponge] = useState(CAKE_BUILDER_OPTIONS.sponges[0]);
  const [selectedFilling, setSelectedFilling] = useState(CAKE_BUILDER_OPTIONS.fillings[0]);
  const [selectedFrosting, setSelectedFrosting] = useState(CAKE_BUILDER_OPTIONS.frostings[0]);
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [customMessage, setCustomMessage] = useState('');
  const [currentStep, setCurrentStep] = useState(1);

  const toggleTopping = (toppingId: string) => {
    setSelectedToppings((prev) =>
      prev.includes(toppingId)
        ? prev.filter((id) => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  // Calculate live total price
  const basePrice = selectedTier.price;
  const spongeExtra = selectedSponge.price;
  const fillingExtra = selectedFilling.price;
  const frostingExtra = selectedFrosting.price;
  const toppingsExtra = selectedToppings.reduce((acc, id) => {
    const found = CAKE_BUILDER_OPTIONS.toppings.find((t) => t.id === id);
    return acc + (found ? found.price : 0);
  }, 0);

  const totalPrice = basePrice + spongeExtra + fillingExtra + frostingExtra + toppingsExtra;

  const handleAddToCart = () => {
    const toppingNames = selectedToppings.map(
      (id) => CAKE_BUILDER_OPTIONS.toppings.find((t) => t.id === id)?.name || id
    );

    addCustomCakeToCart({
      tierName: selectedTier.name,
      spongeName: selectedSponge.name,
      fillingName: selectedFilling.name,
      frostingName: selectedFrosting.name,
      toppingsNames: toppingNames,
      message: customMessage || 'No inscription',
      totalPrice: totalPrice
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-[#F8E8EE] px-3.5 py-1 rounded-full text-xs font-semibold text-[#D87093] mb-2">
          <Sparkles className="w-4 h-4" />
          <span>Interactive 3D Cake Studio</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D]">
          Bespoke Custom Cake Builder
        </h1>
        <p className="text-sm text-[#5C4A4E] mt-2">
          Craft your dream cake step by step with our master pastry kitchen. Live pricing and visual representation.
        </p>
      </div>

      {/* Main Studio Layout: Left Controls, Right Visual Cake Rendering */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Steps & Controls */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step Tracker Bar */}
          <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-[#EFE6DD] shadow-sm overflow-x-auto gap-2">
            {[1, 2, 3, 4, 5, 6].map((stepNum) => (
              <button
                key={stepNum}
                onClick={() => setCurrentStep(stepNum)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  currentStep === stepNum
                    ? 'bg-[#D87093] text-white shadow-sm'
                    : 'text-[#8C7A7E] hover:bg-[#FAF6F0]'
                }`}
              >
                <span>Step {stepNum}</span>
              </button>
            ))}
          </div>

          {/* STEP 1: Tier & Portion */}
          {currentStep === 1 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 1: Choose Cake Tier Structure & Size
              </h2>
              <div className="space-y-3">
                {CAKE_BUILDER_OPTIONS.tiers.map((tier) => (
                  <button
                    key={tier.id}
                    onClick={() => setSelectedTier(tier)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      selectedTier.id === tier.id
                        ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093]'
                        : 'border-[#EFE6DD] hover:border-[#D87093]'
                    }`}
                  >
                    <div>
                      <h3 className="font-bold text-sm text-[#2C1A1D]">{tier.name}</h3>
                      <span className="text-xs text-[#8C7A7E]">Base structure tier fee</span>
                    </div>
                    <span className="font-serif font-bold text-base text-[#D87093]">
                      ${tier.price}.00
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Sponge Flavor */}
          {currentStep === 2 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 2: Choose Sponge Cake Flavor
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAKE_BUILDER_OPTIONS.sponges.map((sponge) => (
                  <button
                    key={sponge.id}
                    onClick={() => setSelectedSponge(sponge)}
                    className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      selectedSponge.id === sponge.id
                        ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093]'
                        : 'border-[#EFE6DD] hover:border-[#D87093]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                        style={{ backgroundColor: sponge.color }}
                      />
                      <span className="font-bold text-xs text-[#2C1A1D]">{sponge.name}</span>
                    </div>
                    <span className="text-xs text-[#8C7A7E]">
                      {sponge.price > 0 ? `+$${sponge.price}` : 'Incl.'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Layer Filling */}
          {currentStep === 3 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 3: Choose Organic Layer Filling
              </h2>
              <div className="space-y-3">
                {CAKE_BUILDER_OPTIONS.fillings.map((filling) => (
                  <button
                    key={filling.id}
                    onClick={() => setSelectedFilling(filling)}
                    className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      selectedFilling.id === filling.id
                        ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093]'
                        : 'border-[#EFE6DD] hover:border-[#D87093]'
                    }`}
                  >
                    <span className="font-bold text-xs text-[#2C1A1D]">{filling.name}</span>
                    <span className="text-xs text-[#8C7A7E]">
                      {filling.price > 0 ? `+$${filling.price}.00` : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 4: Exterior Frosting Color */}
          {currentStep === 4 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 4: Choose Exterior Frosting Color & Palette
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CAKE_BUILDER_OPTIONS.frostings.map((frosting) => (
                  <button
                    key={frosting.id}
                    onClick={() => setSelectedFrosting(frosting)}
                    className={`p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                      selectedFrosting.id === frosting.id
                        ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093]'
                        : 'border-[#EFE6DD] hover:border-[#D87093]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-6 h-6 rounded-full border border-black/10 shadow-inner"
                        style={{ backgroundColor: frosting.color }}
                      />
                      <span className="font-bold text-xs text-[#2C1A1D]">{frosting.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Decorative Toppings */}
          {currentStep === 5 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 5: Add Artisanal Toppings & Accents
              </h2>
              <div className="space-y-3">
                {CAKE_BUILDER_OPTIONS.toppings.map((topping) => {
                  const isChecked = selectedToppings.includes(topping.id);
                  return (
                    <button
                      key={topping.id}
                      onClick={() => toggleTopping(topping.id)}
                      className={`w-full p-4 rounded-2xl border text-left flex items-center justify-between transition-all ${
                        isChecked
                          ? 'border-[#D87093] bg-[#F8E8EE]/50 ring-2 ring-[#D87093]'
                          : 'border-[#EFE6DD] hover:border-[#D87093]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-5 h-5 rounded-md flex items-center justify-center text-white ${
                            isChecked ? 'bg-[#D87093]' : 'border border-[#EFE6DD]'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </div>
                        <span className="font-bold text-xs text-[#2C1A1D]">{topping.name}</span>
                      </div>
                      <span className="font-serif font-bold text-xs text-[#D87093]">
                        +${topping.price}.00
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6: Custom Message */}
          {currentStep === 6 && (
            <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-4 animate-fade-in">
              <h2 className="font-serif text-xl font-bold text-[#2C1A1D]">
                Step 6: Custom Scripted Message Plaque
              </h2>
              <p className="text-xs text-[#5C4A4E]">
                Our pastry chef will hand-write your inscription in dark chocolate onto a sweet sugar paste plaque.
              </p>
              <textarea
                rows={3}
                maxLength={60}
                placeholder='e.g., "Happy 30th Birthday Alexandra! With all our love ❤️"'
                value={customMessage}
                onChange={(e) => setCustomMessage(e.target.value)}
                className="w-full p-4 bg-[#FAF6F0] rounded-2xl text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
              />
            </div>
          )}

          {/* Step Navigation Buttons */}
          <div className="flex items-center justify-between pt-4">
            <button
              onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
              disabled={currentStep === 1}
              className="px-6 py-3 rounded-full text-xs font-bold bg-white text-[#2C1A1D] border border-[#EFE6DD] disabled:opacity-40 transition-colors"
            >
              Previous Step
            </button>

            {currentStep < 6 ? (
              <button
                onClick={() => setCurrentStep((s) => Math.min(6, s + 1))}
                className="px-6 py-3 rounded-full text-xs font-bold bg-[#2C1A1D] text-white flex items-center gap-1.5 transition-all hover:scale-105"
              >
                <span>Next Step</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                className="px-8 py-3.5 rounded-full text-xs font-bold bg-[#D87093] text-white flex items-center gap-2 shadow-lg shadow-[#D87093]/30 transition-all hover:scale-105"
              >
                <Cake className="w-4 h-4" />
                <span>Add Custom Creation to Cart (${totalPrice}.00)</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Live Visual Cake Box */}
        <div className="lg:col-span-5 sticky top-28 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-[#EFE6DD] pastel-shadow text-center space-y-6">
            <h3 className="font-serif font-bold text-xl text-[#2C1A1D]">Live Cake Visualizer</h3>

            {/* Dynamic CSS Animated Cake Visual */}
            <div className="w-full h-64 bg-[#FAF6F0] rounded-3xl border border-[#EFE6DD] flex flex-col items-center justify-end p-6 relative overflow-hidden">
              {/* Topping hints */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-center gap-2 flex-wrap">
                {selectedToppings.map((tId) => (
                  <span key={tId} className="bg-white/90 text-[10px] font-bold text-[#D87093] px-2 py-0.5 rounded-full shadow-sm">
                    ✨ {CAKE_BUILDER_OPTIONS.toppings.find(t => t.id === tId)?.name.split(' ')[0]}
                  </span>
                ))}
              </div>

              {/* Tiers Rendering */}
              <div className="flex flex-col items-center justify-end gap-1.5 w-full">
                {selectedTier.id === '3-tier' && (
                  <div
                    className="w-24 h-10 rounded-t-xl transition-all duration-500 shadow-sm flex items-center justify-center text-[10px] font-bold text-black/50"
                    style={{ backgroundColor: selectedFrosting.color }}
                  >
                    6" Tier
                  </div>
                )}
                {(selectedTier.id === '2-tier' || selectedTier.id === '3-tier') && (
                  <div
                    className="w-36 h-12 rounded-t-xl transition-all duration-500 shadow-sm flex items-center justify-center text-[10px] font-bold text-black/50"
                    style={{ backgroundColor: selectedFrosting.color }}
                  >
                    8" Tier
                  </div>
                )}
                <div
                  className="w-48 h-16 rounded-t-2xl transition-all duration-500 shadow-md flex items-center justify-center text-xs font-bold text-black/60 border-b-4 border-black/10"
                  style={{ backgroundColor: selectedFrosting.color }}
                >
                  {selectedTier.id === '1-tier' ? '6" Single Tier' : '10" Base Tier'}
                </div>
              </div>
            </div>

            {/* Price Summary Breakdown */}
            <div className="bg-[#FAF6F0] p-4 rounded-2xl border border-[#EFE6DD] space-y-2 text-xs text-[#5C4A4E]">
              <div className="flex justify-between">
                <span>Structure:</span>
                <span className="font-semibold">{selectedTier.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Sponge Flavor:</span>
                <span className="font-semibold">{selectedSponge.name}</span>
              </div>
              <div className="flex justify-between">
                <span>Frosting:</span>
                <span className="font-semibold">{selectedFrosting.name}</span>
              </div>
              {customMessage && (
                <div className="flex justify-between text-left text-[11px] text-[#D87093] pt-1 border-t border-[#EFE6DD]">
                  <span>Plaque Note:</span>
                  <span className="italic truncate max-w-[150px]">"{customMessage}"</span>
                </div>
              )}

              <div className="pt-3 border-t border-[#EFE6DD] flex justify-between items-baseline font-serif">
                <span className="text-base font-bold text-[#2C1A1D]">Total Price:</span>
                <span className="text-2xl font-bold text-[#D87093]">${totalPrice}.00</span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-4 rounded-full text-sm font-bold flex items-center justify-center gap-2 shadow-lg transition-all hover:scale-105"
            >
              <Cake className="w-4 h-4" />
              <span>Add Custom Cake to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
