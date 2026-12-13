import Link from 'next/link';
import { Store, Zap, CheckCircle, ArrowRight, BookOpen } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans" dir="rtl">
      <nav className="flex justify-between items-center p-6 border-b border-gray-200 bg-white max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">متاجر | Mtajer</h1>
        <div className="flex gap-4">
          <Link href="/blog" className="text-gray-600 font-bold hover:text-blue-600 py-2 transition flex items-center gap-2"><BookOpen size={18}/> المدونة</Link>
          <Link href="/login" className="text-gray-600 font-bold hover:text-blue-600 py-2 transition">تسجيل الدخول</Link>
          <Link href="/register" className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">ابدأ الآن مجاناً</Link>
        </div>
      </nav>

      <header className="text-center py-32 px-4 bg-gradient-to-b from-white to-slate-50">
        <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-bold mb-6 inline-block">المنصة الأولى عربياً</span>
        <h2 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">أنشئ متجرك الإلكتروني <br/><span className="text-blue-600">في دقائق معدودة</span></h2>
        <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">منصة متاجر المتكاملة تمنحك 18 قالب احترافي جاهز، دفع إلكتروني، وإدارة كاملة لمخزونك بدون أي خبرة برمجية.</p>
        <div className="flex justify-center gap-4">
          <Link href="/register" className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-200 flex items-center gap-2">
            جرب المنصة مجاناً <ArrowRight size={20} />
          </Link>
        </div>
      </header>
    </div>
  );
}
