import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Star, Truck, ShieldCheck, ArrowRight } from 'lucide-react';
import AddToCartBtn from './AddToCartBtn';
import AddReviewForm from './AddReviewForm';
import { ProductCard } from '@/components/shared/ProductCard';
import Link from 'next/link';

export default async function ProductDetails({ params }: { params: Promise<{ storeSlug: string, id: string }> }) {
  const { storeSlug, id } = await params;

  const product = await db.product.findUnique({
    where: { id },
    include: { store: true, reviews: { orderBy: { createdAt: 'desc' } } }
  });

  if (!product || product.store.slug !== storeSlug) notFound();

  // جلب منتجات ذات صلة من نفس القسم
  const relatedProducts = await db.product.findMany({
    where: { storeId: product.storeId, id: { not: product.id }, category: product.category },
    take: 4
  });

  const avgRating = product.reviews.length > 0 
    ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
    : "5.0";

  const color = product.store.primaryColor || '#16a34a';

  return (
    <div className="min-h-screen bg-white font-sans pb-20" dir="rtl">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        
        {/* مسار التنقل */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href={`/${storeSlug}`} className="hover:text-gray-900 transition">الرئيسية</Link>
          <span>/</span>
          <span className="text-gray-900 font-bold">{product.category || 'عام'}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {/* صورة المنتج */}
          <div className="bg-gray-50 rounded-3xl overflow-hidden h-[400px] md:h-[600px] border border-gray-100 shadow-sm relative group">
            <img src={product.image} alt={product.name} className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-500" />
          </div>

          {/* تفاصيل المنتج */}
          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} fill={i < Math.round(Number(avgRating)) ? "currentColor" : "none"} className={i < Math.round(Number(avgRating)) ? "text-yellow-400" : "text-gray-300"} />
                ))}
              </div>
              <span className="text-gray-900 font-bold text-lg">{avgRating}</span>
              <span className="text-gray-500 text-sm">({product.reviews.length} تقييم)</span>
            </div>

            <p className="text-4xl font-black mb-8" style={{ color }}>{product.price.toLocaleString()} <span className="text-xl text-gray-500 font-bold">ل.ل</span></p>
            
            <p className="text-gray-600 leading-relaxed mb-8 text-lg border-t border-b py-6">
              {product.description || "هذا المنتج مصمم بعناية فائقة ليلبي احتياجاتك. جودة عالية وأداء ممتاز، لا تفوت الفرصة للحصول عليه اليوم."}
            </p>

            <div className="space-y-4 mb-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="flex items-center gap-3 text-gray-700 font-bold">
                <Truck className="text-green-500" size={24} /> توصيل سريع خلال 24-48 ساعة
              </div>
              <div className="flex items-center gap-3 text-gray-700 font-bold">
                <ShieldCheck className="text-blue-500" size={24} /> ضمان استرجاع لمدة 14 يوم
              </div>
            </div>

            <AddToCartBtn product={product} />
          </div>
        </div>

        {/* المنتجات ذات الصلة */}
        {relatedProducts.length > 0 && (
          <div className="border-t pt-16 mb-16">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-black text-gray-900">منتجات مشابهة</h2>
              <Link href={`/${storeSlug}?category=${product.category}`} className="text-sm font-bold flex items-center gap-1 hover:underline" style={{ color }}>
                عرض الكل <ArrowRight size={16} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* التقييمات */}
        <div className="border-t pt-16">
          <h2 className="text-3xl font-black text-gray-900 mb-10">آراء الزبائن</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6">
              {product.reviews.length === 0 ? (
                <div className="text-gray-500 bg-gray-50 p-10 rounded-2xl text-center border border-gray-100">
                  <p className="text-lg">لا توجد تقييمات بعد.</p>
                  <p className="text-sm mt-2">كن أول من يقيم هذا المنتج!</p>
                </div>
              ) : (
                product.reviews.map(review => (
                  <div key={review.id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-gray-900 text-lg">{review.name}</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-yellow-400" : "text-gray-300"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                    <p className="text-xs text-gray-400 mt-4">{new Date(review.createdAt).toLocaleDateString('ar-EG')}</p>
                  </div>
                ))
              )}
            </div>
            
            <div>
              <AddReviewForm productId={product.id} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
