import Link from 'next/link';
import { Store, Zap, CheckCircle, ArrowRight } from 'lucide-react';

export default function SaaSLanding() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans" dir="rtl">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 border-b border-gray-200 bg-white max-w-7xl mx-auto">
        <h1 className="text-3xl font-extrabold text-blue-600 tracking-tight">متاجر | Mtajer</h1>
        <div className="flex gap-4">
          <Link href="/login" className="text-gray-600 font-bold hover:text-blue-600 py-2 transition">تسجيل الدخول</Link>
          <Link href="/register" className="bg-blue-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200">ابدأ الآن مجاناً</Link>
        </div>
      </nav>

      {/* Hero */}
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

      {/* Features */}
      <section className="py-24 max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition">
          <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Store size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">متجرك الخاص</h3>
          <p className="text-gray-500 leading-relaxed">احصل على رابط خاص لمتجرك، وأضف منتجاتك وابدأ البيع فوراً.</p>
        </div>
        <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition">
          <div className="w-16 h-16 bg-yellow-50 text-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Zap size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">أداء فائق السرعة</h3>
          <p className="text-gray-500 leading-relaxed">تقنية Next.js تضمن لك متجراً سريعاً جداً ومتوافقاً 100% مع محركات البحث.</p>
        </div>
        <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-xl transition">
          <div className="w-16 h-16 bg-green-50 text-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={32} />
          </div>
          <h3 className="text-2xl font-bold mb-3 text-gray-800">18 قالب جاهز</h3>
          <p className="text-gray-500 leading-relaxed">اختر من بين 18 قالباً لجميع المجالات (أزياء، إلكترونيات، عطور، وغيرها).</p>
        </div>
      </section>
    </div>
  );
}
