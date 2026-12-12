import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { Utensils } from 'lucide-react';
export default function SufraTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  return (
    <div className="min-h-screen bg-orange-50 text-gray-900 flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} />
      <main className="flex-grow">
        <div className="bg-orange-600 text-white py-24 px-4 text-center rounded-b-[40px]" dir="rtl">
          <Utensils size={48} className="mx-auto mb-6 opacity-80" />
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">أهلاً بكم في {storeData.name}</h1>
        </div>
        <div className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((p: any) => (
              <div key={p.id} className="bg-white p-4 rounded-2xl shadow-lg border border-orange-100"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
