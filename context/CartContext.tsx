'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/lib/products';

export interface CartItem {
  id: string; // unique cart item id
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedMilk?: string;
  customText?: string;
  unitPrice: number;
  isCustomCake?: boolean;
  customDetails?: {
    tier: string;
    sponge: string;
    filling: string;
    frosting: string;
    toppings: string[];
    message: string;
  };
}

interface ToastMessage {
  id: string;
  message: string;
  type?: 'success' | 'info';
}

interface CartContextType {
  cart: CartItem[];
  wishlist: string[]; // product IDs
  addToCart: (product: Product, quantity?: number, options?: { size?: string; milk?: string; customText?: string }) => void;
  addCustomCakeToCart: (cakeData: {
    tierName: string;
    spongeName: string;
    fillingName: string;
    frostingName: string;
    toppingsNames: string[];
    message: string;
    totalPrice: number;
  }) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, delta: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  subtotal: number;
  discount: number;
  discountCode: string;
  applyDiscountCode: (code: string) => boolean;
  deliveryFee: number;
  total: number;
  toasts: ToastMessage[];
  showToast: (msg: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [discountCode, setDiscountCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('vb_cart');
      const savedWishlist = localStorage.getItem('vb_wishlist');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch (e) {
      console.error('Failed to load storage', e);
    }
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('vb_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('vb_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Failed to save wishlist', e);
    }
  }, [wishlist]);

  const showToast = (message: string) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const addToCart = (product: Product, quantity = 1, options?: { size?: string; milk?: string; customText?: string }) => {
    const cartItemId = `${product.id}-${options?.size || 'std'}-${options?.milk || 'std'}-${options?.customText || ''}`;
    
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            id: cartItemId,
            product,
            quantity,
            selectedSize: options?.size,
            selectedMilk: options?.milk,
            customText: options?.customText,
            unitPrice: product.price
          }
        ];
      }
    });

    showToast(`Added "${product.name}" to cart! 🍰`);
  };

  const addCustomCakeToCart = (cakeData: {
    tierName: string;
    spongeName: string;
    fillingName: string;
    frostingName: string;
    toppingsNames: string[];
    message: string;
    totalPrice: number;
  }) => {
    const customCakeProduct: Product = {
      id: `custom-cake-${Date.now()}`,
      name: `Bespoke Cake (${cakeData.tierName})`,
      category: 'cakes',
      price: cakeData.totalPrice,
      rating: 5.0,
      reviewsCount: 1,
      description: `Custom ${cakeData.spongeName} cake with ${cakeData.fillingName} and ${cakeData.frostingName} frosting.`,
      image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?auto=format&fit=crop&w=800&q=80',
      tags: ['Custom Cake', 'Artisanal'],
      dietary: ['organic']
    };

    const cartItemId = `custom-${Date.now()}`;
    setCart((prev) => [
      ...prev,
      {
        id: cartItemId,
        product: customCakeProduct,
        quantity: 1,
        unitPrice: cakeData.totalPrice,
        isCustomCake: true,
        customDetails: {
          tier: cakeData.tierName,
          sponge: cakeData.spongeName,
          filling: cakeData.fillingName,
          frosting: cakeData.frostingName,
          toppings: cakeData.toppingsNames,
          message: cakeData.message
        }
      }
    ]);

    showToast('Your custom cake creation has been added to cart! ✨');
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from cart');
  };

  const updateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === cartItemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from favorites');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your favorites! ❤️');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const subtotal = cart.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const discount = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal > 50 || subtotal === 0 ? 0 : 5.0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const applyDiscountCode = (code: string) => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'SWEET10') {
      setDiscountCode('SWEET10');
      setDiscountPercent(10);
      showToast('Promo code SWEET10 applied! 10% OFF 🎁');
      return true;
    } else if (cleanCode === 'BLOOM20') {
      setDiscountCode('BLOOM20');
      setDiscountPercent(20);
      showToast('VIP Code BLOOM20 applied! 20% OFF 🌟');
      return true;
    } else {
      showToast('Invalid promo code. Try "SWEET10"');
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        addCustomCakeToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        subtotal,
        discount,
        discountCode,
        applyDiscountCode,
        deliveryFee,
        total,
        toasts,
        showToast,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
