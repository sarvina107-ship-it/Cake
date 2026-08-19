'use client';

import React from 'react';
import { useCart } from '@/context/CartContext';
import { Sparkles, CheckCircle } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toasts } = useCart();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2.5 max-w-sm w-full px-4 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#2C1A1D] text-[#FAF6F0] p-4 rounded-2xl shadow-xl border border-[#D87093]/30 flex items-center gap-3 animate-fade-in text-sm font-medium"
        >
          <div className="w-8 h-8 rounded-full bg-[#D87093]/20 flex items-center justify-center shrink-0 text-[#F8E8EE]">
            <CheckCircle className="w-5 h-5" />
          </div>
          <div className="flex-1">{toast.message}</div>
        </div>
      ))}
    </div>
  );
};
