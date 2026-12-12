'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddProductForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', description: '' });
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...formData, image: imageBase64 || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' })
    });
    if (res.ok) {
      setIsOpen(false);
      setFormData({ name: '', price: '', description: '' });
      setImageBase64('');
      router.refresh();
    }
    setLoading(false);
  };

  if (!isOpen) {
    return <button onClick={() => setIsOpen(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700">+ إضافة منتج</button>;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" dir="rtl">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold mb-4">إضافة منتج جديد</h2>
        <input type="text" placeholder="اسم المنتج" required className="w-full p-2 border rounded mb-3" onChange={e => setFormData({...formData, name: e.target.value})} />
        <input type="number" placeholder="السعر (بالليرة)" required className="w-full p-2 border rounded mb-3" onChange={e => setFormData({...formData, price: e.target.value})} />
        
        <div className="mb-3">
          <label className="block text-sm font-bold text-gray-700 mb-1">صورة المنتج (من جهازك)</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full p-2 border rounded text-sm bg-gray-50" />
          {imageBase64 && <img src={imageBase64} className="mt-2 h-20 w-20 object-cover rounded" alt="Preview" />}
        </div>

        <textarea placeholder="وصف المنتج" className="w-full p-2 border rounded mb-4" onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
        
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">إلغاء</button>
          <button type="submit" disabled={loading} className="px-4 py-2 bg-blue-600 text-white rounded font-bold disabled:opacity-50">{loading ? 'جاري الحفظ...' : 'حفظ'}</button>
        </div>
      </form>
    </div>
  );
}
