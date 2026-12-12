'use client';
import { useState, useMemo, useEffect } from 'react';
import { templateRegistry } from '@/templates/registry';
import { Search, Sparkles } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function StoreClient({ initialStoreData, storeSlug }: { initialStoreData: any, storeSlug: string }) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [visibleCount, setVisibleCount] = useState(12);

  useEffect(() => {
    setSearchQuery(initialQ);
    setVisibleCount(12);
  }, [initialQ]);

  // استخراج الأقسام ديناميكياً
  const categories = useMemo(() => {
    return Array.from(new Set(initialStoreData.products.map((p: any) => p.category).filter(Boolean)));
  }, [initialStoreData.products]);

  const filteredProducts = useMemo(() => {
    let result = initialStoreData.products;
    if (activeCategory) {
      result = result.filter((p: any) => p.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter((p: any) => p.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return result;
  }, [initialStoreData.products, activeCategory, searchQuery]);

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const SelectedTemplate = templateRegistry[initialStoreData.templateId] || templateRegistry['classic'];
  const color = initialStoreData.primaryColor || '#16a34a';

  return (
    <>
      {/* شريط البحث الكبير */}
      <div className="bg-white border-b py-4" dir="rtl">
        <div className="container mx-auto px-4">
          <div className="relative max-w-3xl mx-auto">
            <input 
              type="text" 
              placeholder="ابحث عن أي منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f0fdf4] text-gray-800 border border-green-100 rounded-xl py-3 px-12 outline-none focus:ring-2 focus:ring-green-500"
            />
            <Search className="absolute right-4 top-3.5 text-green-600" size={20} />
          </div>
        </div>
      </div>

      {/* شريط التوصيل المجاني */}
      <div className="bg-white py-2" dir="rtl">
        <div className="container mx-auto px-4">
          <div className="bg-[#f0fdf4] rounded-lg p-2 flex items-center gap-2 text-sm text-green-700 font-bold">
            <Sparkles size={16} />
            <span>باقي لك 500,000 ل.ل للتوصيل المجاني</span>
            <div className="flex-1 bg-green-200 h-2 rounded-full overflow-hidden ml-4">
              <div className="bg-green-600 h-full w-1/3"></div>
            </div>
          </div>
        </div>
      </div>

      {/* شريط الأقسام الفخم (Tabs) */}
      {categories.length > 0 && (
        <div className="bg-white border-b sticky top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-4 flex gap-8 overflow-x-auto scrollbar-hide pt-4">
            <button 
              onClick={() => { setActiveCategory(''); setVisibleCount(12); }} 
              className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${!activeCategory && !searchQuery ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              كل الأقسام
            </button>
            {categories.map((c: any) => (
              <button 
                key={c} 
                onClick={() => { setActiveCategory(c); setVisibleCount(12); }} 
                className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${activeCategory === c ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* عرض المنتجات */}
      <div className="bg-[#f8fafc] min-h-screen">
        <SelectedTemplate storeData={{ ...initialStoreData, products: displayedProducts }} storeSlug={storeSlug} />
      </div>

      {/* زر تحميل المزيد */}
      {visibleCount < filteredProducts.length && (
        <div className="container mx-auto px-4 py-10 text-center bg-[#f8fafc]" dir="rtl">
          <button 
            onClick={() => setVisibleCount((prev) => prev + 12)} 
            className="bg-white border-2 border-green-600 text-green-600 px-10 py-3 rounded-xl font-extrabold text-lg hover:bg-green-600 hover:text-white transition shadow-lg inline-flex items-center gap-2"
          >
            تحميل المزيد
          </button>
        </div>
      )}
    </>
  );
}
