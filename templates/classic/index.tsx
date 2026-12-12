import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { ArrowLeft, Star, ShieldCheck, Truck } from 'lucide-react';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#2563eb';
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative bg-gray-900 text-white h-[85vh] flex items-center overflow-hidden" dir="rtl">
          <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40 scale-105" alt="Hero" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/80 via-black/40 to-transparent"></div>
          
          <div className="relative z-10 container mx-auto px-6 md:px-12">
            <div className="max-w-2xl">
              <span style={{ backgroundColor: color }} className="text-white px-4 py-1.5 rounded-full text-sm font-bold mb-6 inline-block shadow-lg tracking-wider">تشكيلة 2026 الجديدة</span>
              <h1 className="text-6xl md:text-8xl font-extrabold mb-6 leading-[1.1] tracking-tight">اكتشف <br/><span style={{ color: color }}>أحدث صيحات</span><br/>الموضة</h1>
              <p className="text-xl text-gray-300 mb-10 leading-relaxed max-w-lg">{storeData.description || 'أفضل تشكيلة عصرية بأسعار تنافسية. جودة عالية وتوصيل سريع لجميع المناطق.'}</p>
              
              <div className="flex items-center gap-4">
                <a href="#products" style={{ backgroundColor: color }} className="text-white px-10 py-4 rounded-xl font-bold text-lg transition-all hover:scale-105 shadow-[0_0_20px_rgba(0,0,0,0.3)] flex items-center gap-2">
                  تسوق الآن <ArrowLeft size={20} />
                </a>
                <a href="#features" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all">اكتشف المزيد</a>
              </div>
            </div>
          </div>
        </div>

        {/* Features Bar */}
        <div id="features" className="bg-gray-50 border-b border-gray-100 py-10">
          <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center" dir="rtl">
            <div className="flex flex-col items-center gap-3">
              <Truck size={36} style={{ color }} />
              <h3 className="font-bold text-lg">توصيل سريع</h3>
              <p className="text-gray-500 text-sm">خلال 24-48 ساعة لجميع المناطق</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck size={36} style={{ color }} />
              <h3 className="font-bold text-lg">دفع آمن</h3>
              <p className="text-gray-500 text-sm">دفع عند الاستلام أو إلكتروني</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Star size={36} style={{ color }} />
              <h3 className="font-bold text-lg">جودة مضمونة</h3>
              <p className="text-gray-500 text-sm">إمكانية الاسترجاع خلال 14 يوم</p>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div id="products" className="container mx-auto px-4 py-24">
          <div className="flex justify-between items-end mb-12" dir="rtl">
            <div>
              <h2 className="text-4xl font-extrabold text-gray-900 mb-3">وصل حديثاً</h2>
              <p className="text-gray-500 text-lg">اكتشف مجموعتنا الجديدة من المنتجات المميزة</p>
            </div>
            <a href="#" style={{ color }} className="font-bold hover:underline hidden md:block">عرض الكل</a>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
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
