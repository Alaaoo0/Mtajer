'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, ArrowRight, LayoutTemplate, Pencil, X } from 'lucide-react';
import Link from 'next/link';

export default function SectionManager({ sections }: { sections: any[] }) {
  const [type, setType] = useState('HERO');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [buttonText, setButtonText] = useState('');
  const [buttonLink, setButtonLink] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);
  
  // حالة التعديل
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const router = useRouter();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/dashboard/sections', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, title, subtitle, image: imageBase64, buttonText, buttonLink, order: sections.length })
    });
    resetForm();
    router.refresh(); setLoading(false);
  };

  const handleEditSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/dashboard/sections', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingId, title, subtitle, image: imageBase64, buttonText, buttonLink })
    });
    resetForm();
    router.refresh(); setLoading(false);
  };

  const startEdit = (section: any) => {
    setEditingId(section.id);
    setType(section.type);
    setTitle(section.title || '');
    setSubtitle(section.subtitle || '');
    setButtonText(section.buttonText || '');
    setButtonLink(section.buttonLink || '');
    setImageBase64(section.image || '');
  };

  const resetForm = () => {
    setEditingId(null);
    setTitle(''); setSubtitle(''); setImageBase64(''); setButtonText(''); setButtonLink('');
  };

  const handleDelete = async (id: string) => {
    if (!confirm('حذف هذا القسم؟')) return;
    await fetch('/api/dashboard/sections', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sectionId: id })
    });
    router.refresh();
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">محرر الصفحة الرئيسية</h2>
          <p className="text-gray-500 mt-1">صمم صفحتك الرئيسية بإضافة أقسام أو تعديل الأقسام الجاهزة.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* نموذج الإضافة أو التعديل */}
        <div className={`bg-white p-6 rounded-xl shadow-sm border h-fit transition-all ${editingId ? 'border-blue-400 shadow-blue-100' : 'border-gray-100'}`}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">{editingId ? 'تعديل القسم' : 'إضافة قسم جديد'}</h3>
            {editingId && (
              <button onClick={resetForm} className="text-red-500 hover:bg-red-50 p-1 rounded"><X size={20}/></button>
            )}
          </div>
          
          <form onSubmit={editingId ? handleEditSubmit : handleAdd} className="space-y-4">
            {!editingId && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">نوع القسم</label>
                <select value={type} onChange={e => setType(e.target.value)} className="w-full p-3 border rounded-lg bg-gray-50 outline-none">
                  <option value="HERO">بانر رئيسي (Hero Banner)</option>
                  <option value="FEATURES">مميزات المتجر (Features)</option>
                </select>
              </div>
            )}
            
            {type === 'HERO' && (
              <>
                <input type="text" placeholder="العنوان الرئيسي" required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border rounded-lg outline-none focus:border-blue-500" />
                <input type="text" placeholder="الوصف" value={subtitle} onChange={e => setSubtitle(e.target.value)} className="w-full p-3 border rounded-lg outline-none focus:border-blue-500" />
                <input type="text" placeholder="نص الزر (مثلاً: تسوق الآن)" value={buttonText} onChange={e => setButtonText(e.target.value)} className="w-full p-3 border rounded-lg outline-none focus:border-blue-500" />
                <input type="text" placeholder="رابط الزر (مثلاً: #products)" value={buttonLink} onChange={e => setButtonLink(e.target.value)} className="w-full p-3 border rounded-lg outline-none focus:border-blue-500" />
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">صورة الخلفية</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full p-2 border rounded-lg text-sm bg-gray-50" />
                  {imageBase64 && <img src={imageBase64} className="mt-2 h-20 w-full object-cover rounded-lg" alt="Preview" />}
                </div>
              </>
            )}

            {type === 'FEATURES' && (
               <p className="text-sm text-gray-500 bg-blue-50 p-3 rounded-lg">قسم المميزات بيظهر تلقائياً (توصيل سريع، جودة مضمونة، إلخ). ما بحاجة لبيانات إضافية.</p>
            )}

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold flex justify-center gap-2 hover:bg-blue-700 transition disabled:opacity-50">
              {editingId ? <Pencil size={20}/> : <Plus size={20}/>} 
              {loading ? 'جاري الحفظ...' : (editingId ? 'حفظ التعديلات' : 'إضافة القسم')}
            </button>
          </form>
        </div>
        
        {/* قائمة الأقسام */}
        <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><LayoutTemplate size={20}/> الأقسام المضافة</h3>
          {sections.length === 0 ? <p className="text-gray-500 text-center py-8">لا يوجد أقسام. أضف قسمك الأول!</p> : (
            <div className="space-y-4">
              {sections.map(s => (
                <div key={s.id} className={`flex items-center gap-4 p-4 border rounded-lg transition ${editingId === s.id ? 'bg-blue-50 border-blue-200' : 'border-gray-100 bg-gray-50'}`}>
                  <div className="flex-1">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${s.type === 'HERO' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                      {s.type === 'HERO' ? 'بانر رئيسي' : 'مميزات المتجر'}
                    </span>
                    <h4 className="font-bold text-gray-800 mt-1">{s.title || 'قسم المميزات'}</h4>
                    <p className="text-sm text-gray-500 line-clamp-1">{s.subtitle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(s)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition" title="تعديل">
                      <Pencil size={18} />
                    </button>
                    <button onClick={() => handleDelete(s.id)} className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition" title="حذف">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
