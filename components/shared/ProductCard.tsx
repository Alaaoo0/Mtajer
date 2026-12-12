'use client';
import { ShoppingCart, Heart } from 'lucide-react';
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
    <div className="bg-white rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-lg transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col relative">
      
      <button 
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} 
        className={`absolute top-2 left-2 z-10 p-1.5 rounded-full bg-white shadow-sm border border-gray-50 transition-all ${isFav ? 'text-red-500' : 'text-gray-300 hover:text-red-500'}`}
      >
        <Heart size={16} fill={isFav ? "currentColor" : "none"} />
      </button>

      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden aspect-square bg-white block p-2">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
      </Link>
      
      <div className="p-3 flex flex-col flex-grow justify-between" dir="rtl">
        <div className="text-center mb-2">
          <h3 className="text-sm md:text-base font-bold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
          <div className="flex items-center justify-center gap-1 mb-2">
            <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{product.category || 'عام'}</span>
            <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">kg</span>
          </div>
          <p className="text-green-600 font-black text-lg">{product.price.toLocaleString()} <span className="text-xs">ل.ل</span></p>
        </div>
        
        <button onClick={() => addToCart(product)} className="w-full bg-[#16a34a] text-white py-2 rounded-lg font-bold text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-2">
          <ShoppingCart size={16} /> أضف
        </button>
      </div>
    </div>
  );
}
