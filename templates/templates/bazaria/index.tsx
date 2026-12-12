import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function BazariaTemplate({ storeData }: { storeData: any }) {
  return (
    <div className="min-h-screen bg-rose-50 flex flex-col font-sans">
      <Navbar storeName={storeData.name} />
      <main className="flex-grow">
        <div className="bg-rose-200 text-rose-900 py-24 px-4 text-center rounded-b-[50px]" dir="rtl">
          <h1 className="text-5xl font-serif mb-4 text-rose-800">أناقة {storeData.name}</h1>
          <p className="text-xl mb-8">تشكيلة جديدة تناسب ذوقك الرفيع</p>
        </div>
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
