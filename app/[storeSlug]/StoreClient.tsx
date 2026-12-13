'use client';
import { useState, useEffect } from 'react';
import { templateRegistry } from '@/templates/registry';
import { Search, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function StoreClient({ initialStoreData, storeSlug, totalProductsCount, initialCategories }: { initialStoreData: any, storeSlug: string, totalProductsCount: number, initialCategories: string[] }) {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  
  const [activeCategory, setActiveCategory] = useState('');
  const [searchQuery, setSearchQuery] = useState(initialQ);
  const [products, setProducts] = useState<any[]>(initialStoreData.products);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(initialStoreData.products.length < totalProductsCount);

  // الدالة ديال جلب المنتجات
  const fetchProducts = async (reset: boolean, category: string, query: string) => {
    setIsLoadingMore(true);
    try {
      const skip = reset ? 0 : products.length;
      const res = await fetch(`/api/stores/${storeSlug}/products?skip=${skip}&take=12&category=${category}&q=${query}`);
      const newProducts = await res.json();
      
      if (reset) {
        setProducts(newProducts);
      } else {
        setProducts((prev: any[]) => [...prev, ...newProducts]);
      }
      setHasMore(newProducts.length === 12);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoadingMore(false);
    }
  };

  // لما نضغط على قسم، بنبعت اسم القسم مباشرة للدالة
  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    fetchProducts(true, cat, searchQuery); 
  };

  // لما نضغط على بحث، بنبعت الكلمة مباشرة
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchProducts(true, activeCategory, searchQuery);
  };

  const SelectedTemplate = templateRegistry[initialStoreData.templateId] || templateRegistry['classic'];

  return (
    <>
      {/* شريط البحث (للكمبيوتر) */}
      <div className="hidden md:block bg-white border-b py-4 shadow-sm" dir="rtl">
        <div className="container mx-auto px-4">
          <form onSubmit={handleSearchSubmit} className="relative max-w-3xl mx-auto">
            <button type="submit" className="absolute right-4 top-4 text-gray-400 hover:text-green-600 transition">
              <Search size={20} />
            </button>
            <input 
              type="text" 
              placeholder="ابحث عن أي منتج..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-50 text-gray-800 border border-gray-200 rounded-2xl py-3.5 px-12 outline-none focus:ring-2 focus:ring-green-500 transition-all font-medium"
            />
          </form>
        </div>
      </div>

      {/* شريط الأقسام */}
      {initialCategories.length > 0 && (
        <div className="bg-white border-b sticky top-[110px] md:top-[73px] z-40 shadow-sm" dir="rtl">
          <div className="container mx-auto px-2 md:px-4 flex gap-4 md:gap-8 overflow-x-auto scrollbar-hide pt-3 md:pt-4">
            <button 
              onClick={() => handleCategoryChange('')} 
              className={`pb-2 md:pb-3 text-xs md:text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${!activeCategory && !searchQuery ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
            >
              كل الأقسام
            </button>
            {initialCategories.map((c: any) => (
              <button 
                key={c} 
                onClick={() => handleCategoryChange(c)} 
                className={`pb-2 md:pb-3 text-xs md:text-sm font-bold whitespace-nowrap transition-colors border-b-4 ${activeCategory === c ? 'border-green-600 text-green-600' : 'border-transparent text-gray-500 hover:text-gray-900'}`}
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
            onClick={() => fetchProducts(false, activeCategory, searchQuery)} 
            disabled={isLoadingMore}
            className="bg-white border-2 border-gray-900 text-gray-900 px-6 md:px-10 py-2 md:py-3 rounded-xl font-extrabold text-sm md:text-lg hover:bg-gray-900 hover:text-white transition shadow-lg inline-flex items-center gap-2 disabled:opacity-50"
          >
            {isLoadingMore ? <><Loader2 size={20} className="animate-spin" /> جاري التحميل...</> : 'تحميل المزيد'}
          </button>
        </div>
      )}
    </>
  );
}
