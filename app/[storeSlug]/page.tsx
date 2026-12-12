import { db } from '@/lib/db';
import StoreClient from './StoreClient';
import { notFound } from 'next/navigation';

// تفعيل الكاش لتسريع التحميل الأولي
export const revalidate = 60; 

export default async function StorePage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;

  // بنجيب أول 12 منتج بس عشان الصفحة تفتح بسرعة الصاروخ
  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { 
      sections: true,
      products: { take: 12, orderBy: { createdAt: 'desc' } }
    }
  });

  if (!storeData) notFound();
  if (!storeData.isActive) return <div className="p-10 text-center text-red-500 font-bold" dir="rtl">المتجر مجمد مؤقتاً</div>;

  const totalProductsCount = await db.product.count({ where: { storeId: storeData.id } });

  return <StoreClient initialStoreData={storeData} storeSlug={storeSlug} totalProductsCount={totalProductsCount} />;
}
