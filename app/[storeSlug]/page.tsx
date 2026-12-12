import { templateRegistry } from '@/templates/registry';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function StorePage({ 
  params,
  searchParams 
}: { 
  params: Promise<{ storeSlug: string }>,
  searchParams: Promise<{ q?: string, category?: string }>
}) {
  const { storeSlug } = await params;
  const { q, category } = await searchParams;
  const searchQuery = q || '';

  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { products: true, sections: true }
  });

  if (!storeData) {
    return <div className="min-h-screen flex items-center justify-center text-2xl font-bold text-gray-500" dir="rtl">المتجر غير موجود (404)</div>;
  }

  if (!storeData.isActive) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center p-4" dir="rtl">
        <div className="text-6xl mb-4">🚫</div>
        <h1 className="text-3xl font-extrabold text-gray-800 mb-2">هذا المتجر مجمد مؤقتاً</h1>
        <p className="text-gray-500 max-w-md">عذراً، هذا المتجر غير متاح حالياً للتصفح أو الشراء. يرجى المحاولة لاحقاً.</p>
      </div>
    );
  }

  const categoriesList = Array.from(new Set(storeData.products.map(p => p.category).filter(Boolean)));
  
  let filteredProducts = storeData.products;
  if (searchQuery) {
    filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
  }
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }

  const finalStoreData = {
    ...storeData,
    products: filteredProducts
  };

  const SelectedTemplate = templateRegistry[storeData.templateId] || templateRegistry['classic'];

  return (
    <>
      {/* شريط الأقسام */}
      {categoriesList.length > 0 && (
        <div className="bg-white border-b py-4 sticky top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Link href={`/${storeSlug}`} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${!category && !searchQuery ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              الكل
            </Link>
            {categoriesList.map(c => (
              <Link key={c} href={`/${storeSlug}?category=${c}`} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${category === c ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                {c}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* زر الرجوع الكبير (يظهر فقط عند تفعيل فلتر أو بحث) */}
      {(category || searchQuery) && (
        <div className="bg-yellow-50/50 border-b border-yellow-100 py-4" dir="rtl">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-bold text-gray-800">
                {searchQuery ? `نتائج البحث عن: "${searchQuery}"` : `قسم: ${category}`}
              </h2>
              <p className="text-sm text-gray-500 mt-1">عرض {filteredProducts.length} منتج</p>
            </div>
            <Link 
              href={`/${storeSlug}`} 
              className="flex items-center gap-2 bg-white border border-gray-200 text-gray-800 px-6 py-2.5 rounded-xl font-bold shadow-sm hover:bg-gray-50 hover:text-blue-600 transition w-full md:w-auto justify-center"
            >
              <ArrowRight size={18} /> العودة لجميع المنتجات (إلغاء الفلتر)
            </Link>
          </div>
        </div>
      )}
      
      <SelectedTemplate storeData={finalStoreData} storeSlug={storeSlug} />
    </>
  );
}
