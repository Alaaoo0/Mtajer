'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddProductForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', image: '', description: '' });
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (res.ok) {
      setIsOpen(false);
      setFormData({ name: '', price: '', image: '', description: '' });
      router.refresh(); // تحديث الصفحة لجلب المنتج الجديد
    }
  };

  if (!isOpen) {
    return <button onClick={() => setIsOpen(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">+ إضافة منتج</button>;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" dir="rtl">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-4">إضافة منتج جديد</h2>
        <input type="text" placeholder="اسم المنتج" required className="w-full p-2 border rounded mb-3" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="number" placeholder="السعر (بالليرة)" required className="w-full p-2 border rounded mb-3" onChange={e => setFormData({...formData, price: e.target.value})} />
        <input type="text" placeholder="رابط الصورة (URL)" className="w-full p-2 border rounded mb-3" onChange={e => setFormData({...formData, image: e.target.value})} />
        <textarea placeholder="وصف المنتج" className="w-full p-2 border rounded mb-4" onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">إلغاء</button>
          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded font-bold">حفظ</button>
        </div>
      </form>
    </div>
  );
}
