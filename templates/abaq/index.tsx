import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function AbaqTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#d4af37'; // ذهبي افتراضي
  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col font-serif">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative h-[60vh] flex items-center justify-center overflow-hidden">
          <img src="https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Perfume" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
          <div className="relative z-10 text-center px-4" dir="rtl">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-widest text-[#d4af37]">عبق الأصالة</h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 font-sans">عطور شرقية فاخرة تروي قصتك</p>
          </div>
        </div>

        {/* Products */}
        <div className="container mx-auto px-4 py-20">
          <div className="flex justify-between items-end mb-10 border-b border-[#333] pb-4" dir="rtl">
            <h2 className="text-3xl font-bold text-[#d4af37]">مجموعتنا الفاخرة</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((product: any) => (
              <div key={product.id} className="bg-[#1a1a1a] p-4 rounded-xl border border-[#333] hover:border-[#d4af37] transition duration-300 shadow-xl">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
