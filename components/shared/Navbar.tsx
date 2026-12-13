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
  const color = primaryColor || '#2563eb';

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim() && storeSlug) {
      router.push(`/${storeSlug}?q=${searchQuery}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* الشريط العلوي الفخم */}
      <nav className="bg-white/90 backdrop-blur-xl sticky top-0 z-50 border-b border-gray-100 shadow-[0_4px_30px_rgba(0,0,0,0.03)]" dir="rtl">
        <div className="container mx-auto px-3 md:px-6 h-16 md:h-20 flex justify-between items-center">
          
          {/* اللوجو وزر القائمة */}
          <div className="flex items-center gap-3 md:gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-700 hover:text-gray-900 transition p-2 bg-gray-50 hover:bg-gray-100 rounded-xl">
              <Menu size={22} />
            </button>

            <Link href={storeSlug ? `/${storeSlug}` : '/'} className="flex items-center gap-3 group">
              {logo ? (
                <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl overflow-hidden shadow-sm border border-gray-100 p-0.5 bg-white group-hover:scale-105 transition-transform">
                   <img src={logo} alt={storeName} className="w-full h-full object-contain rounded-xl" />
                </div>
              ) : (
                <div className="h-10 w-10 md:h-12 md:w-12 rounded-2xl flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform" style={{ background: `linear-gradient(135deg, ${color}, ${color}dd)` }}>
                  <Home size={22} />
                </div>
              )}
              <span className="text-xl md:text-2xl font-black text-gray-900 tracking-tight truncate max-w-[130px] md:max-w-none group-hover:text-gray-700 transition-colors">{storeName}</span>
            </Link>
          </div>
          
          {/* البحث للكمبيوتر */}
          <form onSubmit={handleSearch} className="hidden md:flex items-center bg-gray-100/50 border border-gray-200 rounded-full px-5 py-2.5 w-1/3 focus-within:bg-white focus-within:ring-2 focus-within:ring-gray-100 transition-all">
            <button type="submit"><Search size={18} className="text-gray-400 ml-2 hover:text-gray-900 transition" /></button>
            <input 
              type="text" 
              placeholder="ابحث عن منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none w-full text-sm font-medium placeholder-gray-400" 
            />
          </form>

          {/* الأيقونات */}
          <div className="flex items-center gap-1 md:gap-3 text-gray-600">
            <Link href={`/${storeSlug}/wishlist`} className="relative p-2.5 rounded-full hover:bg-red-50 hover:text-red-500 transition-all group">
              <Heart size={22} className="md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">{wishlist.length}</span>
              )}
            </Link>
            
            <Link href={`/${storeSlug}/cart`} className="relative p-2.5 rounded-full hover:bg-green-50 hover:text-green-600 transition-all group">
              <ShoppingCart size={22} className="md:w-6 md:h-6 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span style={{ backgroundColor: color }} className="absolute top-1 right-1 text-white text-[10px] font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">{cartCount}</span>
              )}
            </Link>

            <Link href={`/${storeSlug}/account`} className="hidden md:flex items-center gap-2 cursor-pointer hover:bg-gray-100 transition-all font-bold text-sm bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-800 ml-2">
              <User size={18} /> حسابي
            </Link>
          </div>
        </div>

        {/* البحث للموبايل */}
        <div className="md:hidden px-3 pb-3">
           <form onSubmit={handleSearch} className="flex items-center bg-gray-100 rounded-xl px-3 py-2.5 border border-transparent focus-within:border-gray-200 focus-within:bg-white transition-all">
            <Search size={16} className="text-gray-400 ml-2" />
            <input 
              type="text" 
              placeholder="ابحث..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent outline-none w-full text-sm placeholder-gray-400 font-medium" 
            />
          </form>
        </div>
      </nav>

      {/* القائمة الجانبية للموبايل (Drawer) */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          <div className="absolute top-0 right-0 w-[80%] max-w-sm h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300">
            <div className="p-4 flex justify-between items-center border-b border-gray-100 bg-gray-50">
              <div className="flex items-center gap-2">
                 {logo && <img src={logo} className="h-8 w-8 object-contain rounded-lg" alt="Logo" />}
                 <span className="font-black text-xl text-gray-900">{storeName}</span>
              </div>
              <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500 hover:text-red-500 p-2 bg-white rounded-full shadow-sm">
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              <Link href={`/${storeSlug}`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 font-bold text-gray-700 transition">
                <Home size={20} /> الرئيسية
              </Link>
              <Link href={`/${storeSlug}/account`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 font-bold text-gray-700 transition">
                <User size={20} /> حسابي
              </Link>
              <Link href={`/${storeSlug}/wishlist`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-red-50 hover:text-red-600 font-bold text-gray-700 transition">
                <Heart size={20} /> مفضلتي
              </Link>
              <Link href={`/${storeSlug}/cart`} onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 p-3.5 rounded-xl hover:bg-green-50 hover:text-green-700 font-bold text-gray-700 transition">
                <ShoppingCart size={20} /> سلة المشتريات
              </Link>
            </div>
            
            <div className="p-4 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400">© {new Date().getFullYear()} {storeName}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
