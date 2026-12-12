import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { ArrowLeft, Truck, Leaf } from 'lucide-react';
import Link from 'next/link';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#16a34a';
  const sections = storeData.sections || [];

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <main className="flex-grow">
        {/* البانرات الديناميكية */}
        {sections.length > 0 ? sections.map((sec: any) => (
          <div key={sec.id} className="container mx-auto px-4 py-6">
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 shadow-lg group">
              {sec.image && <img src={sec.image} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="" />}
              <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent"></div>
              <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-center text-white" dir="rtl">
                <h1 className="text-3xl md:text-5xl font-black mb-3">{sec.title}</h1>
                <p className="text-lg md:text-xl opacity-90">{sec.subtitle}</p>
              </div>
            </div>
          </div>
        )) : (
          <div className="container mx-auto px-4 py-6">
            <div className="relative rounded-3xl overflow-hidden h-64 md:h-80 shadow-lg">
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Banner" />
              <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-transparent"></div>
              <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-center text-white" dir="rtl">
                <h1 className="text-3xl md:text-5xl font-black mb-3">أهلاً بك في {storeData.name}</h1>
                <p className="text-lg md:text-xl opacity-90">{storeData.description}</p>
              </div>
            </div>
          </div>
        )}

        {/* المنتجات */}
        <div className="container mx-auto px-4 py-12">
          <div className="flex justify-between items-center mb-8" dir="rtl">
            <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
              <div className="grid grid-cols-2 gap-0.5 text-green-600"><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div><div className="w-2 h-2 bg-green-600 rounded-sm"></div></div>
              المنتجات ({storeData.products.length})
            </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
            {storeData.products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
