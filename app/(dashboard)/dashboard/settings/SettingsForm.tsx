'use client';
import { useState } from 'react';
import { Save, ArrowRight, CreditCard, Truck, Clock, MessageCircle, Phone } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

export default function SettingsForm({ store }: { store: any }) {
  const [formData, setFormData] = useState({
    name: store.name,
    description: store.description || '',
    templateId: store.templateId,
    primaryColor: store.primaryColor || '#2563eb',
    paymentDetails: store.paymentDetails || '',
    shippingRates: store.shippingRates || '',
    openingHours: store.openingHours || '',
    deliveryInfo: store.deliveryInfo || '',
    whatsappNumber: store.whatsappNumber || '',
    whishNumber: store.whishNumber || ''
  });
  const [logoBase64, setLogoBase64] = useState(store.logo || '');
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1 * 1024 * 1024) {
        setError('حجم الشعار كبير جداً! يرجى اختيار صورة أقل من 1 ميجابايت.');
        return;
      }
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => setLogoBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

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
        toast.success('تم حفظ الإعدادات بنجاح!');
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
        router.refresh();
      } else {
        const data = await res.json();
        throw new Error(data.error);
      }
    } catch (err: any) {
      setError(err.message || 'حدث خطأ أثناء الحفظ');
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-black text-gray-900">إعدادات المتجر</h2>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-blue-50 px-4 py-2 rounded-xl transition"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>
      
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 max-w-3xl">
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 font-bold">{error}</div>}
        
        <form onSubmit={handleSave} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">اسم المتجر</label>
              <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" required />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">اللون الأساسي</label>
              <input type="color" value={formData.primaryColor} onChange={e => setFormData({...formData, primaryColor: e.target.value})} className="w-full p-1 h-[50px] border border-gray-200 rounded-xl cursor-pointer" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">وصف المتجر</label>
            <textarea rows={2} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"></textarea>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><MessageCircle className="text-green-500" /> التواصل والدفع</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">رقم الواتساب (لاستلام الطلبات)</label>
                <input type="tel" dir="ltr" value={formData.whatsappNumber} onChange={e => setFormData({...formData, whatsappNumber: e.target.value})} placeholder="+961 76 123 456" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-green-500 text-left font-mono" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">رقم الويش (للدفع)</label>
                <input type="tel" dir="ltr" value={formData.whishNumber} onChange={e => setFormData({...formData, whishNumber: e.target.value})} placeholder="+961 76 123 456" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-left font-mono" />
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Truck /> التوصيل والشحن</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">ساعات العمل</label>
                <input type="text" value={formData.openingHours} onChange={e => setFormData({...formData, openingHours: e.target.value})} placeholder="مثال: مفتوح يومياً من 10 صباحاً حتى 12 منتصف الليل" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">معلومات التوصيل</label>
                <input type="text" value={formData.deliveryInfo} onChange={e => setFormData({...formData, deliveryInfo: e.target.value})} placeholder="مثال: توصيل لجميع المناطق" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">مناطق وأسعار الشحن</label>
              <textarea rows={3} value={formData.shippingRates} onChange={e => setFormData({...formData, shippingRates: e.target.value})} placeholder="مثال:&#10;بيروت: 50000&#10;طرابلس: 80000" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"></textarea>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><CreditCard /> بيانات الدفع الأخرى (اختياري)</h3>
            <textarea rows={2} value={formData.paymentDetails} onChange={e => setFormData({...formData, paymentDetails: e.target.value})} placeholder="مثال: Bank Audi: 12345678" className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"></textarea>
          </div>
          
          <button type="submit" disabled={loading} className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 transition disabled:opacity-50 shadow-lg w-full md:w-auto">
            <Save size={20} /> {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </button>
        </form>
      </div>
    </div>
  );
}
