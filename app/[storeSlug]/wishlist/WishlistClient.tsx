'use client';
import { useWishlist } from '@/components/shared/WishlistContext';
import { ProductCard } from '@/components/shared/ProductCard';
import Link from 'next/link';
import { ArrowRight, Heart } from 'lucide-react';

export default function WishlistClient({ storeSlug, primaryColor }: { storeSlug: string, primaryColor: string }) {
  const { wishlist } = useWishlist();

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex items-center gap-4 mb-8">
          <Heart size={32} className="text-red-500" fill="currentColor" />
          <h1 className="text-3xl font-extrabold text-gray-900">مفضلتي</h1>
        </div>
        
        {wishlist.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm text-center">
            <p className="text-gray-500 text-xl mb-6">قائمة المفضلة فاضية!</p>
            <Link href={`/${storeSlug}`} style={{ backgroundColor: primaryColor }} className="text-white px-8 py-3 rounded-lg font-bold hover:opacity-90 transition inline-flex items-center gap-2">
              <ArrowRight size={20} /> تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
