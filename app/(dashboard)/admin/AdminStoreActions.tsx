'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Power, PowerOff, Calendar, Pencil, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminStoreActions({ store }: { store: any }) {
  const [loading, setLoading] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  
  // حالات الفلترة السريعة
  const [plan, setPlan] = useState(store.plan);
  const [isActive, setIsActive] = useState(store.isActive);
  const [expiryDate, setExpiryDate] = useState(
    store.planExpiresAt ? new Date(store.planExpiresAt).toISOString().split('T')[0] : ''
  );

  // حالات التعديل الشامل
  const [editData, setEditData] = useState({
    storeName: store.name,
    ownerName: store.owner.name,
    ownerPhone: store.owner.phone || '',
    paymentDetails: store.paymentDetails || '',
    shippingRates: store.shippingRates || ''
  });

  const router = useRouter();

  // حفظ التعديلات السريعة (الباقة والتاريخ)
  const handleQuickUpdate = async () => {
    setLoading(true);
    await fetch('/api/admin/stores', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ storeId: store.id, plan, isActive, planExpiresAt: expiryDate || null })
    });
    toast.success('تم حفظ التعديلات السريعة');
    router.refresh();
    setLoading(false);
  };

  // حفظ التعديلات الشاملة (من النافذة)
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/admin/stores', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        storeId: store.id, 
        plan, 
        isActive, 
        planExpiresAt: expiryDate || null,
        ...editData
      })
    });
    toast.success('تم تحديث بيانات المتجر بنجاح!');
    setIsEditOpen(false);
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

      {/* زر حفظ السريع */}
      <button 
        onClick={handleQuickUpdate}
        disabled={loading}
        className="bg-blue-600 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? '...' : 'حفظ'}
      </button>

      {/* زر فتح نافذة التعديل الشامل */}
      <button 
        onClick={() => setIsEditOpen(true)}
        className="bg-gray-800 text-white p-2 rounded-lg hover:bg-black transition"
        title="تعديل بيانات المتجر والتاجر"
      >
        <Pencil size={16} />
      </button>

      {/* نافذة التعديل الشامل */}
      {isEditOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditOpen(false)}></div>
          <form onSubmit={handleEditSubmit} className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg p-6 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6 border-b pb-3">
              <h3 className="text-xl font-bold text-gray-900">تعديل شامل للمتجر</h3>
              <button type="button" onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-red-500"><X size={24}/></button>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">اسم المتجر</label>
                <input type="text" value={editData.storeName} onChange={e => setEditData({...editData, storeName: e.target.value})} className="w-full p-2.5 border rounded-lg" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">اسم التاجر</label>
                  <input type="text" value={editData.ownerName} onChange={e => setEditData({...editData, ownerName: e.target.value})} className="w-full p-2.5 border rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">رقم هاتف التاجر</label>
                  <input type="tel" dir="ltr" value={editData.ownerPhone} onChange={e => setEditData({...editData, ownerPhone: e.target.value})} className="w-full p-2.5 border rounded-lg text-left font-mono" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">بيانات الدفع (رقم الويش / البنك)</label>
                <textarea rows={3} value={editData.paymentDetails} onChange={e => setEditData({...editData, paymentDetails: e.target.value})} placeholder="Whish: 76 123 456..." className="w-full p-2.5 border rounded-lg font-mono text-sm"></textarea>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">أسعار الشحن (لكل منطقة في سطر)</label>
                <textarea rows={3} value={editData.shippingRates} onChange={e => setEditData({...editData, shippingRates: e.target.value})} placeholder="بيروت: 50000&#10;طرابلس: 80000" className="w-full p-2.5 border rounded-lg font-mono text-sm"></textarea>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-blue-700 transition shadow-lg">
              <Save size={20} /> {loading ? 'جاري الحفظ...' : 'حفظ كل التعديلات'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
