import { ProductCard } from '@/components/shared/ProductCard';
import { Truck, ShieldCheck, Leaf, ArrowLeft, Star } from 'lucide-react';

export default function ClassicTemplate({ storeData, storeSlug, usdRate }: { storeData: any, storeSlug: string, usdRate: number }) {
  const color = storeData.primaryColor || '#16a34a';

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
      <main className="flex-grow">
        
        {/* Hero Section - Premium */}
        <div className="container mx-auto px-4 py-6">
          <div className="relative rounded-[2.5rem] overflow-hidden h-72 md:h-[500px] shadow-2xl group bg-gray-900">
            <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 opacity-60" alt="Hero" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.2), transparent)` }}></div>
            
            <div className="relative z-10 p-8 md:p-20 h-full flex flex-col justify-end md:justify-center items-center md:items-start text-center md:text-right text-white" dir="rtl">
              <span className="bg-white/20 backdrop-blur-md text-white text-xs md:text-sm font-bold px-4 py-2 rounded-full w-fit mb-4 md:mb-6 border border-white/30 shadow-lg flex items-center gap-2">
                <Star size={16} className="text-yellow-400" fill="currentColor"/> تقييم 4.9/5 من عملائنا
              </span>
              <h1 className="text-3xl md:text-6xl font-black mb-4 leading-tight drop-shadow-xl">{storeData.name}</h1>
              <p className="text-base md:text-2xl opacity-90 mb-8 max-w-xl leading-relaxed drop-shadow-md">{storeData.description || 'اكتشف تشكيلتنا الجديدة. جودة عالية وتوصيل سريع لباب منزلك.'}</p>
              
              <a href="#products" style={{ backgroundColor: color }} className="text-white px-10 py-4 rounded-2xl font-black w-fit hover:opacity-90 transition-all shadow-xl hover:-translate-y-1 text-lg flex items-center gap-2">
                تسوق الآن <ArrowLeft size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* شريط المميزات */}
        <div className="bg-white border-y border-gray-100 py-10 my-8">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center" dir="rtl">
            <div className="flex flex-col items-center gap-3 group">
              <div className="bg-green-50 p-4 rounded-2xl text-green-600 group-hover:scale-110 transition-transform shadow-sm"><Truck size={32} /></div>
              <h3 className="font-bold text-gray-900">توصيل سريع</h3>
            </div>
            <div className="flex flex-col items-center gap-3 group">
              <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 group-hover:scale-110 transition-transform shadow-sm"><ShieldCheck size={32} /></div>
              <h3 className="font-bold text-gray-900">دفع آمن</h3>
            </div>
            <div className="flex flex-col items-center gap-3 group">
              <div className="bg-yellow-50 p-4 rounded-2xl text-yellow-600 group-hover:scale-110 transition-transform shadow-sm"><Leaf size={32} /></div>
              <h3 className="font-bold text-gray-900">جودة مضمونة</h3>
            </div>
            <div className="flex flex-col items-center gap-3 group">
              <div className="bg-purple-50 p-4 rounded-2xl text-purple-600 group-hover:scale-110 transition-transform shadow-sm"><ArrowLeft size={32} /></div>
              <h3 className="font-bold text-gray-900">إرجاع سهل</h3>
            </div>
          </div>
        </div>

        {/* شبكة المنتجات */}
        <div id="products" className="container mx-auto px-4 py-16">
          <div className="flex justify-between items-end mb-10 border-b border-gray-200 pb-6" dir="rtl">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900">أحدث المنتجات</h2>
              <p className="text-gray-500 mt-2 font-medium">اكتشف ما وصل حديثاً إلى متجرنا</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {storeData.products.map((product: any) => (
              <ProductCard key={product.id} product={product} usdRate={usdRate} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
