import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { Zap } from 'lucide-react';
export default function VoltixTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} />
      <main className="flex-grow">
        <div className="bg-gradient-to-br from-blue-900 via-gray-900 to-black py-24 px-4 text-center border-b border-blue-500/30" dir="rtl">
          <span className="bg-blue-600/20 text-blue-400 px-4 py-1 rounded-full text-sm font-bold mb-4 inline-flex items-center gap-2"><Zap size={16}/> مستقبل التقنية</span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">{storeData.name}</h1>
        </div>
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {storeData.products.map((p: any) => (
              <div key={p.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800 hover:border-blue-500 transition"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
