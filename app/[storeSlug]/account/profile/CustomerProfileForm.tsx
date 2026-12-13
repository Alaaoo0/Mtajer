'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowRight, User, Phone, Lock } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CustomerProfileForm({ customer, storeSlug }: { customer: any, storeSlug: string }) {
  const [formData, setFormData] = useState({ 
    name: customer.name, 
    phone: customer.phone, 
    currentPassword: '', 
    newPassword: '' 
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch('/api/customer/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (res.ok) {
        toast.success('تم حفظ التغييرات بنجاح!');
        setFormData({ ...formData, currentPassword: '', newPassword: '' });
        router.refresh();
      } else {
        toast.error(data.error);
      }
    } catch (err) {
      toast.error('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-black text-gray-900">الملف الشخصي</h2>
          <Link href={`/${storeSlug}/account`} className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 transition">
            <ArrowRight size={18} /> العودة لحسابي
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><User size={16}/> الاسم الكامل</label>
                <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><Phone size={16}/> رقم الهاتف</label>
                <input type="tel" dir="ltr" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-left font-mono" />
              </div>
            </div>

            <div className="border-t pt-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2"><Lock size={18}/> تغيير كلمة المرور</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور الحالية</label>
                  <input type="password" placeholder="••••••••" value={formData.currentPassword} onChange={e => setFormData({...formData, currentPassword: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور الجديدة</label>
                  <input type="password" placeholder="••••••••" value={formData.newPassword} onChange={e => setFormData({...formData, newPassword: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">اترك الحقول فارغة إذا لم تكن تريد تغيير كلمة المرور.</p>
            </div>

            <button type="submit" disabled={loading} className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg w-full md:w-auto">
              <Save size={20} /> {loading ? 'جاري الحفظ...' : 'حفظ التغييرات'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
