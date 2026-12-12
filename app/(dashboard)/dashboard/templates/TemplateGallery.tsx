'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ArrowRight, LayoutTemplate, Lock } from 'lucide-react';
import Link from 'next/link';

export default function TemplateGallery({ currentTemplateId, plan }: { currentTemplateId: string, plan: string }) {
  const [loading, setLoading] = useState('');
  const router = useRouter();

  const templates = [
    { id: 'classic', name: 'الكلاسيكي', color: 'bg-blue-600', desc: 'قالب عام', free: true },
    { id: 'bazaria', name: 'بازاريا', color: 'bg-rose-500', desc: 'أنيق للأزياء', free: true },
    { id: 'voltix', name: 'فولتكس', color: 'bg-cyan-600', desc: 'تقني للإلكترونيات', free: false },
    { id: 'abaq', name: 'عبق', color: 'bg-yellow-600', desc: 'فخم للعطور', free: false },
    { id: 'sufra', name: 'سفرة', color: 'bg-orange-500', desc: 'دافئ للمطاعم', free: false },
    { id: 'flora', name: 'فلورا', color: 'bg-pink-400', desc: 'ناعم للزهور', free: false },
    { id: 'fareeda', name: 'فريدة', color: 'bg-purple-500', desc: 'راقي للمجوهرات', free: false },
    { id: 'dukkana', name: 'دكانة', color: 'bg-green-600', desc: 'بسيط للبقالة', free: false },
  ];

  const handleSelect = async (id: string, isFree: boolean) => {
    if (!isFree && plan === 'FREE') {
      alert('هذا القالب متاح فقط للباقات المدفوعة! يرجى ترقية باقتك.');
      return;
    }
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
          <p className="text-gray-500 mt-2">باقتك الحالية: <span className="font-bold text-blue-600">{plan}</span>. اختر القالب المناسب.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {templates.map((tpl) => {
          const isLocked = !tpl.free && plan === 'FREE';
          return (
            <div key={tpl.id} className={`bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 ${currentTemplateId === tpl.id ? 'border-blue-600 shadow-lg scale-[1.02]' : 'border-transparent shadow-sm hover:shadow-md'}`}>
              <div className={`h-32 ${tpl.color} flex items-center justify-center p-4 relative`}>
                <h3 className="text-white font-extrabold text-xl text-center drop-shadow-md">{tpl.name}</h3>
                {isLocked && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <Lock className="text-white" size={32} />
                  </div>
                )}
                {currentTemplateId === tpl.id && !isLocked && (
                  <div className="absolute top-3 right-3 bg-white text-blue-600 p-1 rounded-full shadow-md"><Check size={16} strokeWidth={3} /></div>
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
                    onClick={() => handleSelect(tpl.id, tpl.free)} 
                    disabled={loading === tpl.id}
                    className={`w-full py-2.5 rounded-lg font-bold text-sm transition disabled:opacity-50 ${isLocked ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-gray-800'}`}
                  >
                    {loading === tpl.id ? 'جاري...' : isLocked ? 'يتطلب ترقية' : 'تفعيل القالب'}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
