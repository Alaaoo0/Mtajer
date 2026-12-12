import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function BazariaTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col font-serif">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} />
      <main className="flex-grow">
        <div className="relative bg-rose-200 text-rose-900 py-32 px-4 text-center overflow-hidden" dir="rtl">
          <div className="relative z-10">
            <h1 className="text-6xl md:text-8xl font-extrabold mb-6">أناقة لا تُضاهى</h1>
            <p className="text-2xl mb-8 max-w-2xl mx-auto">تشكيلة {storeData.name} الجديدة وصلت.</p>
            <a href="#products" className="bg-rose-900 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-rose-800 transition inline-block">تسوقي الآن</a>
          </div>
        </div>
        <div id="products" className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((product: any) => (
              <div key={product.id} className="bg-white p-3 rounded-2xl shadow-sm hover:shadow-xl transition duration-300">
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
