import Link from 'next/link';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default async function SuccessPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center font-sans p-4" dir="rtl">
      <div className="bg-white p-10 rounded-3xl shadow-xl max-w-md w-full text-center border border-gray-100">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={48} />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-4">تم استلام طلبك!</h1>
        <p className="text-gray-500 mb-8 leading-relaxed">شكراً لتسوقك من متجرنا. تم إرسال طلبك للتاجر بنجاح، وسيتم التواصل معك قريباً لتأكيد التوصيل.</p>
        <Link href={`/${storeSlug}`} className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition inline-flex items-center gap-2">
          <ArrowRight size={20} /> العودة للمتجر
        </Link>
      </div>
    </div>
  );
}
