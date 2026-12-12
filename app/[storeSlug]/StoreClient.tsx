'use client';
import { useState, useMemo, useEffect } from 'react';
import { templateRegistry } from '@/templates/registry';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function StoreClient({ initialStoreData, storeSlug }: { initialStoreData: any, storeSlug: string }) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [visibleCount, setVisibleCount] = useState(12); // عرض 12 منتج فقط في البداية
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // تحديث البحث لو تغير من الـ Navbar
  useEffect(() => {
    setSearchQuery(initialQ);
    setVisibleCount(12); // إعادة تعيين العداد عند البحث
  }, [initialQ]);

  // استخراج الأقسام
  const categories = useMemo(() => {
    return Array.from(new Set(initialStoreData.products.map((p: any) => p.category).filter(Boolean)));
  }, [initialStoreData.products]);

  // فلترة المنتجات فورياً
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

  // المنتجات اللي رح تظهر بالشاشة
  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setIsLoadingMore(true);
    // محاكاة تأخير بسيط عشان يبين شكل التحميل
    setTimeout(() => {
      setVisibleCount((prev) => prev + 12);
      setIsLoadingMore(false);
    }, 500);
  };

  const SelectedTemplate = templateRegistry[initialStoreData.templateId] || templateRegistry['classic'];

  return (
    <>
      {/* شريط الأقسام */}
      {categories.length > 0 && (
        <div className="bg-white border-b py-4 sticky top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-4 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
            <button 
              onClick={() => { setActiveCategory(''); setVisibleCount(12); }} 
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${!activeCategory && !searchQuery ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              الكل
            </button>
            {categories.map((c: any) => (
              <button 
                key={c} 
                onClick={() => { setActiveCategory(c); setVisibleCount(12); }} 
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition ${activeCategory === c ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* زر الرجوع */}
      {(activeCategory || searchQuery) && (
        <div className="bg-yellow-50/50 border-b border-yellow-100 py-4" dir="rtl">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <h2 className="text-lg font-bold text-gray-800">
              {searchQuery ? `نتائج البحث عن: "${searchQuery}"` : `قسم: ${activeCategory}`} ({filteredProducts.length} منتج)
            </h2>
            <button 
              onClick={() => { setActiveCategory(''); setSearchQuery(''); setVisibleCount(12); }} 
              className="flex items-center gap-2 bg-white border border-gray-200 text-gray-800 px-6 py-2 rounded-xl font-bold shadow-sm hover:bg-gray-50 transition"
            >
              <ArrowRight size={18} /> إلغاء الفلتر
            </button>
          </div>
        </div>
      )}
      
      {/* عرض المنتجات المفلترة */}
      <SelectedTemplate storeData={{ ...initialStoreData, products: displayedProducts }} storeSlug={storeSlug} />

      {/* زر تحميل المزيد */}
      {visibleCount < filteredProducts.length && (
        <div className="container mx-auto px-4 py-10 text-center" dir="rtl">
          <button 
            onClick={handleLoadMore} 
            disabled={isLoadingMore}
            className="bg-white border-2 border-gray-900 text-gray-900 px-10 py-3 rounded-xl font-extrabold text-lg hover:bg-gray-900 hover:text-white transition shadow-lg inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isLoadingMore ? <><Loader2 size={20} className="animate-spin" /> جاري التحميل...</> : 'تحميل المزيد من المنتجات'}
          </button>
        </div>
      )}
    </>
  );
}
