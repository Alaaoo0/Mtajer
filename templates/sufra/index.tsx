import { ProductCard } from '@/components/shared/ProductCard';
import { Utensils, Clock, MapPin } from 'lucide-react';

export default function SufraTemplate({ storeData, storeSlug }: { storeData: any, storeSlug: string }) {
  const color = storeData.primaryColor || '#dc2626'; // لون أحمر افتراضي للمطاعم

  return (
    <div className="min-h-screen bg-[#fff7ed] text-gray-900 flex flex-col font-sans">
      <main className="flex-grow">
        {/* البانر الرئيسي */}
        <div className="relative h-[70vh] flex items-center justify-center overflow-hidden">
          <img src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&q=80" className="absolute inset-0 w-full h-full object-cover" alt="Food" />
          <div className="absolute inset-0 bg-black/60"></div>
          <div className="relative z-10 text-center px-4" dir="rtl">
            <span style={{ backgroundColor: color }} className="text-white px-4 py-1.5 rounded-full text-sm font-bold mb-4 inline-block shadow-lg">
              <Utensils size={16} className="inline ml-1"/> ألذ المأكولات
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white mb-6">أهلاً بكم في <br/><span style={{ color: color }}>{storeData.name}</span></h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">{storeData.description || 'أشهى المأكولات الشرقية والغربية، محضرة بأجود المكونات وبلمسة شيف خاصة.'}</p>
            <a href="#menu" style={{ backgroundColor: color }} className="text-white px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg inline-block">اطلب الآن</a>
          </div>
        </div>

        {/* شريط المعلومات (ساعات العمل والتوصيل) */}
        <div className="bg-white border-b border-orange-100 py-6">
          <div className="container mx-auto px-4 flex flex-col md:flex-row justify-center items-center gap-8 text-sm font-bold text-gray-700" dir="rtl">
            {storeData.openingHours && (
              <div className="flex items-center gap-2">
                <Clock style={{ color: color }}/> {storeData.openingHours}
              </div>
            )}
            {storeData.deliveryInfo && (
              <div className="flex items-center gap-2">
                <MapPin style={{ color: color }}/> {storeData.deliveryInfo}
              </div>
            )}
            {!storeData.openingHours && !storeData.deliveryInfo && (
              <div className="flex items-center gap-2 text-gray-400">
                <Clock size={18}/> يرجى إضافة ساعات العمل ومعلومات التوصيل من الإعدادات.
              </div>
            )}
          </div>
        </div>

        {/* قائمة الطعام */}
        <div id="menu" className="container mx-auto px-4 py-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-gray-900 mb-2">قائمة الطعام</h2>
            <p className="text-gray-500">اختر وجبتك المفضلة واستمتع بالمذاق الرائع</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {storeData.products.map((p: any) => (
              <div key={p.id} className="bg-white p-4 rounded-3xl shadow-lg border border-orange-50 hover:shadow-2xl transition duration-300"><ProductCard product={p} /></div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
