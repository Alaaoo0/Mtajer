import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function AbaqTemplate({ storeData }: { storeData: any }) {
  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col font-serif">
      <Navbar storeName={storeData.name} />
      <main className="flex-grow">
        <div className="bg-[#d4af37] text-white py-28 px-4 text-center" dir="rtl">
          <h1 className="text-5xl mb-6">عبق الأصالة</h1>
          <p className="text-2xl">عطور شرقية فاخرة تروي قصتك</p>
        </div>
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {storeData.products.map((product: any) => (
              <div key={product.id} className="bg-white p-2 rounded-xl shadow-sm hover:shadow-2xl transition duration-300">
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
