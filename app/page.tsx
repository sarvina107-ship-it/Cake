'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS, Product } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { Cake, Coffee, Sparkles, Heart, ArrowRight, Star, Award, ShieldCheck, Clock, CheckCircle2, ChevronRight } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'all' | 'cakes' | 'coffee' | 'pastries'>('all');

  const filteredBestsellers = PRODUCTS.filter((p) => {
    if (activeTab === 'all') return p.bestseller || p.featured;
    if (activeTab === 'coffee') return p.category === 'coffee' || p.category === 'tea';
    return p.category === activeTab;
  }).slice(0, 6);

  const reviews = [
    {
      id: 1,
      name: 'Eleanor Vance',
      role: 'Bride & Hostess',
      text: 'Velvet & Bloom crafted our 3-tier Rose Pistachio wedding cake. It was not only breathtakingly gorgeous in soft pastel tones, but tasted like a dream. Every single guest complimented it!',
      rating: 5,
      date: '3 days ago'
    },
    {
      id: 2,
      name: 'Marcus Thorne',
      role: 'Coffee Enthusiast',
      text: 'Their Iced Vanilla Rose Velvet Latte is unparalleled in New York. Paired with a double-baked almond croissant, it is my favorite morning ritual.',
      rating: 5,
      date: '1 week ago'
    },
    {
      id: 3,
      name: 'Sophia Lorenzi',
      role: 'Event Designer',
      text: 'The interactive Custom Cake builder on their website made ordering so effortless! Live pricing, exact colors, and timely delivery. 10/10 service!',
      rating: 5,
      date: '2 weeks ago'
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 sm:pt-16 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-[#F8E8EE] border border-[#D87093]/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#D87093] shadow-sm">
              <Sparkles className="w-4 h-4 text-[#D87093]" />
              <span>New Summer Blossom Collection is Live</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C1A1D] tracking-tight leading-[1.15]">
              Handcrafted Cakes <br className="hidden sm:inline" />
              & <span className="text-gradient-rose font-serif italic">Artisanal Espresso</span>
            </h1>

            <p className="text-base sm:text-lg text-[#5C4A4E] leading-relaxed max-w-xl">
              Step into a world of delicate rosewater chiffons, rich Valrhona chocolate, freshly whisked Uji matcha, and micro-foamed lattes. Baked fresh hourly with 100% organic ingredients.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/catalog"
                className="bg-[#D87093] hover:bg-[#B85B7C] text-white px-7 py-4 rounded-full text-sm font-bold shadow-lg shadow-[#D87093]/25 flex items-center gap-2 transition-all duration-300 hover:scale-105"
              >
                <span>Explore Bakery Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/custom-cake"
                className="bg-white hover:bg-[#F8E8EE] text-[#2C1A1D] border border-[#EFE6DD] px-7 py-4 rounded-full text-sm font-bold shadow-sm flex items-center gap-2 transition-all duration-300"
              >
                <Cake className="w-4 h-4 text-[#D87093]" />
                <span>Build Custom Cake</span>
              </Link>
            </div>

            {/* Micro Feature Badges */}
            <div className="pt-6 border-t border-[#F2E8DC] grid grid-cols-3 gap-4 text-center sm:text-left">
              <div>
                <span className="font-serif text-2xl font-bold text-[#2C1A1D] block">4.9 ★</span>
                <span className="text-xs text-[#8C7A7E]">Over 2,400+ Reviews</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-[#2C1A1D] block">100%</span>
                <span className="text-xs text-[#8C7A7E]">Organic & Natural</span>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold text-[#2C1A1D] block">Next-Day</span>
                <span className="text-xs text-[#8C7A7E]">Refrigerated Delivery</span>
              </div>
            </div>
          </div>

          {/* Hero Right Visual Stack */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQugOY-UaN_l2GlYsbmBbmmmkgh2MJhpb-ADfUtUilLoQ&s=10"
                alt="Velvet & Bloom Rose & Pistachio Cake"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Floating Glass Cards */}
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-[#EFE6DD] flex items-center gap-3 hidden sm:flex">
              <div className="w-10 h-10 rounded-full bg-[#F8E8EE] flex items-center justify-center text-[#D87093]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2C1A1D]">Award-Winning Pastry</p>
                <p className="text-[10px] text-[#8C7A7E]">NY Culinary Gold Medal 2025</p>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-full shadow-lg border border-[#EFE6DD] flex items-center gap-2">
              <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="text-xs font-bold text-[#2C1A1D]">Bestseller Cake $48.00</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY QUICK NAV */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="font-serif text-3xl font-bold text-[#2C1A1D] mb-2">Explore Our Collections</h2>
          <p className="text-sm text-[#5C4A4E]">From morning coffee to milestone celebration cakes</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {[
            { name: 'Signature Cakes', count: '12 Flavors', icon: Cake, href: '/catalog?category=cakes', color: 'bg-[#F8E8EE] text-[#D87093]' },
            { name: 'Artisanal Pastries', count: 'Fresh Daily', icon: Sparkles, href: '/catalog?category=pastries', color: 'bg-[#FFF8EA] text-[#D4AF37]' },
            { name: 'Specialty Espresso', count: 'Single Origin', icon: Coffee, href: '/catalog?category=coffee', color: 'bg-[#E8F0EC] text-emerald-700' },
            { name: 'Ceremonial Teas', count: 'Uji Matcha & Botanical', icon: Heart, href: '/catalog?category=tea', color: 'bg-[#E8E5F0] text-purple-700' },
            { name: 'Custom Cake Builder', count: 'Step-by-Step 3D', icon: Clock, href: '/custom-cake', color: 'bg-[#FDEEDC] text-amber-700' }
          ].map((cat) => {
            const IconComponent = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group bg-white p-6 rounded-3xl border border-[#EFE6DD] pastel-shadow-hover flex flex-col items-center text-center transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl ${cat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-7 h-7" />
                </div>
                <h3 className="font-serif font-bold text-[#2C1A1D] text-base group-hover:text-[#D87093] transition-colors">
                  {cat.name}
                </h3>
                <span className="text-xs text-[#8C7A7E] mt-1">{cat.count}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* BESTSELLERS SECTION WITH TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif text-3xl font-bold text-[#2C1A1D]">Bestsellers of the Season</h2>
            <p className="text-sm text-[#5C4A4E] mt-1">Handpicked favorites loved by our cafe guests</p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-full border border-[#EFE6DD] shadow-sm">
            {[
              { id: 'all', label: 'All Favorites' },
              { id: 'cakes', label: 'Cakes' },
              { id: 'coffee', label: 'Coffee & Drinks' },
              { id: 'pastries', label: 'Pastries' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#D87093] text-white shadow-sm'
                    : 'text-[#5C4A4E] hover:text-[#2C1A1D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBestsellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 bg-white hover:bg-[#F8E8EE] text-[#2C1A1D] border border-[#EFE6DD] px-8 py-3.5 rounded-full text-sm font-bold transition-all shadow-sm"
          >
            <span>View Full Menu & Price List</span>
            <ChevronRight className="w-4 h-4 text-[#D87093]" />
          </Link>
        </div>
      </section>

      {/* CUSTOM CAKE TEASER BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#F8E8EE] via-[#FFF8EA] to-[#E8F0EC] rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-[#EFE6DD] shadow-lg relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <span className="bg-white/80 text-[#D87093] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-[#D87093]/20">
                Interactive Cake Studio
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D] leading-tight">
                Design Your Dream Cake <br />
                <span className="text-gradient-rose">In 6 Simple Steps</span>
              </h2>
              <p className="text-sm sm:text-base text-[#5C4A4E] max-w-lg leading-relaxed">
                Choose your tiers, sponge flavors, organic fillings, frosting colors, custom message card, and delicate flower toppings with instant pricing.
              </p>
              
              <ul className="space-y-2 text-xs font-semibold text-[#2C1A1D] pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D87093]" />
                  <span>Real-time price calculator starting at $40.00</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#D87093]" />
                  <span>Custom hand-piped chocolate message card included</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  href="/custom-cake"
                  className="bg-[#2C1A1D] hover:bg-[#3E2723] text-white px-8 py-4 rounded-full text-sm font-bold inline-flex items-center gap-2 transition-transform hover:scale-105 shadow-md"
                >
                  <Cake className="w-4 h-4 text-[#F8E8EE]" />
                  <span>Start Customizing Now</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative aspect-square max-w-md mx-auto rounded-3xl overflow-hidden shadow-xl border-4 border-white">
                <Image
                  src="https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80"
                  alt="Custom Cake Configurator Preview"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS & TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#D87093] uppercase tracking-widest">Client Love</span>
          <h2 className="font-serif text-3xl font-bold text-[#2C1A1D] mt-1">What Our Guests Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div key={rev.id} className="bg-white p-8 rounded-3xl border border-[#EFE6DD] pastel-shadow-hover flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#D4AF37]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#5C4A4E] leading-relaxed italic">
                  "{rev.text}"
                </p>
              </div>
              <div className="pt-6 border-t border-[#F2E8DC] mt-6 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-[#2C1A1D] text-sm">{rev.name}</h4>
                  <span className="text-[11px] text-[#8C7A7E]">{rev.role}</span>
                </div>
                <span className="text-[10px] text-[#8C7A7E]">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
