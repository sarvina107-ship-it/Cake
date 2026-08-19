'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { Cake, ShoppingBag, Heart, Search, Menu, X, Clock, MapPin, Sparkles } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, wishlist, searchQuery, setSearchQuery } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Shop & Menu', href: '/catalog' },
    { name: 'Custom Cake Builder ✨', href: '/custom-cake' },
    { name: 'About Us', href: '/about' },
    { name: 'Locations & Tables', href: '/locations' },
    { name: 'FAQ & Contact', href: '/contact' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#2C1A1D] text-[#FAF6F0] py-2 px-4 text-xs font-medium text-center flex items-center justify-center gap-4 flex-wrap">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#F8E8EE]" />
          <span>Freshly Baked Artisan Goods Daily</span>
        </div>
        <span className="hidden md:inline opacity-40">|</span>
        <div className="hidden md:flex items-center gap-1.5 text-[#F8E8EE]">
          <Clock className="w-3.5 h-3.5" />
          <span>Order before 1 PM for Next-Day Delivery</span>
        </div>
        <span className="hidden md:inline opacity-40">|</span>
        <div className="bg-[#D87093] text-white px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider">
          Free Delivery over $50
        </div>
      </div>

      {/* Main Glassmorphic Sticky Header */}
      <header className="sticky top-0 z-40 glass-nav border-b border-[#F2E8DC]">
        {/* Skip link for Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 bg-[#D87093] text-white px-4 py-2 rounded-md font-medium z-50 shadow-md"
        >
          Skip to main content
        </a>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none"
              aria-label="Velvet and Bloom Home"
            >
              <div className="w-11 h-11 rounded-full bg-[#F8E8EE] flex items-center justify-center border border-[#D87093]/30 group-hover:scale-105 transition-transform duration-300 shadow-sm">
                <Cake className="w-6 h-6 text-[#D87093]" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-[#2C1A1D] tracking-tight group-hover:text-[#D87093] transition-colors">
                  Velvet & Bloom
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#8C7A7E] font-medium -mt-1">
                  Cakes & Coffee House
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-all duration-200 relative py-1 ${
                      isActive
                        ? 'text-[#D87093] font-semibold'
                        : 'text-[#2C1A1D] hover:text-[#D87093]'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#D87093] rounded-full animate-fade-in" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Icons (Search, Wishlist, Cart) */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Quick Search Button */}
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2.5 text-[#2C1A1D] hover:text-[#D87093] hover:bg-[#F8E8EE]/50 rounded-full transition-colors relative"
                aria-label="Toggle Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist Link */}
              <Link
                href="/wishlist"
                className="p-2.5 text-[#2C1A1D] hover:text-[#D87093] hover:bg-[#F8E8EE]/50 rounded-full transition-colors relative"
                aria-label={`Wishlist (${wishlistCount} items)`}
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-[#D87093] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Shopping Cart Button */}
              <Link
                href="/cart"
                className="flex items-center gap-2 bg-[#F8E8EE] hover:bg-[#F2D5E1] text-[#2C1A1D] px-4 py-2.5 rounded-full font-medium text-sm transition-all duration-200 border border-[#D87093]/20 shadow-sm hover:shadow"
                aria-label={`Shopping cart with ${cartItemsCount} items`}
              >
                <ShoppingBag className="w-4 h-4 text-[#D87093]" />
                <span className="font-semibold">{cartItemsCount}</span>
                <span className="hidden sm:inline text-xs text-[#5C4A4E] border-l border-[#2C1A1D]/10 pl-2">
                  Cart
                </span>
              </Link>

              {/* Mobile Burger Menu Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 text-[#2C1A1D] hover:bg-[#F8E8EE] rounded-full transition-colors"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Input Bar */}
        {isSearchOpen && (
          <div className="bg-[#FFF8EA] border-t border-b border-[#F2E8DC] py-3 px-4 shadow-inner animate-fade-in">
            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A7E]" />
                <input
                  type="text"
                  placeholder="Search artisan cakes, pastries, espresso, teas..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-2 bg-white rounded-full text-sm border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
                  autoFocus
                />
              </div>
              <button
                type="submit"
                className="bg-[#D87093] hover:bg-[#B85B7C] text-white px-5 py-2 rounded-full text-sm font-medium transition-colors"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF6F0] border-b border-[#F2E8DC] px-4 pt-3 pb-6 space-y-3 shadow-lg">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-4 py-2.5 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#F8E8EE] text-[#D87093] font-bold'
                      : 'text-[#2C1A1D] hover:bg-white'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>
        )}
      </header>
    </>
  );
};
