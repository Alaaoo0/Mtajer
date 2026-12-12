import { ProductCard } from '@/components/shared/ProductCard';
import { Truck, ShieldCheck, Leaf, ArrowLeft } from 'lucide-react';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#16a34a';
  const sections = storeData.sections || [];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
      <main className="flex-grow">
        
        {/* عرض الأقسام الديناميكية (إذا كان في أقسام بالداتا بيز) */}
        {sections.length > 0 ? (
          sections.map((sec: any) => {
            if (sec.type === 'HERO') {
              return (
                <div key={sec.id} className="container mx-auto px-4 py-4">
                  <div className="relative rounded-3xl overflow-hidden h-64 md:h-96 shadow-lg group bg-gray-900">
                    {sec.image ? (
                      <img src={sec.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" alt="" />
                    ) : (
                      <div className="absolute inset-0 opacity-100" style={{ background: `linear-gradient(135deg, ${color} 0%, #0f172a 100%)` }}></div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="relative z-10 p-8 md:p-16 h-full flex flex-col justify-center text-white" dir="rtl">
                      <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full w-fit mb-4 border border-white/30">مرحباً بكم</span>
                      <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight">{sec.title}</h1>
                      <p className="text-lg md:text-xl opacity-90 mb-8 max-w-xl">{sec.subtitle}</p>
                      {sec.buttonText && (
                        <a href={sec.buttonLink || '#products'} className="bg-white text-gray-900 px-8 py-3.5 rounded-xl font-bold w-fit hover:bg-gray-100 transition shadow-lg text-lg">
                          {sec.buttonText}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            }
            if (sec.type === 'FEATURES') {
              return (
                <div key={sec.id} className="bg-white border-y border-gray-100 py-12 my-8 shadow-sm">
                  <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center" dir="rtl">
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-green-50 p-4 rounded-full text-green-600"><Truck size={32} /></div>
                      <h3 className="font-bold text-gray-900">توصيل سريع</h3>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-blue-50 p-4 rounded-full text-blue-600"><ShieldCheck size={32} /></div>
                      <h3 className="font-bold text-gray-900">دفع آمن</h3>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-yellow-50 p-4 rounded-full text-yellow-600"><Leaf size={32} /></div>
                      <h3 className="font-bold text-gray-900">جودة مضمونة</h3>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                      <div className="bg-purple-50 p-4 rounded-full text-purple-600"><ArrowLeft size={32} /></div>
                      <h3 className="font-bold text-gray-900">إرجاع سهل</h3>
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })
        ) : (
          /*  هنا الخطة البديلة (Fallback) اللي رح تطلع إذا ما في أقسام  */
          <div className="container mx-auto px-4 py-4">
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-96 shadow-lg group bg-gray-900">
              {/* صورة خلفية فخمة جداً */}
              <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" alt="Default Hero" />
              <div className="absolute inset-0" style={{ background: `linear-gradient(to left, rgba(0,0,0,0.9), rgba(0,0,0,0.4), transparent)` }}></div>
              
              <div className="relative z-10 p-8 md:p-16 h-full flex flex-col justify-center text-white" dir="rtl">
                <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full w-fit mb-4 border border-white/30">مرحباً بكم</span>
                <h1 className="text-3xl md:text-5xl font-black mb-3 leading-tight">أهلاً بك في {storeData.name}</h1>
                <p className="text-lg md:text-xl opacity-90 mb-8 max-w-xl">{storeData.description || 'أفضل المنتجات وأجودها بأسعار لا تقاوم.'}</p>
                <a href="#products" className="bg-white text-gray-900 px-8 py-3.5 rounded-xl font-bold w-fit hover:bg-gray-100 transition shadow-lg text-lg">
                  تسوق الآن
                </a>
              </div>
            </div>
          </div>
        )}

        {/* شريط المميزات (رح يطلع دايماً) */}
        <div className="bg-white border-y border-gray-100 py-8 my-6 shadow-sm">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" dir="rtl">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-green-50 p-3 rounded-full text-green-600"><Truck size={28} /></div>
              <h3 className="font-bold text-gray-900">توصيل سريع</h3>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-blue-50 p-3 rounded-full text-blue-600"><ShieldCheck size={28} /></div>
              <h3 className="font-bold text-gray-900">دفع آمن</h3>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-yellow-50 p-3 rounded-full text-yellow-600"><Leaf size={28} /></div>
              <h3 className="font-bold text-gray-900">جودة مضمونة</h3>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-purple-50 p-3 rounded-full text-purple-600"><ArrowLeft size={28} /></div>
              <h3 className="font-bold text-gray-900">إرجاع سهل</h3>
            </div>
          </div>
        </div>

        {/* شبكة المنتجات */}
        <div id="products" className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-end mb-8 border-b pb-4" dir="rtl">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">أحدث المنتجات</h2>
              <p className="text-gray-500 mt-1">اكتشف ما وصل حديثاً إلى متجرنا</p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {storeData.products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
