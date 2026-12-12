import { ProductCard } from '@/components/shared/ProductCard';
import { Truck, Leaf, ShieldCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#16a34a';
  const sections = storeData.sections || [];

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
      <main className="flex-grow">
        {/* عرض الأقسام الديناميكية */}
        {sections.sort((a: any, b: any) => a.order - b.order).map((sec: any) => {
          if (sec.type === 'HERO') {
            return (
              <div key={sec.id} className="container mx-auto px-4 py-4">
                <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 shadow-md group">
                  {sec.image && <img src={sec.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />}
                  <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent"></div>
                  <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-center text-white" dir="rtl">
                    <h1 className="text-3xl md:text-5xl font-black mb-3">{sec.title}</h1>
                    <p className="text-lg md:text-xl opacity-90 mb-6">{sec.subtitle}</p>
                    {sec.buttonText && (
                      <a href={sec.buttonLink || '#products'} className="bg-white text-gray-900 px-8 py-3 rounded-xl font-bold w-fit hover:bg-gray-100 transition shadow-lg">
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
              <div key={sec.id} className="bg-white border-y border-gray-100 py-10 my-8">
                <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" dir="rtl">
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-green-50 p-4 rounded-full text-green-600"><Truck size={28} /></div>
                    <h3 className="font-bold text-gray-900">توصيل سريع</h3>
                    <p className="text-sm text-gray-500">لباب منزلك</p>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-blue-50 p-4 rounded-full text-blue-600"><ShieldCheck size={28} /></div>
                    <h3 className="font-bold text-gray-900">دفع آمن</h3>
                    <p className="text-sm text-gray-500">خيارات متعددة</p>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-yellow-50 p-4 rounded-full text-yellow-600"><Leaf size={28} /></div>
                    <h3 className="font-bold text-gray-900">جودة مضمونة</h3>
                    <p className="text-sm text-gray-500">أفضل المنتجات</p>
                  </div>
                  <div className="flex flex-col items-center gap-3">
                    <div className="bg-purple-50 p-4 rounded-full text-purple-600"><ArrowLeft size={28} /></div>
                    <h3 className="font-bold text-gray-900">إرجاع سهل</h3>
                    <p className="text-sm text-gray-500">خلال 14 يوم</p>
                  </div>
                </div>
              </div>
            );
          }

          return null;
        })}

        {/* قسم المنتجات (ثابت بكل القوالب) */}
        <div id="products" className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-end mb-8 border-b pb-4" dir="rtl">
            <div>
              <h2 className="text-2xl md:text-3xl font-black text-gray-900">أحدث المنتجات</h2>
              <p className="text-gray-500 mt-1">اكتشف ما وصل حديثاً</p>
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
