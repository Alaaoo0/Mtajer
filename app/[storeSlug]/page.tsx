export const revalidate = 60; // تحديث الكاش كل 60 ثانية
import { db } from '@/lib/db';
import StoreClient from './StoreClient';
import { notFound } from 'next/navigation';

export default async function StorePage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;

  // بنجيب المنتجات مرة وحدة بس لما الصفحة تفتح
  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { 
      sections: true,
      products: { take: 50, orderBy: { createdAt: 'desc' } }
    }
  });

  if (!storeData) notFound();
  if (!storeData.isActive) return <div className="p-10 text-center text-red-500 font-bold" dir="rtl">المتجر مجمد مؤقتاً</div>;

  return <StoreClient initialStoreData={storeData} storeSlug={storeSlug} />;
}
