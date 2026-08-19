'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, Product } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { Filter, SlidersHorizontal, Search, Grid, List, X, Sparkles } from 'lucide-react';

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [priceRange, setPriceRange] = useState<number>(100);
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'rating'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);

  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'cakes', label: 'Signature Cakes' },
    { id: 'pastries', label: 'Pastries & Tarts' },
    { id: 'coffee', label: 'Specialty Espresso' },
    { id: 'tea', label: 'Matcha & Teas' },
    { id: 'desserts', label: 'Macarons & Sweets' },
  ];

  const dietaryOptions = [
    { id: 'gluten-free', label: 'Gluten-Free' },
    { id: 'vegan', label: 'Vegan / Plant-Based' },
    { id: 'nut-free', label: 'Nut-Free' },
    { id: 'organic', label: '100% Organic' },
  ];

  const toggleDietary = (id: string) => {
    setSelectedDietary((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Search filter
      if (
        searchQuery.trim() &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      // Price range filter
      if (p.price > priceRange) {
        return false;
      }
      // Dietary filter
      if (selectedDietary.length > 0) {
        const hasAllDietary = selectedDietary.every((d) => p.dietary.includes(d as any));
        if (!hasAllDietary) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return b.reviewsCount - a.reviewsCount; // popular
    });
  }, [selectedCategory, searchQuery, priceRange, selectedDietary, sortBy]);

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setPriceRange(100);
    setSelectedDietary([]);
    setSortBy('popular');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Catalog Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold text-[#D87093] uppercase tracking-widest">
          Handcrafted Daily
        </span>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#2C1A1D] mt-1 mb-3">
          Our Bakery & Cafe Menu
        </h1>
        <p className="text-sm text-[#5C4A4E] leading-relaxed">
          Explore our artisan cake slices, boutique tiers, double-baked pastries, and single-origin specialty espresso beverages.
        </p>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center justify-center gap-2 flex-wrap mb-8">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all duration-200 ${
              selectedCategory === cat.id
                ? 'bg-[#D87093] text-white shadow-md'
                : 'bg-white text-[#2C1A1D] border border-[#EFE6DD] hover:bg-[#F8E8EE]'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Control Bar (Search, Filters, Sort, View Toggle) */}
      <div className="bg-white p-4 rounded-2xl border border-[#EFE6DD] shadow-sm mb-8 flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C7A7E]" />
          <input
            type="text"
            placeholder="Search items by name or ingredients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#FAF6F0] rounded-full text-xs border border-[#EFE6DD] focus:outline-none focus:border-[#D87093] text-[#2C1A1D]"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C7A7E] hover:text-[#2C1A1D]"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right Tools */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="lg:hidden flex items-center gap-1.5 bg-[#FAF6F0] text-[#2C1A1D] px-4 py-2 rounded-full text-xs font-semibold border border-[#EFE6DD]"
          >
            <Filter className="w-4 h-4 text-[#D87093]" />
            <span>Filters</span>
          </button>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#8C7A7E] font-medium hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#FAF6F0] text-[#2C1A1D] px-3 py-2 rounded-full text-xs font-semibold border border-[#EFE6DD] focus:outline-none focus:border-[#D87093]"
            >
              <option value="popular">Most Popular</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {/* Grid vs List toggle */}
          <div className="hidden sm:flex items-center bg-[#FAF6F0] p-1 rounded-full border border-[#EFE6DD]">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'grid' ? 'bg-white text-[#D87093] shadow-sm' : 'text-[#8C7A7E]'
              }`}
              aria-label="Grid view"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-full transition-colors ${
                viewMode === 'list' ? 'bg-white text-[#D87093] shadow-sm' : 'text-[#8C7A7E]'
              }`}
              aria-label="List view"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Filters (Desktop & Mobile) */}
        <aside
          className={`lg:col-span-3 space-y-6 ${
            isMobileFilterOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="bg-white p-6 rounded-3xl border border-[#EFE6DD] shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-[#F2E8DC] pb-4">
              <h2 className="font-serif font-bold text-lg text-[#2C1A1D] flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#D87093]" />
                Filter Options
              </h2>
              <button
                onClick={clearAllFilters}
                className="text-xs text-[#D87093] font-semibold hover:underline"
              >
                Reset All
              </button>
            </div>

            {/* Price Slider */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-[#2C1A1D] mb-2">
                <span>Max Price:</span>
                <span className="text-[#D87093] font-serif font-bold text-sm">${priceRange}.00</span>
              </div>
              <input
                type="range"
                min={5}
                max={150}
                step={5}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#D87093] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#8C7A7E] mt-1">
                <span>$5</span>
                <span>$150</span>
              </div>
            </div>

            {/* Dietary Checkboxes */}
            <div className="border-t border-[#F2E8DC] pt-4">
              <h3 className="text-xs font-bold text-[#2C1A1D] uppercase tracking-wider mb-3">
                Dietary Preferences
              </h3>
              <div className="space-y-2.5">
                {dietaryOptions.map((option) => {
                  const isChecked = selectedDietary.includes(option.id);
                  return (
                    <label
                      key={option.id}
                      className="flex items-center gap-2.5 text-xs text-[#5C4A4E] cursor-pointer hover:text-[#2C1A1D]"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDietary(option.id)}
                        className="rounded border-[#EFE6DD] text-[#D87093] focus:ring-[#D87093] w-4 h-4"
                      />
                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <main className="lg:col-span-9">
          {/* Active filter count banner */}
          <div className="flex items-center justify-between text-xs text-[#8C7A7E] mb-6">
            <span>
              Showing <strong className="text-[#2C1A1D] font-bold">{filteredProducts.length}</strong> of{' '}
              {PRODUCTS.length} creations
            </span>
          </div>

          {filteredProducts.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'space-y-4'
              }
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="bg-white p-12 rounded-3xl border border-[#EFE6DD] text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F8E8EE] text-[#D87093] flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-xl font-bold text-[#2C1A1D]">No products found</h3>
              <p className="text-xs text-[#5C4A4E] max-w-sm mx-auto">
                Try adjusting your search keywords, price slider, or dietary preference filters.
              </p>
              <button
                onClick={clearAllFilters}
                className="bg-[#D87093] hover:bg-[#B85B7C] text-white px-6 py-2.5 rounded-full text-xs font-bold transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-xs text-[#8C7A7E]">Loading Menu Catalog...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
