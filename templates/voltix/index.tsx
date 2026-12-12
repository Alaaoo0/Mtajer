import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { ProductCard } from '@/components/shared/ProductCard';
import { Zap, Cpu, MonitorSmartphone } from 'lucide-react';

export default function VoltixTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#06b6d4';
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-gray-300 flex flex-col font-sans">
      <Navbar storeName={storeData.name} storeSlug={storeSlug} logo={storeData.logo} primaryColor={color} />
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="relative py-32 px-4 overflow-hidden border-b border-gray-800" dir="rtl">
          <div className="absolute inset-0 opacity-20" style={{ background: `radial-gradient(circle at 50% 50%, ${color}, transparent 60%)` }}></div>
          <div className="container mx-auto relative z-10 text-center">
            <span style={{ backgroundColor: `${color}20`, color: color, border: `1px solid ${color}50` }} className="px-4 py-1.5 rounded-full text-sm font-bold mb-6 inline-flex items-center gap-2 shadow-[0_0_15px_${color}50]">
              <Zap size={16}/> مستقبل التقنية بين يديك
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6 tracking-tighter">{storeData.name}</h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">أحدث الأجهزة الإلكترونية، اللابتوبات، والهواتف الذكية. أداء خرافي وتصميم عصري.</p>
            <a href="#products" style={{ backgroundColor: color, color: '#000' }} className="px-12 py-4 rounded-md font-bold text-lg hover:opacity-90 transition shadow-[0_0_20px_${color}60]">اكتشف الأجهزة</a>
          </div>
        </div>

        {/* Features */}
        <div className="border-b border-gray-800 bg-[#111]">
          <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center" dir="rtl">
            <div className="flex items-center justify-center gap-3"><Cpu style={{ color }}/> <span className="font-bold text-white">أداء فائق</span></div>
            <div className="flex items-center justify-center gap-3"><MonitorSmartphone style={{ color }}/> <span className="font-bold text-white">أحدث الموديلات</span></div>
            <div className="flex items-center justify-center gap-3"><Zap style={{ color }}/> <span className="font-bold text-white">شحن سريع</span></div>
          </div>
        </div>

        {/* Products Grid */}
        <div id="products" className="container mx-auto px-4 py-24">
          <h2 className="text-3xl font-bold text-white mb-10 border-r-4 pr-4" style={{ borderColor: color }} dir="rtl">الأجهزة المتوفرة</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {storeData.products.map((p: any) => (
              <div key={p.id} style={{ borderColor: `${color}30` }} className="bg-[#151515] p-4 rounded-xl border hover:border-blue-500 transition duration-300"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
      <Footer storeName={storeData.name} />
    </div>
  );
}
