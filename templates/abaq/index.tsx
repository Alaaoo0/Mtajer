import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
export default function AbaqTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#d4af37] flex flex-col font-serif">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} />
      <main className="flex-grow">
        <div className="bg-[#d4af37] text-black py-32 px-4 text-center" dir="rtl">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-widest">عبق الأصالة</h1>
        </div>
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((p: any) => (
              <div key={p.id} className="bg-[#222] p-4 rounded-xl border border-[#d4af37]/30"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
