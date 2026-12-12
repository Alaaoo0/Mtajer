'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Power, PowerOff, Calendar } from 'lucide-react';

export default function AdminStoreActions({ store }: { store: any }) {
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState(store.plan);
  const [isActive, setIsActive] = useState(store.isActive);
  const [expiryDate, setExpiryDate] = useState(
    store.planExpiresAt ? new Date(store.planExpiresAt).toISOString().split('T')[0] : ''
  );
  const router = useRouter();

  const handleUpdate = async () => {
    setLoading(true);
    await fetch('/api/admin/stores', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeId: store.id, plan, isActive, planExpiresAt: expiryDate || null })
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* اختيار الباقة */}
      <select 
        value={plan} 
        onChange={(e) => setPlan(e.target.value)}
        className="bg-white border border-gray-300 text-gray-900 text-xs rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-2 font-bold"
      >
        <option value="FREE">FREE</option>
        <option value="PRO">PRO</option>
        <option value="BUSINESS">BUSINESS</option>
      </select>

      {/* اختيار تاريخ الانتهاء */}
      <div className="flex items-center gap-1 bg-white border border-gray-300 rounded-lg px-2 py-1.5 shadow-sm">
        <Calendar size={14} className="text-gray-500" />
        <input 
          type="date" 
          value={expiryDate} 
          onChange={(e) => setExpiryDate(e.target.value)}
          className="bg-transparent text-xs outline-none font-bold text-gray-700"
        />
      </div>

      {/* زر التفعيل/التجميد */}
      <button 
        onClick={() => setIsActive(!isActive)}
        className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition ${isActive ? 'bg-red-50 text-red-600 hover:bg-red-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
      >
        {isActive ? <><PowerOff size={14}/> تجميد</> : <><Power size={14}/> تفعيل</>}
      </button>

      {/* زر الحفظ */}
      <button 
        onClick={handleUpdate}
        disabled={loading}
        className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? '...' : 'حفظ'}
      </button>
    </div>
  );
}
