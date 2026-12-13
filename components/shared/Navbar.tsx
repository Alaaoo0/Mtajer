'use client';
import { Search, ShoppingCart, User, Menu, Heart, X, Home } from 'lucide-react';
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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && storeSlug) {
      router.push(`/${storeSlug}?q=${searchQuery}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-100" dir="rtl">
        <div className="container mx-auto px-4 md:px-6 py-3 md:py-4 flex justify-between items-center">
          
          <div className="flex items-center gap-3 md:gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-700 hover:text-gray-900 transition p-1">
              <Menu size={26} />
            </button>

            <Link href={storeSlug ? `/${storeSlug}` : '/'} className="flex items-center gap-3">
              {logo ? (
                <img src={logo} alt={storeName} className="h-9 w-9 md:h-11 md:w-11 object-contain rounded-xl border border-gray-100 p-1 bg-white shadow-sm" />
              ) : (
                <div className="h-9 w-9 md:h-11 md:w-11 rounded-xl flex items-center justify-center text-white shadow-md" style={{ backgroundColor: primaryColor || '#2563eb' }}>
                  <Home size={20} />
                </div>
              )}
              <span className="text-xl md:text-2xl font-black text-gray-900 tracking-tight truncate max-w-[150px] md:max-w-none">{storeName}</span>
            </Link>
          </div>
          
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-50/80 border border-gray-200 rounded-2xl px-4 py-2 w-1/3 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
            <button type="submit"><Search size={18} className="text-gray-400 ml-2 hover:text-blue-600 transition" /></button>
            <input 
              type="text" 
              placeholder="ابحث عن منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none w-full text-sm font-medium" 
            />
          </form>

          <div className="flex items-center gap-3 md:gap-6 text-gray-700">
            <Link href={`/${storeSlug}/wishlist`} className="relative cursor-pointer hover:text-red-500 transition group">
              <Heart size={22} className="md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white">{wishlist.length}</span>
              )}
            </Link>
            <Link href={`/${storeSlug}/cart`} className="relative cursor-pointer hover:text-gray-900 transition group">
              <ShoppingCart size={22} className="md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span style={{ backgroundColor: primaryColor || '#16a34a' }} className="absolute -top-1.5 -right-1.5 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">{cartCount}</span>
              )}
            </Link>
            <Link href={`/${storeSlug}/account`} className="hidden md:flex items-center gap-2 cursor-pointer hover:text-blue-600 transition font-bold text-sm bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
              <User size={18} /> حسابي
            </Link>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu Drawer (كما هو مع تحسينات طفيفة) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          <div className="absolute top-0 right-0 w-[80%] max-w-sm h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-2">
                 {logo && <img src={logo} className="h-8 w-8 object-contain" alt="Logo" />}
                 <span className="font-black text-xl text-gray-900">{storeName}</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500 hover:text-red-500 p-2 bg-white rounded-full shadow-sm"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link href={`/${storeSlug}`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 font-bold text-gray-700 transition"><Home size={20} /> الرئيسية</Link>
              <Link href={`/${storeSlug}/account`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 font-bold text-gray-700 transition"><User size={20} /> حسابي</Link>
              <Link href={`/${storeSlug}/wishlist`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-red-50 hover:text-red-600 font-bold text-gray-700 transition"><Heart size={20} /> مفضلتي</Link>
              <Link href={`/${storeSlug}/cart`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 hover:text-green-700 font-bold text-gray-700 transition"><ShoppingCart size={20} /> سلة المشتريات</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
