'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Tag, Plus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function CouponManager({ coupons, plan }: { coupons: any[], plan: string }) {
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const limits = { FREE: 1, PRO: 10, BUSINESS: 999999 };
  const currentLimit = limits[plan as keyof typeof limits] || 1;
  const isLimitReached = coupons.length >= currentLimit;

  const handleAdd = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await fetch('/api/dashboard/coupons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, discount })
    });
    const data = await res.json();
    
    if (res.ok) {
      setCode(''); setDiscount(''); router.refresh();
    } else {
      setError(data.error);
    }
    setLoading(false);
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">كوبونات الخصم</h2>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline">
          <ArrowRight size={18} /> العودة للرئيسية
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
          <h3 className="text-xl font-bold mb-4">إضافة كوبون جديد ({coupons.length}/{currentLimit})</h3>
          
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-bold">{error}</div>}
          
          {isLimitReached ? (
            <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-center">
              <p className="text-yellow-800 font-bold mb-3 text-sm">لقد وصلت للحد الأقصى في باقتك الحالية.</p>
              <a href="/pricing" className="bg-yellow-400 text-yellow-900 px-6 py-2 rounded-lg font-bold hover:bg-yellow-500 transition inline-block w-full">ترقية الباقة</a>
            </div>
          ) : (
            <form onSubmit={handleAdd} className="space-y-4">
              <input type="text" placeholder="كود الخصم (مثلاً: BOSS10)" required value={code} onChange={e => setCode(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg uppercase outline-none focus:border-blue-500" />
              <input type="number" placeholder="نسبة الخصم %" required min="1" max="100" value={discount} onChange={e => setDiscount(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 flex items-center justify-center gap-2 transition disabled:opacity-50">
                <Plus size={20} /> {loading ? 'جاري...' : 'إضافة الكوبون'}
              </button>
            </form>
          )}
        </div>
        
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold mb-4">الكوبونات النشطة</h3>
          <div className="space-y-4">
            {coupons.length === 0 ? <p className="text-gray-500 text-center py-8">لا يوجد كوبونات حالياً.</p> : coupons.map(c => (
              <div key={c.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-lg bg-gray-50">
                <div className="flex items-center gap-3">
                  <Tag className="text-blue-600" />
                  <span className="font-mono font-bold text-lg">{c.code}</span>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold text-sm">خصم {c.discount}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
