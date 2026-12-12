'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type WishlistContextType = {
  wishlist: any[];
  toggleWishlist: (product: any) => void;
  isInWishlist: (id: string) => boolean;
};

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children, storeSlug }: { children: ReactNode, storeSlug: string }) {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(`wishlist_${storeSlug}`);
    if (saved) setWishlist(JSON.parse(saved));
    setIsLoaded(true);
  }, [storeSlug]);

  useEffect(() => {
    if (isLoaded) localStorage.setItem(`wishlist_${storeSlug}`, JSON.stringify(wishlist));
  }, [wishlist, storeSlug, isLoaded]);

  const toggleWishlist = (product: any) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  };

  const isInWishlist = (id: string) => wishlist.some((item) => item.id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
}
