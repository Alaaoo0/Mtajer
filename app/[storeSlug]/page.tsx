import { templateRegistry } from '@/templates/registry';
import { db } from '@/lib/db';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default async function StorePage({ params, searchParams }: { params: Promise<{ storeSlug: string }>, searchParams: Promise<{ q?: string, category?: string }> }) {
  const { storeSlug } = await params;
  const { q, category } = await searchParams;

  // جلب المتجر مع المنتجات (بحد أقصى 20 منتج عشان السرعة)
  const storeData = await db.store.findUnique({
    where: { slug: storeSlug },
    include: { 
      sections: true,
      products: {
        take: 20, // تحديد العدد
        orderBy: { createdAt: 'desc' }
      } 
    }
  });

  if (!storeData) return <div className="p-10 text-center">المتجر غير موجود</div>;
  if (!storeData.isActive) return <div className="p-10 text-center text-red-500">المتجر مجمد</div>;

  const categoriesList = Array.from(new Set(storeData.products.map(p => p.category).filter(Boolean)));
  
  let filtered = storeData.products;
  if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q.toLowerCase()));
  if (category) filtered = filtered.filter(p => p.category === category);

  const finalStoreData = { ...storeData, products: filtered };
  const SelectedTemplate = templateRegistry[storeData.templateId] || templateRegistry['classic'];

  return (
    <>
      {categoriesList.length > 0 && (
        <div className="bg-white border-b py-4 sticky top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <Link href={`/${storeSlug}`} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${!category && !q ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>الكل</Link>
            {categoriesList.map(c => (
              <Link key={c} href={`/${storeSlug}?category=${c}`} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${category === c ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{c}</Link>
            ))}
          </div>
        </div>
      )}

      {(category || q) && (
        <div className="bg-yellow-50/50 border-b border-yellow-100 py-4" dir="rtl">
          <div className="container mx-auto px-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800">{q ? `نتائج البحث عن: "${q}"` : `قسم: ${category}`}</h2>
            <Link href={`/${storeSlug}`} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-800 px-6 py-2 rounded-xl font-bold shadow-sm hover:bg-gray-50 transition">
              <ArrowRight size={18} /> إلغاء الفلتر
            </Link>
          </div>
        </div>
      )}
      
      <SelectedTemplate storeData={finalStoreData} storeSlug={storeSlug} />
    </>
  );
}
