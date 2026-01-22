'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, checkComboDiscount, calculateSubtotal, calculateTotal, ComboDiscount } from '@/services/cart';
import { type Producto } from '@/actions/products';

const CART_STORAGE_KEY = 'pollos-elbrujo-cart';

interface CartContextType {
  cart: CartItem[];
  addItem: (producto: Producto, cantidad?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, cantidad: number) => void;
  clearCart: () => void;
  subtotal: number;
  comboDiscount: ComboDiscount;
  shippingCost: number;
  total: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const shippingCost = 1000;
  const discountPercentage = 10;

  // Load cart from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    console.log('CartProvider: Loading cart from localStorage:', stored);
    if (stored) {
      try {
        const parsedCart = JSON.parse(stored);
        if (Array.isArray(parsedCart)) {
          console.log('CartProvider: Cart loaded successfully:', parsedCart);
          setCart(parsedCart);
        }
      } catch (e) {
        console.error('Error loading cart:', e);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (cart.length > 0) {
      console.log('CartProvider: Saving cart to localStorage:', cart);
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } else {
      // Opcional: limpiar localStorage si el carrito está vacío? 
      // O podríamos querer persistir un array vacío.
      // Dejémoslo con persistencia vacía.
       localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
    }
  }, [cart]);

  const addItem = (producto: Producto, cantidad: number = 1) => {
    console.log('CartProvider: addItem called', producto, cantidad);
    setCart(prev => {
      const existing = prev.find(item => item.producto.id === producto.id);
      
      if (existing) {
        console.log('CartProvider: Product exists, updating quantity');
        return prev.map(item =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + cantidad }
            : item
        );
      }
      
      console.log('CartProvider: Adding new product');
      return [...prev, { producto, cantidad }];
    });
  };

  const removeItem = (productId: string) => {
    console.log('CartProvider: removeItem called', productId);
    setCart(prev => prev.filter(item => item.producto.id !== productId));
  };

  const updateQuantity = (productId: string, cantidad: number) => {
    console.log('CartProvider: updateQuantity called', productId, cantidad);
    if (cantidad <= 0) {
      removeItem(productId);
      return;
    }

    setCart(prev =>
      prev.map(item =>
        item.producto.id === productId
          ? { ...item, cantidad }
          : item
      )
    );
  };

  const clearCart = () => {
    console.log('CartProvider: clearCart called');
    setCart([]);
    localStorage.removeItem(CART_STORAGE_KEY);
  };

  const subtotal = calculateSubtotal(cart);
  const comboDiscount = checkComboDiscount(cart, discountPercentage);
  const total = calculateTotal(cart, shippingCost, comboDiscount);
  const itemCount = cart.reduce((sum, item) => sum + item.cantidad, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        subtotal,
        comboDiscount,
        shippingCost,
        total,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
}
