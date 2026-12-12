import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import AddToCartBtn from './AddToCartBtn';
import { Star, Truck, ShieldCheck } from 'lucide-react';
import AddReviewForm from './AddReviewForm';
import { ProductCard } from '@/components/shared/ProductCard';

export default async function ProductDetails({ params }: { params: Promise<{ storeSlug: string, id: string }> }) {
  const { storeSlug, id } = await params;

  const product = await db.product.findUnique({
    where: { id },
    include: { store: true, reviews: { orderBy: { createdAt: 'desc' } } }
  });

  if (!product || product.store.slug !== storeSlug) notFound();

  // جلب منتجات ذات صلة من نفس المتجر
  const relatedProducts = await db.product.findMany({
    where: { storeId: product.storeId, id: { not: product.id } },
    take: 4
  });

  const avgRating = product.reviews.length > 0 
    ? (product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length).toFixed(1)
    : "5.0";

  return (
    <div className="min-h-screen bg-white py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* صورة المنتج */}
          <div className="bg-gray-50 rounded-2xl overflow-hidden h-[500px] border border-gray-100 shadow-sm">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
          </div>

          {/* تفاصيل المنتج */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-2 mb-6 text-yellow-400">
              <Star fill="currentColor" size={20} />
              <span className="text-gray-900 font-bold text-lg">{avgRating}</span>
              <span className="text-gray-500 text-sm">({product.reviews.length} تقييم)</span>
            </div>

            <p className="text-4xl font-extrabold text-blue-600 mb-8">{product.price.toLocaleString()} ل.ل</p>
            
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              {product.description || "هذا المنتج مصمم بعناية فائقة ليلبي احتياجاتك. جودة عالية وأداء ممتاز، لا تفوت الفرصة للحصول عليه اليوم."}
            </p>

            <div className="space-y-4 mb-8 bg-gray-50 p-4 rounded-xl">
              <div className="flex items-center gap-3 text-gray-700 font-bold">
                <Truck className="text-green-500" /> توصيل سريع خلال 24-48 ساعة
              </div>
              <div className="flex items-center gap-3 text-gray-700 font-bold">
                <ShieldCheck className="text-blue-500" /> ضمان استرجاع لمدة 14 يوم
              </div>
            </div>

            <AddToCartBtn product={product} />
          </div>
        </div>

        {/* قسم المنتجات ذات الصلة */}
        {relatedProducts.length > 0 && (
          <div className="border-t pt-12 mb-16">
            <h2 className="text-2xl font-extrabold text-gray-900 mb-6">منتجات قد تعجبك</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}

        {/* قسم التقييمات */}
        <div className="border-t pt-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-8">آراء الزبائن</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {product.reviews.length === 0 ? (
                <p className="text-gray-500 bg-gray-50 p-6 rounded-xl text-center">لا توجد تقييمات بعد. كن أول من يقيم هذا المنتج!</p>
              ) : (
                product.reviews.map(review => (
                  <div key={review.id} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-bold text-gray-800">{review.name}</h4>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill={i < review.rating ? "currentColor" : "none"} className={i < review.rating ? "text-yellow-400" : "text-gray-300"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-600">{review.comment}</p>
                    <p className="text-xs text-gray-400 mt-2">{new Date(review.createdAt).toLocaleDateString('ar-EG')}</p>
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
