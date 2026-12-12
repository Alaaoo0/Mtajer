'use client';
import { useState } from 'react';
import { Save, ArrowRight, CreditCard, Truck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SettingsForm({ store }: { store: any }) {
  const [formData, setFormData] = useState({
    name: store.name,
    description: store.description || '',
    templateId: store.templateId,
    primaryColor: store.primaryColor || '#2563eb',
    paymentDetails: store.paymentDetails || '',
    shippingRates: store.shippingRates || ''
  });
  const [logoBase64, setLogoBase64] = useState(store.logo || '');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleSave = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/store/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, logo: logoBase64 })
      });
      if (res.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        router.refresh();
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (err: any) {
      setError(err.message || 'حدث خطأ');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">إعدادات المتجر</h2>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl">
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 font-bold">{error}</div>}
        
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">اسم المتجر</label>
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">اللون الأساسي</label>
              <input type="color" value={formData.primaryColor} onChange={e => setFormData({...formData, primaryColor: e.target.value})} className="w-full p-1 h-[50px] border border-gray-200 rounded-lg cursor-pointer" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">وصف المتجر</label>
            <textarea rows={2} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>

          <div className="border-t pt-6">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Truck size={18} /> مناطق وأسعار الشحن</label>
            <textarea rows={3} value={formData.shippingRates} onChange={e => setFormData({...formData, shippingRates: e.target.value})} placeholder="مثال:&#10;بيروت: 50000&#10;طرابلس: 80000&#10;صيدا: 60000" className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"></textarea>
            <p className="text-xs text-gray-500 mt-2">اكتب اسم المنطقة ثم النقطتين الرأسيتين ثم السعر. كل منطقة في سطر جديد.</p>
          </div>

          <div className="border-t pt-6">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><CreditCard size={18} /> بيانات الدفع (تظهر للزبون عند الدفع)</label>
            <textarea rows={3} value={formData.paymentDetails} onChange={e => setFormData({...formData, paymentDetails: e.target.value})} placeholder="مثال:&#10;Whish Money: 76 123 456&#10;Bank Audi: 12345678" className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"></textarea>
          </div>
          
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 flex items-center gap-2 transition disabled:opacity-50">
            <Save size={20} /> {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </button>
          {saved && <p className="text-green-600 font-bold text-sm mt-2">تم حفظ الإعدادات بنجاح!</p>}
        </form>
      </div>
    </div>
  );
}
