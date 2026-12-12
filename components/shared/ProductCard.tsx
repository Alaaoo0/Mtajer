'use client';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const params = useParams();
  const storeSlug = params.storeSlug as string;
  const isFav = isInWishlist(product.id);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col relative">
      <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} className={`absolute top-3 left-3 z-10 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${isFav ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500'}`}>
        <Heart size={18} fill={isFav ? "currentColor" : "none"} />
      </button>

      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden aspect-square bg-gray-50 block p-4">
        {/* ضفنا loading="lazy" عشان الصور تنزل بس لما المستخدم يوصلها */}
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
      </Link>
      
      <div className="p-4 flex flex-col flex-grow justify-between" dir="rtl">
        <div className="text-center mb-3">
          <h3 className="text-sm md:text-base font-bold text-gray-800 mb-2 hover:text-green-600 transition line-clamp-1">{product.name}</h3>
          <span className="text-xs text-gray-400 block mb-2">{product.category || 'عام'}</span>
          <p className="text-green-600 font-black text-lg">{product.price.toLocaleString()} <span className="text-xs">ل.ل</span></p>
        </div>
        
        <button onClick={() => addToCart(product)} className="w-full bg-green-600 text-white py-2.5 rounded-xl font-bold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-green-200">
          <ShoppingCart size={16} /> أضف للسلة
        </button>
      </div>
    </div>
  );
}
