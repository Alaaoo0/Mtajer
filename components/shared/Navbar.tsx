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
    <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100" dir="rtl">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Menu className="md:hidden cursor-pointer text-gray-600" />
          <Link href={storeSlug ? `/${storeSlug}` : '/'} className="flex items-center gap-3">
            {logo && <img src={logo} alt={storeName} className="h-10 w-10 md:h-12 md:w-12 object-contain rounded-md border border-gray-100 p-1 bg-white" />}
            <span className="text-2xl font-black text-gray-900 tracking-tight">{storeName}</span>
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

        <div className="flex items-center gap-5 text-gray-700">
          <Link href={`/${storeSlug}/wishlist`} className="relative cursor-pointer hover:text-red-500 transition">
            <Heart size={24} />
            {wishlist.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{wishlist.length}</span>
            )}
          </Link>
          <Link href={`/${storeSlug}/cart`} className="relative cursor-pointer hover:text-gray-900 transition">
            <ShoppingCart size={24} />
            {cartCount > 0 && (
              <span style={{ backgroundColor: primaryColor || '#000' }} className="absolute -top-2 -right-2 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">{cartCount}</span>
            )}
          </Link>
          <Link href="/${storeSlug}/track" target="_blank" className="hidden md:flex items-center gap-2 cursor-pointer hover:text-blue-600 transition font-bold text-sm">
            <User size={20} /> دخول
          </Link>
        </div>
      </div>
    </nav>
  );
}
