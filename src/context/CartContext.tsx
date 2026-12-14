'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { CartItem, Product } from '@/types';
import { cartStore } from '@/lib/store';

interface CartContextType {
  items: CartItem[];
  isLoading: boolean;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
  getTax: () => number;
  getShipping: () => number;
  getTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setItems(cartStore.get());
    setIsLoading(false);
  }, []);

  const refresh = () => setItems(cartStore.get());

  const addItem = (product: Product, quantity = 1) => {
    cartStore.add(product, quantity);
    refresh();
  };

  const removeItem = (productId: string) => {
    cartStore.remove(productId);
    refresh();
  };

  const updateQuantity = (productId: string, quantity: number) => {
    cartStore.updateQuantity(productId, quantity);
    refresh();
  };

  const clearCart = () => {
    cartStore.clear();
    refresh();
  };

  const getTotalItems = () => items.reduce((sum, item) => sum + item.quantity, 0);

  const getSubtotal = () => 
    items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const getTax = () => Math.round(getSubtotal() * 0.19);

  const getShipping = () => getSubtotal() > 500000 ? 0 : 15000;

  const getTotal = () => getSubtotal() + getTax() + getShipping();

  return (
    <CartContext.Provider value={{
      items,
      isLoading,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getTotalItems,
      getSubtotal,
      getTax,
      getShipping,
      getTotal,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}