import { db } from '@/lib/db';
import StoreClient from './StoreClient';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic'; 

export default async function StorePage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;

  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { 
      sections: { orderBy: { order: 'asc' } },
      products: { take: 12, orderBy: { createdAt: 'desc' } }
    }
  });

  if (!storeData) notFound();
  
  const isExpired = storeData.planExpiresAt && new Date(storeData.planExpiresAt) < new Date();
  
  if (!storeData.isActive || isExpired) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4" dir="rtl">
        <div className="text-6xl mb-4">🚫</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">هذا المتجر مجمد مؤقتاً</h1>
        <p className="text-gray-500 max-w-md">عذراً، هذا المتجر غير متاح حالياً للتصفح أو الشراء. يرجى المحاولة لاحقاً.</p>
      </div>
    );
  }

  if (!storeData.isOpen) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4" dir="rtl">
        <div className="text-6xl mb-4">🔒</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">المتجر مغلق مؤقتاً</h1>
        <p className="text-gray-500 max-w-md">نعتذر منك، المتجر مغلق حالياً. يرجى العودة لاحقاً لتتمكن من التسوق.</p>
      </div>
    );
  }

  const uniqueCategories = await db.product.findMany({
    where: { storeId: storeData.id },
    select: { category: true },
    distinct: ['category'],
  });
  const initialCategories = uniqueCategories.map(c => c.category).filter(Boolean);

  const totalProductsCount = await db.product.count({ where: { storeId: storeData.id } });
  
  const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
  const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

  return (
    <StoreClient 
      initialStoreData={storeData} 
      storeSlug={storeSlug} 
      totalProductsCount={totalProductsCount} 
      initialCategories={initialCategories} 
      usdRate={usdRate}
    />
  );
}
