'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2, Pencil, X, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductActions({ product }: { product: any }) {
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: product.name,
    price: product.price,
    category: product.category,
    description: product.description || '',
    image: product.image
  });

  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    await fetch(`/api/products/${product.id}`, { method: 'DELETE' });
    toast.success('تم حذف المنتج (العداد ما بينقص)');
    setIsDeleteOpen(false);
    router.refresh();
    setLoading(false);
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch(`/api/products/${product.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    toast.success('تم تعديل المنتج بنجاح');
    setIsEditOpen(false);
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
      <button onClick={() => setIsEditOpen(true)} className="flex-1 flex items-center justify-center gap-1 bg-blue-50 text-blue-600 py-1.5 rounded-lg text-xs font-bold hover:bg-blue-100 transition">
        <Pencil size={14} /> تعديل
      </button>
      <button onClick={() => setIsDeleteOpen(true)} className="flex-1 flex items-center justify-center gap-1 bg-red-50 text-red-600 py-1.5 rounded-lg text-xs font-bold hover:bg-red-100 transition">
        <Trash2 size={14} /> حذف
      </button>

      {/* نافذة التعديل */}
      {isEditOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditOpen(false)}></div>
          <form onSubmit={handleEdit} className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4 border-b pb-3">
              <h2 className="text-xl font-bold text-gray-900">تعديل المنتج</h2>
              <button type="button" onClick={() => setIsEditOpen(false)} className="text-gray-400 hover:text-red-500"><X size={20}/></button>
            </div>

            <div className="space-y-3 mb-6">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">اسم المنتج</label>
                <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 font-bold" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">السعر (بالليرة)</label>
                <input type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 font-bold" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">القسم</label>
                <input type="text" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 font-bold" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1">الوصف</label>
                <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500 h-24 resize-none"></textarea>
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition">{loading ? 'جاري الحفظ...' : 'حفظ التعديلات'}</button>
          </form>
        </div>
      )}

      {/* نافذة الحذف */}
      {isDeleteOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsDeleteOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-4"><AlertTriangle size={32} /></div>
            <h3 className="text-xl font-bold mb-2">حذف المنتج؟</h3>
            <p className="text-gray-500 mb-6 text-sm">هل أنت متأكد؟ العداد لن ينقص، يرجى ترقية الباقة لإضافة المزيد.</p>
            <div className="flex gap-2">
              <button onClick={() => setIsDeleteOpen(false)} className="flex-1 bg-gray-100 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition">إلغاء</button>
              <button onClick={handleDelete} disabled={loading} className="flex-1 bg-red-500 text-white py-2.5 rounded-xl font-bold hover:bg-red-600 transition">{loading ? '...' : 'احذف'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
