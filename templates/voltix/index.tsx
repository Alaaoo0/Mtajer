import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { Zap } from 'lucide-react';

export default function VoltixTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#06b6d4';
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      <main className="flex-grow">
        <div className="py-24 px-4 text-center border-b border-gray-800 relative" dir="rtl" style={{ background: `linear-gradient(to bottom right, ${color}20, #030712)` }}>
          <span style={{ backgroundColor: `${color}20`, color: color }} className="px-4 py-1 rounded-full text-sm font-bold mb-4 inline-flex items-center gap-2"><Zap size={16}/> مستقبل التقنية</span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">{storeData.name}</h1>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">{storeData.description || 'أحدث الأجهزة الإلكترونية بين يديك'}</p>
        </div>
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {storeData.products.map((p: any) => (
              <div key={p.id} style={{ borderColor: `${color}40` }} className="bg-gray-900 p-4 rounded-xl border hover:border-blue-500 transition duration-300"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
