import { templateRegistry } from '@/templates/registry';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function StorePage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ storeSlug: string }>,
  searchParams: Promise<{ q?: string }>
}) {
  const { storeSlug } = await params;
  const { q } = await searchParams;
  const searchQuery = q || '';

  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { 
      products: searchQuery ? {
        where: { name: { contains: searchQuery, mode: 'insensitive' } }
      } : true 
    }
  });

  if (!storeData) {
    return <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-gray-500" dir="rtl">المتجر غير موجود (404)</div>;
  }

  // التحقق من حالة المتجر
  if (!storeData.isActive) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4" dir="rtl">
        <div className="text-6xl mb-4">🚫</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">هذا المتجر مجمد مؤقتاً</h1>
        <p className="text-gray-500 max-w-md">عذراً، هذا المتجر غير متاح حالياً للتصفح أو الشراء. يرجى المحاولة لاحقاً.</p>
      </div>
    );
  }

  const productsToShow = storeData.products.length > 0 ? storeData.products : (searchQuery ? [] : [
    { id: "demo1", name: "منتج تجريبي 1", price: 100000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", rating: 4.5, isNew: true },
    { id: "demo2", name: "منتج تجريبي 2", price: 150000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", rating: 4.8, isNew: false },
  ]);

  const finalStoreData = {
    ...storeData,
    products: productsToShow
  };

  const SelectedTemplate = templateRegistry[storeData.templateId] || templateRegistry['classic'];

  return (
    <>
      {searchQuery && (
        <div className="bg-yellow-100 text-yellow-800 text-center py-2 text-sm font-bold" dir="rtl">
          نتائج البحث عن: "{searchQuery}" ({productsToShow.length} منتج)
        </div>
      )}
      <SelectedTemplate storeData={finalStoreData} storeSlug={storeSlug} />
    </>
  );
}
