import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    { name: 'الباقة المجانية', price: '0', features: ['متجر واحد', '10 منتجات', 'قالب أساسي'], color: 'bg-gray-100' },
    { name: 'الباقة الاحترافية', price: '29', features: ['متجر واحد', 'منتجات غير محدودة', 'كل الـ 18 قالب', 'دعم فني'], color: 'bg-blue-600 text-white', popular: true },
    { name: 'باقة الأعمال', price: '99', features: ['متاجر غير محدودة', 'كل الـ 18 قالب', 'ربط الدومين الخاص', 'أولوية الدعم'], color: 'bg-gray-900 text-white' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-20 font-sans" dir="rtl">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">خطط تناسب طموحك</h1>
        <p className="text-xl text-gray-500">اختر الباقة المناسبة وابدأ رحلتك التجارية اليوم</p>
      </div>
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div key={i} className={`p-8 rounded-3xl shadow-lg border border-gray-200 ${plan.color} relative`}>
            {plan.popular && <span className="absolute -top-4 right-1/2 translate-x-1/2 bg-yellow-400 text-yellow-900 font-bold px-4 py-1 rounded-full text-sm">الأكثر شعبية</span>}
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <div className="text-4xl font-extrabold mb-6">${plan.price}<span className="text-lg font-normal opacity-70">/شهر</span></div>
            <ul className="space-y-4 mb-8">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3"><Check size={20} className={plan.popular || plan.price === '99' ? 'text-green-400' : 'text-blue-600'} /> {f}</li>
              ))}
            </ul>
            <Link href="/register" className={`block w-full py-3 rounded-xl text-center font-bold transition ${plan.popular || plan.price === '99' ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              اختر الباقة
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
