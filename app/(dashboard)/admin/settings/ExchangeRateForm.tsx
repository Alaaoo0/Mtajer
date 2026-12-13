'use client';
import { useState, useEffect } from 'react';
import { Save, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ExchangeRateForm() {
  const [rate, setRate] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/admin/settings/exchange-rate')
      .then(res => res.json())
      .then(data => setRate(data.rate.toString()))
      .catch(() => toast.error('فشل في جلب سعر الصرف'));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/admin/settings/exchange-rate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ rate: parseFloat(rate) })
    });
    if (res.ok) {
      toast.success('تم تحديث سعر الصرف بنجاح!');
    } else {
      toast.error('حدث خطأ');
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 max-w-md">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><DollarSign className="text-blue-600"/> سعر صرف الدولار</h2>
      <p className="text-sm text-gray-500 mb-4">أدخل سعر صرف الدولار مقابل الليرة اللبنانية.</p>
      <div className="flex gap-2">
        <input 
          type="number" 
          value={rate} 
          onChange={e => setRate(e.target.value)} 
          className="flex-1 p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono" 
          placeholder="مثال: 89500"
          required
        />
        <button type="submit" disabled={loading} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2">
          <Save size={20} /> {loading ? '...' : 'حفظ'}
        </button>
      </div>
    </form>
  );
}
