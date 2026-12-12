'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, Truck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function OrderStatusBtn({ orderId, currentStatus }: { orderId: string, currentStatus: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const updateStatus = async (status: string) => {
    setLoading(true);
    await fetch('/api/dashboard/orders', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId, status })
    });
    toast.success('تم تحديث حالة الطلب بنجاح');
    router.refresh();
    setLoading(false);
  };

  if (currentStatus === 'DELIVERED') return <span className="text-green-600 font-bold text-sm">تم التوصيل</span>;

  return (
    <div className="flex gap-2">
      {currentStatus === 'PENDING' && <button onClick={() => updateStatus('SHIPPED')} disabled={loading} className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-blue-200 flex items-center gap-1 transition disabled:opacity-50"><Truck size={14}/> شحن</button>}
      {currentStatus === 'SHIPPED' && <button onClick={() => updateStatus('DELIVERED')} disabled={loading} className="bg-green-100 text-green-700 px-3 py-1.5 rounded-lg text-sm font-bold hover:bg-green-200 flex items-center gap-1 transition disabled:opacity-50"><CheckCircle size={14}/> توصيل</button>}
    </div>
  );
}
