'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Cake, Coffee, Award, ShieldCheck, Heart, Sparkles, ArrowRight, Leaf } from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Chef Camille Laurent',
      role: 'Executive Pastry Chef',
      bio: 'Trained at Le Cordon Bleu Paris, Camille brings 14 years of fine pastry experience, specializing in damask rosewater mousses and light chiffon layers.',
      image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=800&q=80'
    },
    {
      name: 'Julian Vance',
      role: 'Head Barista & Roaster',
      bio: 'Q-Grader certified barista passionate about single-origin Ethiopian coffees, micro-foamed oat lattes, and custom floral botanical infusions.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Story Banner */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#F8E8EE] px-3.5 py-1 rounded-full text-xs font-semibold text-[#D87093]">
            <Sparkles className="w-4 h-4" />
            <span>Our Bakery Heritage</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#2C1A1D] leading-tight">
            Crafting Moments of Pure Soft Joy Since 2018
          </h1>

          <p className="text-base text-[#5C4A4E] leading-relaxed">
            Velvet & Bloom was born from a simple passion: to elevate daily cake and coffee rituals into peaceful, soft pastel sanctuaries. We combine traditional French patisserie discipline with modern specialty coffee craftsmanship.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="bg-white p-4 rounded-2xl border border-[#EFE6DD] space-y-1">
              <span className="font-serif text-2xl font-bold text-[#D87093]">100% Organic</span>
              <p className="text-xs text-[#8C7A7E]">Grass-fed butter & organic berries</p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#EFE6DD] space-y-1">
              <span className="font-serif text-2xl font-bold text-[#D87093]">Direct Trade</span>
              <p className="text-xs text-[#8C7A7E]">Ethically sourced specialty beans</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80"
              alt="Velvet and Bloom Bakery Interior"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* CORE VALUES */}
      <div className="bg-white p-8 sm:p-12 rounded-[2.5rem] border border-[#EFE6DD] shadow-sm space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#2C1A1D]">Our Core Commitments</h2>
          <p className="text-xs text-[#8C7A7E] mt-1">What goes into every single slice and cup</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#2C1A1D]">Zero Artificial Preservatives</h3>
            <p className="text-xs text-[#5C4A4E] leading-relaxed">
              We bake in small hourly batches to guarantee freshness. No artificial colorings, artificial extracts, or shelf extenders ever.
            </p>
          </div>

          <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF8EA] text-[#D4AF37] flex items-center justify-center mx-auto">
              <Coffee className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#2C1A1D]">Specialty Grade Coffee</h3>
            <p className="text-xs text-[#5C4A4E] leading-relaxed">
              Single-origin Ethiopian Yirgacheffe and Colombian Arabica beans roasted locally for rich notes of bergamot, dark chocolate, and jasmine.
            </p>
          </div>

          <div className="bg-[#FAF6F0] p-6 rounded-3xl border border-[#EFE6DD] text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#E8F0EC] text-emerald-700 flex items-center justify-center mx-auto">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif font-bold text-lg text-[#2C1A1D]">Eco-Friendly Packaging</h3>
            <p className="text-xs text-[#5C4A4E] leading-relaxed">
              100% biodegradable cake boxes, plant-based PLA iced cups, and FSC-certified bamboo cutlery for a greener world.
            </p>
          </div>
        </div>
      </div>

      {/* MEET THE TEAM */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#2C1A1D]">Meet Our Artisans</h2>
          <p className="text-xs text-[#8C7A7E] mt-1">The passionate hands behind our signature creations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((member) => (
            <div key={member.name} className="bg-white p-6 rounded-3xl border border-[#EFE6DD] flex flex-col sm:flex-row items-center gap-6 shadow-sm">
              <div className="relative w-32 h-32 rounded-2xl overflow-hidden shrink-0">
                <Image src={member.image} alt={member.name} fill className="object-cover" />
              </div>
              <div className="space-y-2 text-center sm:text-left">
                <h3 className="font-serif font-bold text-xl text-[#2C1A1D]">{member.name}</h3>
                <span className="text-xs font-bold text-[#D87093] block">{member.role}</span>
                <p className="text-xs text-[#5C4A4E] leading-relaxed">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
