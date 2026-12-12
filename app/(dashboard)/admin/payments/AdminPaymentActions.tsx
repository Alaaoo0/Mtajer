'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check } from 'lucide-react';

export default function AdminPaymentActions({ storeId }: { storeId: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleActivate = async () => {
    if (!confirm('هل أنت متأكد أنك استلمت المبلغ وقمت بتفعيل المتجر؟')) return;
    
    setLoading(true);
    await fetch('/api/admin/stores', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeId, plan: 'PRO', isActive: true }) // بنفعله على باقة PRO افتراضياً
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <button 
      onClick={handleActivate} 
      disabled={loading}
      className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-600 transition shadow-md shadow-green-200 disabled:opacity-50"
    >
      <Check size={16} /> {loading ? 'جاري التفعيل...' : 'تفعيل المتجر'}
    </button>
  );
}
