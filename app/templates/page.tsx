import Link from 'next/link';

export default function TemplatesGallery() {
  const templates = [
    { id: 'classic', name: 'الكلاسيكي', color: 'bg-blue-600', desc: 'قالب عام' },
    { id: 'bazaria', name: 'بازاريا', color: 'bg-rose-500', desc: 'أزياء وموضة' },
    { id: 'flora', name: 'فلورا', color: 'bg-pink-400', desc: 'أزياء ناعمة' },
    { id: 'voltix', name: 'فولتكس', color: 'bg-cyan-600', desc: 'إلكترونيات' },
    { id: 'fareeda', name: 'فريدة', color: 'bg-purple-500', desc: 'أزياء فاخرة' },
    { id: 'abaq', name: 'عبق', color: 'bg-yellow-600', desc: 'عطور وبخور' },
    { id: 'sufra', name: 'سفرة', color: 'bg-orange-500', desc: 'مطاعم' },
    { id: 'nadra', name: 'نضرة', color: 'bg-teal-500', desc: 'جمال' },
    { id: 'dukkana', name: 'دكانة', color: 'bg-green-600', desc: 'بقالة' },
    { id: 'laqta', name: 'لقطة', color: 'bg-slate-700', desc: 'منتج واحد' },
    { id: 'farfoosha', name: 'فرفوشة', color: 'bg-indigo-400', desc: 'أطفال' },
    { id: 'nabd', name: 'نبض', color: 'bg-red-600', desc: 'رياضة' },
    { id: 'rufoof', name: 'رفوف', color: 'bg-amber-700', desc: 'كتب' },
    { id: 'watheer', name: 'وثير', color: 'bg-stone-500', desc: 'مفروشات' },
    { id: 'qirat', name: 'قيراط', color: 'bg-yellow-500', desc: 'مجوهرات' },
    { id: 'silicon', name: 'سيليكون', color: 'bg-gray-800', desc: 'تقنية' },
    { id: 'rukn-almanzil', name: 'ركن المنزل', color: 'bg-emerald-700', desc: 'منزل' },
    { id: 'artwall', name: 'ArtWall', color: 'bg-fuchsia-600', desc: 'ديكور' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-8 font-sans" dir="rtl">
      <h1 className="text-5xl font-extrabold mb-4 text-gray-900">معرض القوالب (18 قالب)</h1>
      <p className="text-xl text-gray-500 mb-12">اختر قالباً لمعاينته فوراً</p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full max-w-7xl">
        {templates.map((tpl) => (
          <Link key={tpl.id} href={`/preview/${tpl.id}`}>
            <div className={`${tpl.color} text-white p-8 rounded-3xl shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer text-center h-full flex flex-col justify-center`}>
              <h2 className="text-2xl font-extrabold mb-2">{tpl.name}</h2>
              <p className="opacity-90 text-sm">{tpl.desc}</p>
            </div>
          </Link>
        ))}
      </div>
      
      <div className="mt-12">
         <Link href="/" className="text-gray-500 hover:text-blue-600 font-bold underline transition">
            العودة للصفحة الرئيسية
         </Link>
      </div>
    </div>
  );
}
