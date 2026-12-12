'use client';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from './CartContext';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();
  const params = useParams();
  const storeSlug = params.storeSlug as string;

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden border border-gray-100 flex flex-col">
      <Link href={`/${storeSlug}/product/${product.id}`} className="relative overflow-hidden h-64 bg-gray-50 block">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        {product.isNew && <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">جديد</span>}
      </Link>
      <div className="p-4 text-center flex flex-col flex-grow justify-between" dir="rtl">
        <div>
          <div className="flex justify-center items-center gap-1 mb-2 text-yellow-400">
            <Star size={14} fill="currentColor" />
            <span className="text-sm text-gray-600 font-medium">{product.rating || 5}</span>
          </div>
          <Link href={`/${storeSlug}/product/${product.id}`}>
            <h3 className="text-lg font-bold text-gray-800 mb-1 hover:text-blue-600 transition">{product.name}</h3>
          </Link>
          <p className="text-blue-600 font-extrabold text-xl mb-4">{product.price.toLocaleString()} ل.ل</p>
        </div>
        <button onClick={() => addToCart(product)} className="w-full bg-blue-50 text-blue-600 py-2 rounded-lg font-bold hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center gap-2">
          <ShoppingCart size={18} /> أضف للسلة
        </button>
      </div>
    </div>
  );
}
