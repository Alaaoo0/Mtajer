'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, CheckCircle, Copy } from 'lucide-react';

export default function PricingButton({ plan, isPopular }: { plan: string, isPopular: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [receipt, setReceipt] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!receipt) return setError('الرجاء إدخال رقم العملية أو لصق الإيصال');
    
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/dashboard/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan, receipt })
      });
      
      if (res.ok) {
        alert('تم إرسال طلبك بنجاح! سيتم تفعيل حسابك بعد مراجعة الدفع.');
        router.push('/dashboard');
      } else {
        const data = await res.json();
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
    alert('تم نسخ الرقم!');
  };

  return (
    <>
      <button onClick={() => setIsOpen(true)} className={`block w-full py-3 rounded-xl text-center font-bold transition ${isPopular || plan === 'BUSINESS' ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
        اشترك الآن
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md p-8" dir="rtl">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600"><X size={24}/></button>
            
            <h2 className="text-2xl font-extrabold text-gray-900 mb-2">إتمام الاشتراك</h2>
            <p className="text-gray-500 mb-6">لتفعيل باقة {plan}، يرجى تحويل المبلغ إلى الحساب التالي:</p>
            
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
              <label className="block text-sm font-bold text-gray-700 mb-2">رقم العملية (Transaction ID) أو لصق الإيصال</label>
              <textarea required rows={3} value={receipt} onChange={e => setReceipt(e.target.value)} placeholder="مثال: TRX-987654321" className="w-full p-3 border border-gray-200 rounded-lg mb-4 outline-none focus:ring-2 focus:ring-blue-500"></textarea>
              
              {error && <p className="text-red-500 text-sm font-bold mb-4">{error}</p>}
              
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2">
                <CheckCircle size={20} /> {loading ? 'جاري الإرسال...' : 'لقد قمت بالدفع، إرسال الطلب'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
