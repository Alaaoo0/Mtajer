import { ProductCard } from '@/components/shared/ProductCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function BazariaTemplate({ storeData, storeSlug, usdRate }: { storeData: any, storeSlug: string, usdRate: number }) {
  const color = storeData.primaryColor || '#e11d48';

  return (
    <div className="min-h-screen bg-[#fff1f2] flex flex-col font-serif">
      <main className="flex-grow">
        
        {/* Hero Section */}
        <div className="relative overflow-hidden pt-20 pb-32" dir="rtl">
          <div className="absolute inset-0 bg-gradient-to-b from-rose-100 to-[#fff1f2] z-0"></div>
          
          {/* شكل زخرفي في الخلفية */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 z-0"></div>

          <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-right">
              <span style={{ color: color }} className="flex items-center justify-center md:justify-start gap-2 font-bold mb-4 tracking-widest text-sm uppercase"><Sparkles size={16}/> مجموعة حصرية</span>
              <h1 className="text-6xl md:text-8xl font-black text-gray-900 mb-6 leading-tight drop-shadow-sm">أناقة <br/><span style={{ color: color }}>لا تُضاهى</span></h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed font-sans">تشكيلة {storeData.name} الجديدة وصلت. تسوقي الآن أحدث صيحات الموضة العالمية بلمسة شرقية.</p>
              <a href="#products" style={{ backgroundColor: color }} className="text-white px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition inline-flex items-center gap-2 shadow-xl shadow-rose-200 font-sans">
                تسوقي الآن <ArrowRight size={20}/>
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-300 to-pink-200 rounded-[3rem] transform rotate-3 scale-105"></div>
              <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80" alt="Fashion" className="relative rounded-[3rem] shadow-2xl object-cover h-[500px] md:h-[600px] w-full hover:scale-[1.02] transition-transform duration-700" />
              
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-xl border border-rose-100 hidden md:block">
                <p className="text-3xl font-black" style={{ color }}>+1000</p>
                <p className="text-gray-500 font-bold text-sm font-sans">عميلة سعيدة</p>
              </div>
            </div>
          </div>
        </div>

        {/* شريط المميزات */}
        <div className="bg-white border-y border-rose-100 py-8 relative z-20">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" dir="rtl">
            <div className="flex flex-col items-center gap-2 font-sans">
              <div className="text-2xl mb-1">🚚</div>
              <h3 className="font-bold text-gray-900">توصيل سريع</h3>
            </div>
            <div className="flex flex-col items-center gap-2 font-sans">
              <div className="text-2xl mb-1">✨</div>
              <h3 className="font-bold text-gray-900">جودة فاخرة</h3>
            </div>
            <div className="flex flex-col items-center gap-2 font-sans">
              <div className="text-2xl mb-1">💳</div>
              <h3 className="font-bold text-gray-900">دفع آمن</h3>
            </div>
            <div className="flex flex-col items-center gap-2 font-sans">
              <div className="text-2xl mb-1">🔄</div>
              <h3 className="font-bold text-gray-900">إرجاع سهل</h3>
            </div>
          </div>
        </div>

        {/* المنتجات */}
        <div id="products" className="container mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">تألقي في كل مناسبة</h2>
            <div className="w-24 h-1 mx-auto rounded-full" style={{ backgroundColor: color }}></div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((product: any) => (
              <div key={product.id} className="bg-white p-3 rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 border border-rose-50">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
