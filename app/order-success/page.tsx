'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Clock, Truck, ChefHat, Sparkles, MapPin, PhoneCall, ArrowRight, Printer } from 'lucide-react';

function OrderSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId') || 'VB-892415';

  const [activeStep, setActiveStep] = useState(2); // Step 2: In the oven

  // Simulate progress moving over time
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveStep(3); // Decorating & Piping
    }, 6000);
    return () => clearTimeout(timer);
  }, []);

  const steps = [
    { num: 1, title: 'Order Received', desc: 'Verified by Pastry Studio', icon: CheckCircle2 },
    { num: 2, title: 'In the Oven & Prep', desc: 'Baking organic sponges', icon: ChefHat },
    { num: 3, title: 'Decorating & Piping', desc: 'Piping rose cream & toppings', icon: Sparkles },
    { num: 4, title: 'Out for Delivery', desc: 'Refrigerated van en route', icon: Truck },
    { num: 5, title: 'Delivered', desc: 'Enjoy your sweet moment!', icon: MapPin }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="bg-white p-8 rounded-3xl border border-[#EFE6DD] pastel-shadow text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <span className="text-xs font-bold text-[#D87093] uppercase tracking-widest block">
          Order Confirmed • Receipt #{orderId}
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D]">
          Thank You For Your Sweet Order!
        </h1>
        <p className="text-sm text-[#5C4A4E] max-w-md mx-auto">
          We have dispatched your order to our master pastry kitchen. Track live baking & delivery progress below.
        </p>

        <div className="pt-2 flex items-center justify-center gap-3">
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-[#FAF6F0] hover:bg-[#F8E8EE] text-[#2C1A1D] px-4 py-2 rounded-full text-xs font-semibold border border-[#EFE6DD] transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Receipt</span>
          </button>
        </div>
      </div>

      {/* Live Pipeline Tracker */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-[#F2E8DC] pb-4">
          <h2 className="font-serif text-xl font-bold text-[#2C1A1D] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#D87093]" />
            Live Kitchen & Delivery Tracker
          </h2>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
            Estimated Delivery: Today at 2:30 PM
          </span>
        </div>

        {/* 5-Step Pipeline */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
          {steps.map((step) => {
            const IconComp = step.icon;
            const isDone = step.num <= activeStep;
            const isCurrent = step.num === activeStep;

            return (
              <div
                key={step.num}
                className={`p-4 rounded-2xl border text-center flex flex-col items-center gap-2 transition-all ${
                  isCurrent
                    ? 'border-[#D87093] bg-[#F8E8EE]/60 ring-2 ring-[#D87093]'
                    : isDone
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-[#EFE6DD] opacity-50 bg-[#FAF6F0]'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                    isDone ? 'bg-[#D87093]' : 'bg-[#8C7A7E]'
                  }`}
                >
                  <IconComp className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-xs text-[#2C1A1D]">{step.title}</h3>
                <span className="text-[10px] text-[#8C7A7E]">{step.desc}</span>
              </div>
            );
          })}
        </div>

        {/* Live Driver Map Representation */}
        <div className="bg-[#FAF6F0] p-6 rounded-2xl border border-[#EFE6DD] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#D87093] shadow-sm">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-sm text-[#2C1A1D]">Refrigerated Van #4 (Driver: James)</h4>
              <p className="text-xs text-[#8C7A7E]">Temperature maintained at 4°C (39°F)</p>
            </div>
          </div>

          <a
            href="tel:+12125550182"
            className="bg-white hover:bg-[#F8E8EE] text-[#2C1A1D] px-4 py-2 rounded-full text-xs font-bold border border-[#EFE6DD] flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#D87093]" />
            <span>Call Driver Support</span>
          </a>
        </div>
      </div>

      {/* Return Home CTA */}
      <div className="text-center">
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 bg-[#D87093] hover:bg-[#B85B7C] text-white px-8 py-3.5 rounded-full text-xs font-bold transition-all shadow-md"
        >
          <span>Order More Delights</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#8C7A7E]">Loading Order Status...</div>}>
      <OrderSuccessContent />
    </Suspense>
  );
}
