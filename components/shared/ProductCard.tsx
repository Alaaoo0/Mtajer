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
  const isOutOfStock = product.stock <= 0;
  const hasDiscount = product.salePrice && product.salePrice < product.price;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      toast.error('عذراً، هذا المنتج نفذ من المخزون!');
      return;
    }
    addToCart(product);
    toast.success('تمت الإضافة إلى السلة!', { icon: '🛒' });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col relative">
      
      <button onClick={(e) => { e.preventDefault(); toggleWishlist(product); }} className={`absolute top-2 left-2 z-10 p-1.5 rounded-full backdrop-blur-md transition-all shadow-sm ${isFav ? 'bg-red-50 text-red-500' : 'bg-white/80 text-gray-400 hover:text-red-500'}`}>
        <Heart size={16} fill={isFav ? "currentColor" : "none"} />
      </button>

      {hasDiscount && (
        <span className="absolute top-2 right-2 z-10 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-md">
          خصم {Math.round(((product.price - product.salePrice) / product.price) * 100)}%
        </span>
      )}

      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden aspect-square bg-gray-50 block p-2 md:p-4">
        <img src={product.image} alt={product.name} loading="lazy" className={`w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 ${isOutOfStock ? 'opacity-50 grayscale' : ''}`} />
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold">نفذت الكمية</span>
          </div>
        )}
      </Link>
      
      <div className="p-3 flex flex-col flex-grow justify-between" dir="rtl">
        <div className="text-center mb-2">
          <h3 className="text-sm font-bold text-gray-800 mb-1 line-clamp-1">{product.name}</h3>
          
          {hasDiscount ? (
            <div className="flex items-center justify-center gap-2">
              <span className="text-gray-400 line-through text-xs">{product.price.toLocaleString()}</span>
              <span className="text-green-600 font-black text-lg">{product.salePrice.toLocaleString()} <span className="text-[10px]">ل.ل</span></span>
            </div>
          ) : (
            <p className="text-green-600 font-black text-lg">{product.price.toLocaleString()} <span className="text-[10px]">ل.ل</span></p>
          )}
        </div>
        
        <button onClick={handleAddToCart} disabled={isOutOfStock} className={`w-full py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-colors ${isOutOfStock ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-[#16a34a] text-white hover:bg-green-700 shadow-sm'}`}>
          <ShoppingCart size={14} /> {isOutOfStock ? 'نفذ' : 'أضف'}
        </button>
      </div>
    </div>
  );
}
