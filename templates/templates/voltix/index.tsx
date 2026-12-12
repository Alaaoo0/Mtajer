import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function VoltixTemplate({ storeData }: { storeData: any }) {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col font-mono">
      <div className="bg-black text-cyan-400 p-2 text-center text-sm border-b border-cyan-800">توصيل مجاني للطلبات فوق 100$</div>
      <Navbar storeName={storeData.name} />
      <main className="flex-grow">
        <div className="bg-gradient-to-r from-cyan-900 to-blue-900 py-20 px-4 text-center" dir="rtl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-cyan-400">{storeData.name} | مستقبل التقنية</h1>
          <p className="text-xl mb-8 text-gray-300">أحدث الأجهزة بين يديك</p>
        </div>
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {storeData.products.map((product: any) => (
              <div key={product.id} className="bg-gray-800 p-4 rounded border border-gray-700 hover:border-cyan-500 transition">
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
