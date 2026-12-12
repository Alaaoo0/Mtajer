import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { ArrowLeft, Truck, Leaf } from 'lucide-react';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#16a34a';
  const sections = storeData.sections || [];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      
      <main className="flex-grow">
        {/* البانرات الديناميكية */}
        {sections.length > 0 ? sections.map((sec: any) => (
          <div key={sec.id} className="container mx-auto px-4 py-4">
            <div className="relative rounded-2xl overflow-hidden h-56 md:h-72 shadow-md group">
              {sec.image && <img src={sec.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />}
              <div className="absolute inset-0 bg-gradient-to-l from-black/70 to-transparent"></div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-center text-white" dir="rtl">
                <span className="bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full w-fit mb-3">طازة من السوق</span>
                <h1 className="text-3xl md:text-5xl font-black mb-2">{sec.title}</h1>
                <p className="text-lg opacity-90">{sec.subtitle}</p>
              </div>
            </div>
          </div>
        )) : (
          <div className="container mx-auto px-4 py-4">
            <div className="relative rounded-2xl overflow-hidden h-56 md:h-72 shadow-md">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Banner" />
              <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-transparent"></div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-center text-white" dir="rtl">
                <h1 className="text-3xl md:text-5xl font-black mb-2">أهلاً بك في {storeData.name}</h1>
                <p className="text-lg opacity-90">{storeData.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* المنتجات */}
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-6" dir="rtl">
            <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
              <div className="grid grid-cols-2 gap-0.5 text-green-600"><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div></div>
              المنتجات ({storeData.products.length})
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-5">
            {storeData.products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* مميزات */}
        <div className="bg-white border-t border-gray-100 py-8 mt-10">
          <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-center" dir="rtl">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-green-50 p-3 rounded-full text-green-600"><Truck size={24} /></div>
              <h3 className="font-bold text-sm text-gray-900">توصيل سريع</h3>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-yellow-50 p-3 rounded-full text-yellow-600"><Leaf size={24} /></div>
              <h3 className="font-bold text-sm text-gray-900">طازة كل يوم</h3>
            </div>
          </div>
        </div>
      </main>
      
      <Footer storeName={storeData.name} />
    </div>
  );
}
