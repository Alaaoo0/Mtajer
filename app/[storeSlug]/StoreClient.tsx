'use client';
import { useState, useEffect } from 'react';
import { templateRegistry } from '@/templates/registry';
import { Search, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function StoreClient({ initialStoreData, storeSlug, totalProductsCount }: { initialStoreData: any, storeSlug: string, totalProductsCount: number }) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [products, setProducts] = useState(initialStoreData.products);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(initialStoreData.products.length < totalProductsCount);

  // استخراج الأقسام من المنتجات الأولية (أو ممكن نجيبها من الـ API لاحقاً)
  const categories = Array.from(new Set(initialStoreData.products.map((p: any) => p.category).filter(Boolean)));

  const fetchMore = async (reset = false) => {
    setIsLoadingMore(true);
    try {
      const currentSkip = reset ? 12 : products.length;
      const res = await fetch(`/api/stores/${storeSlug}/products?skip=${currentSkip}&take=12&category=${activeCategory}&q=${searchQuery}`);
      const newProducts = await res.json();
      
      if (reset) {
        setProducts(newProducts);
      } else {
        setProducts(prev => [...prev, ...newProducts]);
      }
      
      // إذا جبنا أقل من 12، معناه خلصوا
      setHasMore(newProducts.length === 12);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    // لما نغير القسم، منجيب أول 12 منتج من هالقسم
    setTimeout(() => fetchMore(true), 0); 
  };

  const SelectedTemplate = templateRegistry[initialStoreData.templateId] || templateRegistry['classic'];

  return (
    <>
      {/* شريط البحث */}
      <div className="bg-white border-b py-4 shadow-sm" dir="rtl">
        <div className="container mx-auto px-4">
          <div className="relative max-w-3xl mx-auto">
            <input 
              type="text" 
              placeholder="ابحث عن أي منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && fetchMore(true)}
              className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-2xl py-3.5 px-12 outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
            />
            <Search className="absolute right-4 top-4 text-gray-400" size={20} />
          </div>
        </div>
      </div>

      {/* شريط الأقسام */}
      {categories.length > 0 && (
        <div className="bg-white border-b sticky top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-4 flex gap-8 overflow-x-auto scrollbar-hide pt-4">
            <button 
              onClick={() => handleCategoryChange('')} 
              className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${!activeCategory && !searchQuery ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              كل الأقسام
            </button>
            {categories.map((c: any) => (
              <button 
                key={c} 
                onClick={() => handleCategoryChange(c)} 
                className={`pb-3 text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${activeCategory === c ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* القالب */}
      <div className="bg-[#f8fafc] min-h-screen">
        <SelectedTemplate storeData={{ ...initialStoreData, products }} storeSlug={storeSlug} />
      </div>

      {/* زر تحميل المزيد */}
      {hasMore && (
        <div className="container mx-auto px-4 py-10 text-center bg-[#f8fafc]" dir="rtl">
          <button 
            onClick={() => fetchMore(false)} 
            disabled={isLoadingMore}
            className="bg-white border-2 border-gray-900 text-gray-900 px-10 py-3 rounded-xl font-extrabold text-lg hover:bg-gray-900 hover:text-white transition shadow-lg inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isLoadingMore ? <><Loader2 size={20} className="animate-spin" /> جاري التحميل...</> : 'تحميل المزيد'}
          </button>
        </div>
      )}
    </>
  );
}
