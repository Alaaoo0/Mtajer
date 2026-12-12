'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, X } from 'lucide-react';

export default function AdminPaymentActions({ requestId }: { requestId: string }) {
  const [loading, setLoading] = useState('');
  const router = useRouter();

  const handleAction = async (action: 'APPROVE' | 'REJECT') => {
    if (!confirm(`هل أنت متأكد من ${action === 'APPROVE' ? 'قبول' : 'رفض'} هذا الطلب؟`)) return;
    
    setLoading(action);
    await fetch('/api/admin/payments', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, action })
    });
    router.refresh();
    setLoading('');
  };

  return (
    <div className="flex gap-2">
      <button onClick={() => handleAction('APPROVE')} disabled={!!loading} className="flex items-center gap-1 px-3 py-1.5 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-600 transition disabled:opacity-50">
        <Check size={16} /> {loading === 'APPROVE' ? '...' : 'قبول'}
      </button>
      <button onClick={() => handleAction('REJECT')} disabled={!!loading} className="flex items-center gap-1 px-3 py-1.5 bg-red-100 text-red-600 rounded-lg text-sm font-bold hover:bg-red-200 transition disabled:opacity-50">
        <X size={16} /> {loading === 'REJECT' ? '...' : 'رفض'}
      </button>
    </div>
  );
}
