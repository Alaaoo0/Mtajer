'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type CartItem = { id: string; name: string; price: number; image: string; quantity: number; };
type CartContextType = {
  cart: CartItem[];
  addToCart: (product: any) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  total: number;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children, storeSlug }: { children: ReactNode, storeSlug: string }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // تحميل السلة من الـ Local Storage عند بدء التشغيل
  useEffect(() => {
    const savedCart = localStorage.getItem(`cart_${storeSlug}`);
    if (savedCart) setCart(JSON.parse(savedCart));
    setIsLoaded(true);
  }, [storeSlug]);

  // حفظ السلة في الـ Local Storage عند كل تغيير
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(`cart_${storeSlug}`, JSON.stringify(cart));
    }
  }, [cart, storeSlug, isLoaded]);

  const addToCart = (product: any) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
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
