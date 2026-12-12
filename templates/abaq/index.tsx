import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function AbaqTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#d4af37';
  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#d4af37] flex flex-col font-serif">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      <main className="flex-grow">
        <div style={{ backgroundColor: color }} className="text-black py-32 px-4 text-center" dir="rtl">
          <h1 className="text-6xl md:text-8xl font-extrabold mb-6 tracking-widest">عبق الأصالة</h1>
        </div>
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((p: any) => (
              <div key={p.id} style={{ borderColor: `${color}40` }} className="bg-[#222] p-4 rounded-xl border"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
