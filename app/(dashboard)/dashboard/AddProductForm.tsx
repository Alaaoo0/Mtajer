'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Plus, X } from 'lucide-react';

export default function AddProductForm({ currentCount, limit, plan }: { currentCount: number, limit: number, plan: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', category: '', stock: '10' });
  const [imageBase64, setImageBase64] = useState('');
  const [extraImages, setExtraImages] = useState<string[]>([]);
  const [variants, setVariants] = useState<{name: string, stock: string, priceDiff: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const isLimitReached = currentCount >= limit;

  if (isLimitReached) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-red-500 font-bold">وصلت للحد الأقصى ({limit} منتجات)</span>
        <a href="/pricing" className="bg-yellow-400 text-yellow-900 px-4 py-2 rounded-lg text-sm font-bold hover:bg-yellow-500 transition">ترقية الباقة</a>
      </div>
    );
  }

  const compressImage = (file: File, callback: (base64: string) => void) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600;
        const scaleSize = MAX_WIDTH / img.width;
        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scaleSize;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        callback(canvas.toDataURL('image/webp', 0.6));
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleMainImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) compressImage(file, setImageBase64);
  };

  const handleExtraImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).slice(0, 4).forEach(file => {
        compressImage(file, (base64) => setExtraImages(prev => [...prev, base64]));
      });
    }
  };

  const removeExtraImage = (index: number) => {
    setExtraImages(prev => prev.filter((_, i) => i !== index));
  };

  const addVariant = () => setVariants([...variants, { name: '', stock: '0', priceDiff: '0' }]);
  const removeVariant = (index: number) => setVariants(variants.filter((_, i) => i !== index));
  const updateVariant = (index: number, field: string, value: string) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if(!formData.category.trim()) {
       setError('الرجاء إدخال القسم');
       setLoading(false);
       return;
    }

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          ...formData, 
          image: imageBase64 || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 
          images: extraImages,
          variants 
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'حدث خطأ');
      
      toast.success('تمت إضافة المنتج بنجاح!');
      setIsOpen(false);
      setFormData({ name: '', price: '', description: '', category: '', stock: '10' });
      setImageBase64('');
      setExtraImages([]);
      setVariants([]);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return <button onClick={() => setIsOpen(true)} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition shadow-md">+ إضافة منتج ({currentCount}/{limit})</button>;
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-4" dir="rtl">
      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl w-full max-w-lg shadow-2xl overflow-y-auto max-h-[90vh]">
        <h2 className="text-2xl font-bold mb-6 text-gray-900 border-b pb-3">إضافة منتج جديد</h2>
        
        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm font-bold">{error}</div>}
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">اسم المنتج</label>
            <input type="text" placeholder="مثال: قميص قطني" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">السعر (USD)</label>
              <input type="number" step="0.01" placeholder="مثال: 10" required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">الكمية</label>
              <input type="number" placeholder="10" required value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">القسم *</label>
            <input type="text" placeholder="إلكترونيات..." required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">الصورة الرئيسية *</label>
            <input type="file" accept="image/*" onChange={handleMainImage} className="w-full p-2 border border-gray-200 rounded-lg text-sm bg-gray-50" required />
            {imageBase64 && <img src={imageBase64} className="mt-2 h-20 w-20 object-cover rounded-lg border" alt="Preview" />}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">صور إضافية (حتى 4 صور)</label>
            <input type="file" accept="image/*" multiple onChange={handleExtraImages} className="w-full p-2 border border-gray-200 rounded-lg text-sm bg-gray-50" />
            <div className="flex gap-2 mt-2 flex-wrap">
              {extraImages.map((img, i) => (
                <div key={i} className="relative">
                  <img src={img} className="h-16 w-16 object-cover rounded-lg border" alt={`Extra ${i}`} />
                  <button type="button" onClick={() => removeExtraImage(i)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5"><X size={12}/></button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-bold text-gray-700">خيارات المنتج (مقاسات/ألوان)</label>
              <button type="button" onClick={addVariant} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-md font-bold flex items-center gap-1 transition"><Plus size={14}/> إضافة خيار</button>
            </div>
            
            {variants.map((v, i) => (
              <div key={i} className="flex gap-2 mb-2 items-center">
                <input type="text" placeholder="أحمر - L" value={v.name} onChange={e => updateVariant(i, 'name', e.target.value)} className="flex-1 p-2 border border-gray-200 rounded-lg text-sm" required />
                <input type="number" placeholder="الكمية" value={v.stock} onChange={e => updateVariant(i, 'stock', e.target.value)} className="w-20 p-2 border border-gray-200 rounded-lg text-sm" required />
                <button type="button" onClick={() => removeVariant(i)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg"><X size={16}/></button>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">وصف المنتج</label>
            <textarea placeholder="وصف..." className="w-full p-3 border border-gray-200 rounded-lg h-20 outline-none focus:border-blue-500 resize-none" onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
          </div>
        </div>
        
        <div className="flex justify-end gap-2">
          <button type="button" onClick={() => setIsOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg font-bold">إلغاء</button>
          <button type="submit" disabled={loading} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold disabled:opacity-50">{loading ? 'جاري الحفظ...' : 'حفظ المنتج'}</button>
        </div>
      </form>
    </div>
  );
}
