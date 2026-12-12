'use client';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

export function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const params = useParams();
  const storeSlug = params.storeSlug as string;
  const isFav = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('تمت الإضافة إلى السلة بنجاح!', {
      icon: '🛒',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col relative">
      
      <button 
        onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} 
        className={`absolute top-2 left-2 md:top-3 md:left-3 z-10 p-1.5 md:p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${isFav ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500'}`}
      >
        <Heart size={16} className="md:w-[18px] md:h-[18px]" fill={isFav ? "currentColor" : "none"} />
      </button>

      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden aspect-square bg-gray-50 block p-2 md:p-4">
        <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
      </Link>
      
      <div className="p-2 md:p-4 flex flex-col flex-grow justify-between" dir="rtl">
        <div className="text-center mb-2">
          <h3 className="text-xs md:text-base font-bold text-gray-800 mb-1 hover:text-green-600 transition line-clamp-1">{product.name}</h3>
          <p className="text-green-600 font-black text-sm md:text-lg">{product.price.toLocaleString()} <span className="text-[10px] md:text-xs">ل.ل</span></p>
        </div>
        
        <button onClick={handleAddToCart} className="w-full bg-[#16a34a] text-white py-1.5 md:py-2.5 rounded-lg md:rounded-xl font-bold text-xs md:text-sm hover:bg-green-700 transition-colors flex items-center justify-center gap-1 md:gap-2 shadow-sm">
          <ShoppingCart size={14} className="md:w-4 md:h-4" /> أضف
        </button>
      </div>
    </div>
  );
}
