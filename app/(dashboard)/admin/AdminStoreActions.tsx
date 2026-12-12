'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Power, PowerOff } from 'lucide-react';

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
        className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 font-bold"
      >
        <option value="FREE">مجاني (FREE)</option>
        <option value="PRO">احترافي (PRO)</option>
        <option value="BUSINESS">أعمال (BUSINESS)</option>
      </select>

      <button 
        onClick={() => handleUpdate(store.plan, !store.isActive)}
        disabled={loading}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition ${store.isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-500 text-white hover:bg-green-600 shadow-md shadow-green-200'}`}
      >
        {store.isActive ? <><PowerOff size={16}/> تجميد</> : <><Power size={16}/> تفعيل</>}
      </button>
    </div>
  );
}
