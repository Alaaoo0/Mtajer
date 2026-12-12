import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function RuknAlmanzilTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={storeData.primaryColor} />
      <main className="flex-grow">
        <div className="bg-emerald-800 text-white py-24 px-4 text-center" dir="rtl">
          <h1 className="text-5xl font-extrabold mb-4">{storeData.name}</h1>
          <p className="text-xl opacity-80">مرحباً بكم في ركن المنزل</p>
        </div>
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {storeData.products.map((p: any) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
