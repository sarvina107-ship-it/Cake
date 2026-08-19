'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Cake, Heart, Mail, Phone, MapPin, Send, ShieldCheck, Truck, Award, Share2, Globe, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useCart();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast('Thank you for subscribing to Velvet & Bloom newsletter! 💌');
      setEmail('');
    }
  };

  return (
    <footer className="bg-[#2C1A1D] text-[#FAF6F0] pt-16 pb-10 border-t border-[#4A2E2B]" aria-label="Page Footer">
      {/* Top Features Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 mb-12 border-b border-[#4A2E2B]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-center gap-4 justify-center md:justify-start p-4 rounded-2xl bg-[#3E2723]/50 border border-[#4A2E2B]">
            <div className="w-12 h-12 rounded-full bg-[#D87093]/20 flex items-center justify-center shrink-0">
              <Truck className="w-6 h-6 text-[#F8E8EE]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">Temperature Controlled Delivery</h3>
              <p className="text-xs text-[#C4B5A5]">Freshness & shape guaranteed upon arrival</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start p-4 rounded-2xl bg-[#3E2723]/50 border border-[#4A2E2B]">
            <div className="w-12 h-12 rounded-full bg-[#D87093]/20 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-[#F8E8EE]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">Organic & Local Ingredients</h3>
              <p className="text-xs text-[#C4B5A5]">No artificial flavorings or preservatives</p>
            </div>
          </div>

          <div className="flex items-center gap-4 justify-center md:justify-start p-4 rounded-2xl bg-[#3E2723]/50 border border-[#4A2E2B]">
            <div className="w-12 h-12 rounded-full bg-[#D87093]/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-[#F8E8EE]" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">100% Satisfaction Guarantee</h3>
              <p className="text-xs text-[#C4B5A5]">Crafted with love & artisanal mastery</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Bio */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-[#F8E8EE] flex items-center justify-center text-[#D87093]">
                <Cake className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-white tracking-tight">
                Velvet & Bloom
              </span>
            </Link>
            <p className="text-sm text-[#C4B5A5] leading-relaxed max-w-sm">
              Artisanal cake boutique & specialty espresso bar. We blend French pastry craftsmanship with specialty coffee culture in soft, elegant spaces.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-full bg-[#3E2723] hover:bg-[#D87093] flex items-center justify-center text-white transition-colors" aria-label="Social Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[#3E2723] hover:bg-[#D87093] flex items-center justify-center text-white transition-colors" aria-label="Website">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-[#3E2723] hover:bg-[#D87093] flex items-center justify-center text-white transition-colors" aria-label="Community">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#4A2E2B] pb-2 inline-block">
              Shop & Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C4B5A5]">
              <li><Link href="/catalog?category=cakes" className="hover:text-[#F8E8EE] transition-colors">Signature Cakes</Link></li>
              <li><Link href="/catalog?category=pastries" className="hover:text-[#F8E8EE] transition-colors">Pastries & Tarts</Link></li>
              <li><Link href="/catalog?category=coffee" className="hover:text-[#F8E8EE] transition-colors">Specialty Coffee</Link></li>
              <li><Link href="/catalog?category=tea" className="hover:text-[#F8E8EE] transition-colors">Matcha & Teas</Link></li>
              <li><Link href="/custom-cake" className="hover:text-[#D87093] font-medium transition-colors">Custom Cake Configurator</Link></li>
              <li><Link href="/wishlist" className="hover:text-[#F8E8EE] transition-colors">My Favorites</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#4A2E2B] pb-2 inline-block">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#C4B5A5]">
              <li><Link href="/locations" className="hover:text-[#F8E8EE] transition-colors">Book a Table</Link></li>
              <li><Link href="/locations" className="hover:text-[#F8E8EE] transition-colors">Store Locations</Link></li>
              <li><Link href="/contact" className="hover:text-[#F8E8EE] transition-colors">FAQ & Support</Link></li>
              <li><Link href="/cart" className="hover:text-[#F8E8EE] transition-colors">View Cart</Link></li>
              <li><Link href="/order-success" className="hover:text-[#F8E8EE] transition-colors">Order Tracking</Link></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4 border-b border-[#4A2E2B] pb-2 inline-block">
              Sweet News & Offers
            </h3>
            <p className="text-xs text-[#C4B5A5] mb-3">
              Subscribe for 10% off your first online order & seasonal cake menu updates.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#3E2723] rounded-xl text-xs text-white placeholder-[#8C7A7E] border border-[#4A2E2B] focus:outline-none focus:border-[#D87093]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D87093] hover:bg-[#B85B7C] text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-sm"
              >
                <span>Subscribe</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright line */}
        <div className="mt-12 pt-6 border-t border-[#3E2723] flex flex-col sm:flex-row items-center justify-between text-xs text-[#8C7A7E] gap-4">
          <p>© {new Date().getFullYear()} Velvet & Bloom Cake & Coffee Boutique. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#C4B5A5] cursor-pointer">Privacy Policy</span>
            <span className="hover:text-[#C4B5A5] cursor-pointer">Terms of Service</span>
            <span className="hover:text-[#C4B5A5] cursor-pointer">Allergen Disclaimer</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
