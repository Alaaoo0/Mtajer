'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Plus, X, Image as ImageIcon, Loader2, Wand2 } from 'lucide-react';

export default function AddProductForm({ currentCount, limit, plan }: { currentCount: number, limit: number, plan: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', price: '', description: '', category: '', stock: '10' });
  const [imageUrl, setImageUrl] = useState('');
  const [extraImagesUrls, setExtraImagesUrls] = useState<string[]>([]);
  const [variants, setVariants] = useState<{name: string, stock: string, priceDiff: string}[]>([]);
  
  // لحالة مولد الخيارات
  const [sizes, setSizes] = useState('');
  const [colors, setColors] = useState('');

  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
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

  // دالة ضغط ورفع الصورة
  const handleUpload = async (file: File, isMain: boolean) => {
    setUploading(true);
    try {
      // 1. ضغط الصورة
      const base64 = await new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const img = new Image();
          img.onload = () => {
            const canvas = document.createElement('canvas');
            const MAX_WIDTH = 600;
            const scaleSize = MAX_WIDTH / img.width;
            canvas.width = MAX_WIDTH;
            canvas.height = img.height * scaleSize;
            const ctx = canvas.getContext('2d');
            ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/webp', 0.7));
          };
          img.src = e.target?.result as string;
        };
        reader.readAsDataURL(file);
      });

      // 2. رفعها للـ API
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64 })
      });
      const data = await res.json();

      if (data.url) {
        if (isMain) setImageUrl(data.url);
        else setExtraImagesUrls(prev => [...prev, data.url]);
        toast.success('تم رفع الصورة بنجاح!');
      } else {
        toast.error('فشل الرفع، تأكد من API Key');
      }
    } catch (e) {
      toast.error('حدث خطأ أثناء الرفع');
    } finally {
      setUploading(false);
    }
  };

  // دالة توليد الخيارات
  const generateVariants = () => {
    const sizeList = sizes.split(',').map(s => s.trim()).filter(Boolean);
    const colorList = colors.split(',').map(c => c.trim()).filter(Boolean);
    
    let newVariants: {name: string, stock: string, priceDiff: string}[] = [];
    
    if (sizeList.length > 0 && colorList.length > 0) {
      colorList.forEach(color => {
        sizeList.forEach(size => {
          newVariants.push({ name: `${color} - ${size}`, stock: '0', priceDiff: '0' });
        });
      });
    } else if (sizeList.length > 0) {
      newVariants = sizeList.map(size => ({ name: size, stock: '0', priceDiff: '0' }));
    } else if (colorList.length > 0) {
      newVariants = colorList.map(color => ({ name: color, stock: '0', priceDiff: '0' }));
    }

    if (newVariants.length > 0) {
      setVariants(newVariants);
      toast.success(`تم توليد ${newVariants.length} خيار!`);
    } else {
      toast.error('اكتب مقاس أو لون أولاً');
    }
  };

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
    
    if(!imageUrl) {
      setError('الرجاء رفع الصورة الرئيسية أولاً');
      setLoading(false);
      return;
    }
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
          image: imageUrl, 
          images: extraImagesUrls,
          variants 
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'حدث خطأ');
      
      toast.success('تمت إضافة المنتج بنجاح!');
      setIsOpen(false);
      setFormData({ name: '', price: '', description: '', category: '', stock: '10' });
      setImageUrl('');
      setExtraImagesUrls([]);
      setVariants([]);
      setSizes('');
      setColors('');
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

          {/* رفع الصورة الرئيسية */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><ImageIcon size={16}/> الصورة الرئيسية *</label>
            <input type="file" accept="image/*" onChange={(e) => { if (e.target.files?.[0]) handleUpload(e.target.files[0], true); }} className="w-full text-sm mb-2" />
            
            {uploading && <div className="text-blue-600 text-xs font-bold flex items-center gap-1"><Loader2 size={14} className="animate-spin"/> جاري الرفع...</div>}
            
            {imageUrl && (
              <div className="mt-2 flex items-center gap-3 bg-white p-2 rounded-lg border border-gray-100">
                <img src={imageUrl} className="h-12 w-12 object-cover rounded-md" alt="Preview" />
                <input type="text" value={imageUrl} readOnly className="text-xs text-gray-500 bg-transparent outline-none w-full text-left" dir="ltr" />
              </div>
            )}
          </div>

          {/* رفع صور إضافية */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2"><ImageIcon size={16}/> صور إضافية (حتى 4 صور)</label>
            <input type="file" accept="image/*" multiple onChange={(e) => {
               if (e.target.files) {
                 Array.from(e.target.files).slice(0, 4).forEach(file => handleUpload(file, false));
               }
            }} className="w-full text-sm mb-2" />
            
            <div className="flex gap-2 mt-2 flex-wrap">
              {extraImagesUrls.map((url, i) => (
                <div key={i} className="relative group">
                  <img src={url} className="h-16 w-16 object-cover rounded-lg border shadow-sm" alt={`Extra ${i}`} />
                  <button type="button" onClick={() => setExtraImagesUrls(prev => prev.filter((_, index) => index !== i))} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition"><X size={12}/></button>
                </div>
              ))}
            </div>
          </div>

          {/* مولد الخيارات */}
          <div className="border-t border-gray-200 pt-4 mt-4">
            <label className="block text-sm font-bold text-gray-700 mb-2">مولد الخيارات (مقاسات / ألوان)</label>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <input type="text" placeholder="المقاسات (S, M, L)" value={sizes} onChange={e => setSizes(e.target.value)} className="p-2 border border-gray-200 rounded-lg text-sm" />
              <input type="text" placeholder="الألوان (أحمر, أزرق)" value={colors} onChange={e => setColors(e.target.value)} className="p-2 border border-gray-200 rounded-lg text-sm" />
            </div>
            <button type="button" onClick={generateVariants} className="w-full bg-purple-100 text-purple-700 py-2 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-purple-200 transition mb-4">
              <Wand2 size={16} /> توليد الخيارات أوتوماتيك
            </button>
            
            {variants.map((v, i) => (
              <div key={i} className="flex gap-2 mb-2 items-center bg-gray-50 p-2 rounded-lg border border-gray-100">
                <span className="flex-1 text-sm font-bold text-gray-800">{v.name}</span>
                <input type="number" placeholder="الكمية" value={v.stock} onChange={e => updateVariant(i, 'stock', e.target.value)} className="w-20 p-1.5 border border-gray-200 rounded-md text-sm text-center" required />
                <button type="button" onClick={() => removeVariant(i)} className="text-red-500 p-1 hover:bg-red-100 rounded-md"><X size={16}/></button>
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
          <button type="submit" disabled={loading || uploading} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold disabled:opacity-50">{loading ? 'جاري الحفظ...' : 'حفظ المنتج'}</button>
        </div>
      </form>
    </div>
  );
}
