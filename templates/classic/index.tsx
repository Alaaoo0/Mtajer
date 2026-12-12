import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { ArrowLeft } from 'lucide-react';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#2563eb';
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      <main className="flex-grow">
        <div className="relative bg-slate-900 text-white py-32 px-4 overflow-hidden" dir="rtl">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-30" alt="Hero" />
          <div className="relative z-10 container mx-auto text-center md:text-right">
            <span style={{ backgroundColor: color }} className="text-white px-4 py-1 rounded-full text-sm font-bold mb-4 inline-block">تشكيلة 2026</span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">اكتشف أحدث<br/> صيحات الموضة</h1>
            <p className="text-xl text-gray-300 mb-8 max-w-xl md:ml-0 mx-auto">{storeData.description || 'أفضل تشكيلة عصرية بأسعار تنافسية'}</p>
            <a href="#products" style={{ backgroundColor: color }} className="text-white px-8 py-4 rounded-lg font-bold text-lg transition flex items-center gap-2 mx-auto md:mr-0 w-fit hover:opacity-90">
              تسوق الآن <ArrowLeft size={20} />
            </a>
          </div>
        </div>

        <div id="products" className="container mx-auto px-4 py-20">
          <h2 className="text-3xl font-extrabold text-gray-800 mb-10 text-center" dir="rtl">وصل حديثاً</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
