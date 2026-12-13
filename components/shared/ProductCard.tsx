'use client';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from './CartContext';
import { useWishlist } from './WishlistContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

export function ProductCard({ product, usdRate = 89500 }: { product: any, usdRate?: number }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const params = useParams();
  const storeSlug = params.storeSlug as string;
  const isFav = isInWishlist(product.id);
  const isOutOfStock = product.stock <= 0;
  
  const priceInUSD = (product.price / usdRate).toFixed(2);
  const salePriceInUSD = product.salePrice ? (product.salePrice / usdRate).toFixed(2) : null;
  const hasDiscount = salePriceInUSD && Number(salePriceInUSD) < Number(priceInUSD);

  const handleAddToCart = () => {
    if (isOutOfStock) {
      toast.error('عذراً، هذا المنتج نفذ من المخزون!');
      return;
    }
    addToCart(product);
    toast.success('تمت الإضافة إلى السلة!', { icon: '🛒' });
  };

  return (
    <div className="bg-white rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col relative">
      
      <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} className={`absolute top-3 left-3 z-10 p-2 rounded-full backdrop-blur-md transition-all shadow-sm ${isFav ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500 hover:bg-white'}`}>
        <Heart size={18} fill={isFav ? "currentColor" : "none"} />
      </button>

      {hasDiscount && (
        <span className="absolute top-3 right-3 z-10 bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-lg shadow-md">
          خصم {Math.round(((Number(priceInUSD) - Number(salePriceInUSD)) / Number(priceInUSD)) * 100)}%
        </span>
      )}

      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden aspect-square bg-gray-50/50 block p-4">
        <img src={product.image} alt={product.name} loading="lazy" className={`w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ease-out ${isOutOfStock ? 'opacity-40 grayscale' : ''}`} />
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-black/70 backdrop-blur-sm text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg">نفذت الكمية</span>
          </div>
        )}
      </Link>
      
      <div className="p-4 flex flex-col flex-grow justify-between" dir="rtl">
        <div className="text-center mb-3">
          <h3 className="text-sm md:text-base font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">{product.name}</h3>
          
          {hasDiscount ? (
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-400 line-through text-xs">${priceInUSD}</span>
              <span className="text-green-600 font-black text-lg">${salePriceInUSD}</span>
            </div>
          ) : (
            <p className="text-green-600 font-black text-lg">${priceInUSD}</p>
          )}
        </div>
        
        <button onClick={handleAddToCart} disabled={isOutOfStock} className={`w-full py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${isOutOfStock ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-black shadow-md hover:shadow-lg'}`}>
          <ShoppingCart size={16} /> {isOutOfStock ? 'نفذ' : 'أضف للسلة'}
        </button>
      </div>
    </div>
  );
}
