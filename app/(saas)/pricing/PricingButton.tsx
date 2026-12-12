'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, CheckCircle, Copy, ArrowRight } from 'lucide-react';

export default function PricingButton({ plan, isPopular }: { plan: string, isPopular: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubscribe = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (plan !== 'FREE' && !receipt) return setError('الرجاء إدخال رقم العملية');
    
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/dashboard/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, receipt })
      });
      
      const data = await res.json();
      if (res.ok) {
        setIsOpen(false);
        setShowSuccess(true); // نفتح نافذة النجاح
      } else {
        setError(data.error || 'حدث خطأ');
      }
    } catch (e) {
      setError('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  // زر الباقة المجانية
  if (plan === 'FREE') {
    return (
      <>
        <button onClick={() => handleSubscribe()} disabled={loading} className="block w-full py-3 rounded-xl text-center font-bold transition bg-gray-100 text-gray-800 hover:bg-gray-200">
          {loading ? 'جاري التفعيل...' : 'تفعيل مجاني'}
        </button>
        {showSuccess && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSuccess(false)}></div>
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center" dir="rtl">
              <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-extrabold text-gray-900 mb-2">تم تفعيل الباقة المجانية!</h2>
              <p className="text-gray-500 mb-6">يمكنك الآن البدء بإضافة منتجاتك لمتجرك.</p>
              <button onClick={() => router.push('/dashboard')} className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition">الذهاب للوحة التحكم</button>
            </div>
          </div>
        )}
      </>
    );
  }

  // زر الباقات المدفوعة
  return (
    <>
      <button onClick={() => setIsOpen(true)} className={`block w-full py-3 rounded-xl text-center font-bold transition ${isPopular || plan === 'BUSINESS' ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
        اشترك الآن
      </button>

      {/* نافذة الدفع */}
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8" dir="rtl">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600"><X size={24}/></button>
            
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">إتمام الاشتراك</h2>
            <p className="text-gray-500 mb-6 text-sm">لتفعيل باقة <strong className="text-blue-600">{plan}</strong>، يرجى تحويل المبلغ إلى الحساب التالي:</p>
            
            <div className="bg-gray-50 p-4 rounded-xl space-y-3 mb-6 border border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Whish Money:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold">+961 76 123 456</span>
                  <button onClick={() => copyToClipboard('+96176123456')} className="text-blue-600 hover:bg-blue-50 p-1 rounded"><Copy size={16}/></button>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">البنك:</span>
                <span className="font-bold text-sm">Bank Audi - حساب: 12345678</span>
              </div>
            </div>

            <form onSubmit={handleSubscribe}>
              <label className="block text-sm font-bold text-gray-700 mb-2">رقم العملية (Transaction ID)</label>
              <input type="text" required value={receipt} onChange={e => setReceipt(e.target.value)} placeholder="مثال: TRX-987654321" className="w-full p-3 border border-gray-200 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500" />
              
              {error && <p className="text-red-500 text-sm font-bold mb-4">{error}</p>}
              
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
                {loading ? 'جاري الإرسال...' : 'لقد قمت بالدفع، إرسال الطلب'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* نافذة نجاح الدفع */}
      {showSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowSuccess(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center" dir="rtl">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">تم إرسال طلبك!</h2>
            <p className="text-gray-500 mb-6 leading-relaxed">سيتم مراجعة الدفع وتفعيل حسابك قريباً جداً. رح نطيرك للوحة التحكم عشان تبلش شغل.</p>
            <button onClick={() => router.push('/dashboard')} className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-black transition flex justify-center items-center gap-2">
              الذهاب للوحة التحكم <ArrowRight size={18}/>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
