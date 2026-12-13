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
      <div className="container mx-auto px-3 md:px-6 py-3 md:py-4 flex justify-between items-center">
        
        <div className="flex items-center gap-2 md:gap-4">
          <Menu className="md:hidden cursor-pointer text-gray-600" size={24} />
          <Link href={storeSlug ? `/${storeSlug}` : '/'} className="flex items-center gap-2">
            {logo && <img src={logo} alt={storeName} className="h-8 w-8 md:h-10 md:w-10 object-contain rounded-md border border-gray-100 p-1 bg-white" />}
            <span className="text-xl md:text-2xl font-black text-gray-900 tracking-tight truncate max-w-[120px] md:max-w-none">{storeName}</span>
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

        <div className="flex items-center gap-3 md:gap-5 text-gray-700">
          <Link href={`/${storeSlug}/account`} className="hidden md:flex items-center gap-2 cursor-pointer hover:text-blue-600 transition font-bold text-sm">
            <User size={22} className="md:w-6 md:h-6" /> حسابي
          </Link>
          <Link href={`/${storeSlug}/wishlist`} className="relative cursor-pointer hover:text-red-500 transition">
            <Heart size={22} className="md:w-6 md:h-6" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white">{wishlist.length}</span>
            )}
          </Link>
          <Link href={`/${storeSlug}/cart`} className="relative cursor-pointer hover:text-gray-900 transition">
            <ShoppingCart size={22} className="md:w-6 md:h-6" />
            {cartCount > 0 && (
              <span style={{ backgroundColor: primaryColor || '#16a34a' }} className="absolute -top-1.5 -right-1.5 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white">{cartCount}</span>
            )}
          </Link>
        </div>
      </div>

      {/* شريط البحث على الموبايل */}
      <div className="md:hidden px-3 pb-3">
         <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-xl px-3 py-2">
          <Search size={16} className="text-gray-400 ml-2" />
          <input 
            type="text" 
            placeholder="ابحث عن منتج..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent outline-none w-full text-sm" 
          />
        </form>
      </div>
    </nav>
  );
}
