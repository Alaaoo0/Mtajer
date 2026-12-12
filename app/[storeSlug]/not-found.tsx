import Link from 'next/link';
import { ArrowRight, Store } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans" dir="rtl">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100">
        <div className="w-24 h-24 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Store size={48} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">المتجر غير موجود!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">عذراً يا boss man، الرابط الذي تحاول الوصول إليه غير صحيح، أو أن المتجر قد تم حذفه نهائياً.</p>
        <Link href="/" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition inline-flex items-center gap-2 w-full justify-center">
          <ArrowRight size={20} /> العودة للمنصة
        </Link>
      </div>
    </div>
  );
}
