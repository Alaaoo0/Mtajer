import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';

export default function ClassicTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#16a34a';
  const sections = storeData.sections || [];

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      
      <main className="flex-grow">
        {/* عرض البانرات اللي التاجر ضافها */}
        {sections.length > 0 ? sections.map((sec: any) => (
          <div key={sec.id} className="container mx-auto px-4 py-4">
            <div className="relative rounded-2xl overflow-hidden h-64 md:h-80 shadow-md">
              {sec.image && <img src={sec.image} className="absolute inset-0 w-full h-full object-cover" alt="" />}
              <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-transparent"></div>
              <div className="relative z-10 p-8 h-full flex flex-col justify-center text-white" dir="rtl">
                <h1 className="text-4xl font-bold mb-2">{sec.title}</h1>
                <p className="text-lg opacity-90">{sec.subtitle}</p>
              </div>
            </div>
          </div>
        )) : (
          <div className="container mx-auto px-4 py-6">
            <div className="bg-gray-900 rounded-2xl h-64 flex flex-col justify-center items-center text-white" dir="rtl">
              <h1 className="text-4xl font-bold mb-4">{storeData.name}</h1>
              <p>{storeData.description}</p>
            </div>
          </div>
        )}

        {/* المنتجات */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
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
