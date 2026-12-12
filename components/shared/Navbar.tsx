'use client';
import { Search, ShoppingCart, User, Menu, Heart } from 'lucide-react';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export function Navbar({ storeName, storeSlug, logo, primaryColor }: { storeName: string, storeSlug?: string, logo?: string, primaryColor?: string }) {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && storeSlug) {
      router.push(`/${storeSlug}?q=${searchQuery}`);
    }
  };

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50" dir="rtl">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Menu className="md:hidden cursor-pointer text-gray-600" />
          <Link href={storeSlug ? `/${storeSlug}` : '/'} className="flex items-center gap-2">
            {logo && <img src={logo} alt={storeName} className="h-10 w-auto object-contain" />}
            <span style={{ color: primaryColor || '#2563eb' }} className="text-2xl font-extrabold">{storeName}</span>
          </Link>
        </div>
        
        <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-2 w-1/3">
          <button type="submit"><Search size={18} className="text-gray-400 ml-2 hover:text-blue-600 transition" /></button>
          <input 
            type="text" 
            placeholder="ابحث عن منتج..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none w-full text-sm" 
          />
        </form>

        <div className="flex items-center gap-5 text-gray-600">
          <Link href={`/${storeSlug}/wishlist`} className="relative cursor-pointer hover:text-red-500 transition">
            <Heart size={24} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">{wishlist.length}</span>
            )}
          </Link>
          <Link href={`/${storeSlug}/cart`} className="relative cursor-pointer hover:opacity-80 transition">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span style={{ backgroundColor: primaryColor || '#ef4444' }} className="absolute -top-2 -right-2 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">{cartCount}</span>
            )}
          </Link>
          <Link href="/login" target="_blank" className="flex items-center gap-2 cursor-pointer hover:text-blue-600 transition">
            <User size={24} />
            <span className="text-sm font-semibold hidden md:block">دخول التجار</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
