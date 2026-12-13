'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type CartItem = { 
  id: string; 
  name: string; 
  price: number; 
  image: string; 
  quantity: number; 
  variantId?: string; 
  variantName?: string; 
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: string, variantId?: string) => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children, storeSlug }: { children: ReactNode, storeSlug: string }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${storeSlug}`);
    if (savedCart) setCart(JSON.parse(savedCart));
    setIsLoaded(true);
  }, [storeSlug]);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(`cart_${storeSlug}`, JSON.stringify(cart));
    }
  }, [cart, storeSlug, isLoaded]);

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => 
        item.id === product.id && item.variantId === product.variantId
      );
      if (existing) {
        return prev.map((item) => 
          item.id === product.id && item.variantId === product.variantId 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        image: product.image, 
        quantity: 1,
        variantId: product.variantId,
        variantName: product.variantName
      }];
    });
  };

  const removeFromCart = (id: string, variantId?: string) => {
    setCart((prev) => prev.filter((item) => 
      !(item.id === id && item.variantId === variantId)
    ));
  };

  const clearCart = () => setCart([]);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
