'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ArrowRight, LayoutTemplate } from 'lucide-react';
import Link from 'next/link';

export default function TemplateGallery({ currentTemplateId }: { currentTemplateId: string }) {
  const [loading, setLoading] = useState('');
  const router = useRouter();

  const templates = [
    { id: 'classic', name: 'الكلاسيكي', color: 'bg-blue-600', desc: 'قالب عام يناسب جميع المتاجر' },
    { id: 'bazaria', name: 'بازاريا', color: 'bg-rose-500', desc: 'أنيق ومخصص للأزياء والنساء' },
    { id: 'voltix', name: 'فولتكس', color: 'bg-cyan-600', desc: 'تقني داكن للإلكترونيات' },
    { id: 'abaq', name: 'عبق', color: 'bg-yellow-600', desc: 'فخم للعطور والبخور' },
    { id: 'sufra', name: 'سفرة', color: 'bg-orange-500', desc: 'دافئ للمطاعم والمأكولات' },
    { id: 'flora', name: 'فلورا', color: 'bg-pink-400', desc: 'ناعم للزهور والهدايا' },
    { id: 'fareeda', name: 'فريدة', color: 'bg-purple-500', desc: 'راقي للمجوهرات والإكسسوارات' },
    { id: 'dukkana', name: 'دكانة', color: 'bg-green-600', desc: 'بسيط للبقالة والسوبرماركت' },
    { id: 'laqta', name: 'لقطة', color: 'bg-slate-700', desc: 'مخصص لمنتج واحد فقط' },
    { id: 'farfoosha', name: 'فرفوشة', color: 'bg-indigo-400', desc: 'مرح لمستلزمات الأطفال' },
    { id: 'nabd', name: 'نبض', color: 'bg-red-600', desc: 'حيوي للرياضة واللياقة' },
    { id: 'rufoof', name: 'رفوف', color: 'bg-amber-700', desc: 'كلاسيكي للكتب والمكتبات' },
    { id: 'watheer', name: 'وثير', color: 'bg-stone-500', desc: 'هادئ للمفروشات والأثاث' },
    { id: 'qirat', name: 'قيراط', color: 'bg-yellow-500', desc: 'لماع للمجوهرات الثمينة' },
    { id: 'silicon', name: 'سيليكون', color: 'bg-gray-800', desc: 'عصري للأجهزة الذكية' },
    { id: 'rukn-almanzil', name: 'ركن المنزل', color: 'bg-emerald-700', desc: 'دافئ للمستلزمات المنزلية' },
    { id: 'artwall', name: 'ArtWall', color: 'bg-fuchsia-600', desc: 'فني للديكور واللوحات' },
    { id: 'nadra', name: 'نضرة', color: 'bg-teal-500', desc: 'منعش لمستحضرات التجميل' },
  ];

  const handleSelect = async (id: string) => {
    setLoading(id);
    await fetch('/api/dashboard/template', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ templateId: id })
    });
    router.refresh();
    setLoading('');
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3"><LayoutTemplate size={32} /> تصميم المتجر</h2>
          <p className="text-gray-500 mt-2">اختر القالب الذي يناسب هوية متجرك. يمكنك تغييره في أي وقت.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {templates.map((tpl) => (
          <div key={tpl.id} className={`bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${currentTemplateId === tpl.id ? 'border-blue-600 shadow-lg scale-[1.02]' : 'border-transparent shadow-sm hover:shadow-md'}`}>
            <div className={`h-32 ${tpl.color} flex items-center justify-center p-4 relative`}>
              <h3 className="text-white font-extrabold text-xl text-center drop-shadow-md">{tpl.name}</h3>
              {currentTemplateId === tpl.id && (
                <div className="absolute top-3 right-3 bg-white text-blue-600 p-1 rounded-full shadow-md">
                  <Check size={16} strokeWidth={3} />
                </div>
              )}
            </div>
            <div className="p-5">
              <p className="text-sm text-gray-500 mb-4 h-10">{tpl.desc}</p>
              {currentTemplateId === tpl.id ? (
                <button disabled className="w-full bg-blue-50 text-blue-600 py-2.5 rounded-lg font-bold text-sm flex items-center justify-center gap-2">
                  <Check size={16} /> القالب الحالي
                </button>
              ) : (
                <button 
                  onClick={() => handleSelect(tpl.id)} 
                  disabled={loading === tpl.id}
                  className="w-full bg-gray-900 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-gray-800 transition disabled:opacity-50"
                >
                  {loading === tpl.id ? 'جاري التفعيل...' : 'تفعيل القالب'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
