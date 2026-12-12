'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function PricingButton({ plan, isPopular }: { plan: string, isPopular: boolean }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubscribe = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/dashboard/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan })
      });
      if (res.ok) {
        alert(`تم ترقية حسابك إلى باقة ${plan} بنجاح!`);
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    } catch (e) {
      router.push('/login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <button onClick={handleSubscribe} disabled={loading} className={`block w-full py-3 rounded-xl text-center font-bold transition ${isPopular || plan === 'BUSINESS' ? 'bg-white text-gray-900 hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
      {loading ? 'جاري المعالجة...' : 'اختر الباقة'}
    </button>
  );
}
