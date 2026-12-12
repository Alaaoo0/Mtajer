'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function StoreStatusToggle({ isOpen }: { isOpen: boolean }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const toggleStatus = async () => {
    setLoading(true);
    await fetch('/api/dashboard/store-status', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isOpen: !isOpen })
    });
    toast.success(!isOpen ? 'تم فتح المتجر بنجاح!' : 'تم إغلاق المتجر مؤقتاً');
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
      <span className="text-sm font-bold text-gray-600">حالة المتجر:</span>
      <button onClick={toggleStatus} disabled={loading} className={`px-4 py-1.5 rounded-lg text-sm font-bold transition ${isOpen ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-red-100 text-red-700 hover:bg-red-200'}`}>
        {loading ? '...' : isOpen ? 'مفتوح' : 'مغلق'}
      </button>
    </div>
  );
}
