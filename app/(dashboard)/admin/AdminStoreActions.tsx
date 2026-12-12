'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AdminStoreActions({ store }: { store: any }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdate = async (newPlan: string, newActive: boolean) => {
    setLoading(true);
    await fetch('/api/admin/stores', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeId: store.id, plan: newPlan, isActive: newActive })
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3">
      <select 
        value={store.plan} 
        onChange={(e) => handleUpdate(e.target.value, store.isActive)}
        disabled={loading}
        className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2"
      >
        <option value="FREE">مجاني (FREE)</option>
        <option value="PRO">احترافي (PRO)</option>
        <option value="BUSINESS">أعمال (BUSINESS)</option>
      </select>

      <button 
        onClick={() => handleUpdate(store.plan, !store.isActive)}
        disabled={loading}
        className={`px-3 py-1 rounded text-sm font-bold ${store.isActive ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-green-100 text-green-600 hover:bg-green-200'}`}
      >
        {store.isActive ? 'تجميد المتجر' : 'تفعيل المتجر'}
      </button>
    </div>
  );
}
