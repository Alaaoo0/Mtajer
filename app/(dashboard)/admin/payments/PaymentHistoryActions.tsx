'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';

export default function PaymentHistoryActions() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleClearHistory = async () => {
    if (!confirm('هل أنت متأكد من مسح كل سجل المدفوعات (المقبولة والمرفوضة)؟ لا يمكن التراجع!')) return;
    
    setLoading(true);
    await fetch('/api/admin/payments/history', {
      method: 'DELETE'
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <button 
      onClick={handleClearHistory} 
      disabled={loading}
      className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-100 transition disabled:opacity-50"
    >
      <Trash2 size={16} /> {loading ? 'جاري المسح...' : 'مسح السجل'}
    </button>
  );
}
