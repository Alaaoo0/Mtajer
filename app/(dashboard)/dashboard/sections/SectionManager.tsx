'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, ArrowRight, LayoutTemplate, Pencil, X, AlertTriangle, Type } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function SectionManager({ sections }: { sections: any[] }) {
  const [type, setType] = useState('HERO');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [buttonText, setButtonText] = useState('');
  const [buttonLink, setButtonLink] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [sectionToDelete, setSectionToDelete] = useState<string | null>(null);
  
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
      body: JSON.stringify({ type, title, subtitle, image: imageBase64, buttonText, buttonLink: buttonLink || '#products', order: sections.length })
    });
    toast.success('تمت إضافة القسم بنجاح');
    resetForm();
    router.refresh(); setLoading(false);
  };

  const handleEditSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/dashboard/sections', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: editingId, title, subtitle, image: imageBase64, buttonText, buttonLink: buttonLink || '#products' })
    });
    toast.success('تم حفظ التعديلات');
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

  const confirmDelete = (id: string) => {
    setSectionToDelete(id);
    setDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!sectionToDelete) return;
    setLoading(true);
    await fetch('/api/dashboard/sections', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sectionId: sectionToDelete })
    });
    toast.success('تم حذف القسم');
    setDeleteModalOpen(false);
    setSectionToDelete(null);
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="p-6 md:p-10 font-sans min-h-screen bg-[#f8fafc]" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">محرر الصفحة الرئيسية</h2>
          <p className="text-gray-500 mt-2">صمم صفحتك الرئيسية بإضافة أقسام أو تعديل الأقسام الجاهزة.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-blue-50 px-4 py-2 rounded-lg transition">
          <ArrowRight size={18} /> العودة للرئيسية
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* نموذج الإضافة أو التعديل */}
        <div className={`bg-white p-6 rounded-2xl shadow-sm border h-fit transition-all ${editingId ? 'border-blue-400 shadow-blue-100' : 'border-gray-200'}`}>
          <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
            <h3 className="text-xl font-bold text-gray-800">{editingId ? 'تعديل القسم' : 'إضافة قسم جديد'}</h3>
            {editingId && (
              <button onClick={resetForm} className="text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition"><X size={20}/></button>
            )}
          </div>
          
          <form onSubmit={editingId ? handleEditSubmit : handleAdd} className="space-y-5">
            {!editingId && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">نوع القسم</label>
                <select value={type} onChange={e => setType(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl bg-gray-50 outline-none focus:ring-2 focus:ring-blue-500 font-medium">
                  <option value="HERO">بانر رئيسي (Hero Banner)</option>
                  <option value="FEATURES">مميزات المتجر (Features)</option>
                </select>
              </div>
            )}
            
            {type === 'HERO' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">العنوان الرئيسي</label>
                  <input type="text" placeholder="مثال: أهلاً بك في متجرنا" required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">الوصف</label>
                  <input type="text" placeholder="وصف قصير للمتجر" value={subtitle} onChange={e => setSubtitle(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">نص الزر</label>
                    <input type="text" placeholder="تسوق الآن" value={buttonText} onChange={e => setButtonText(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">رابط الزر</label>
                    <input type="text" dir="ltr" placeholder="#products" value={buttonLink} onChange={e => setButtonLink(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-left" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">صورة الخلفية</label>
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full p-2 border border-gray-200 rounded-xl text-sm bg-gray-50" />
                  {imageBase64 && <img src={imageBase64} className="mt-3 h-24 w-full object-cover rounded-xl border" alt="Preview" />}
                </div>
              </>
            )}

            {type === 'FEATURES' && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">عنوان المميزات</label>
                  <input type="text" placeholder="مثال: لماذا تختارنا؟" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">وصف المميزات (اختياري)</label>
                  <input type="text" placeholder="مثال: نوفر لك أفضل الخدمات" value={subtitle} onChange={e => setSubtitle(e.target.value)} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                  <p className="text-sm text-blue-800 font-bold">المميزات الثابتة (توصيل سريع، جودة مضمونة، إلخ) بتظهر أوتوماتيك.</p>
                </div>
              </>
            )}

            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 hover:bg-blue-700 transition disabled:opacity-50 shadow-md">
              {editingId ? <Pencil size={20}/> : <Plus size={20}/>} 
              {loading ? 'جاري الحفظ...' : (editingId ? 'حفظ التعديلات' : 'إضافة القسم')}
            </button>
          </form>
        </div>
        
        {/* قائمة الأقسام */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100 flex items-center gap-2"><LayoutTemplate size={20}/> الأقسام المضافة</h3>
          {sections.length === 0 ? (
            <div className="text-center py-12 bg-gray-50 rounded-xl border border-dashed border-gray-200">
              <p className="text-gray-500">لا يوجد أقسام. أضف قسمك الأول!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sections.sort((a,b) => a.order - b.order).map(s => (
                <div key={s.id} className={`flex items-center gap-4 p-4 border rounded-xl transition ${editingId === s.id ? 'bg-blue-50 border-blue-200 shadow-sm' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'}`}>
                  <div className="flex-1">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-md ${s.type === 'HERO' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                      {s.type === 'HERO' ? 'بانر رئيسي' : 'مميزات المتجر'}
                    </span>
                    <h4 className="font-bold text-gray-800 mt-2 text-lg">{s.title || 'قسم المميزات'}</h4>
                    <p className="text-sm text-gray-500 line-clamp-1">{s.subtitle}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(s)} className="p-2.5 text-blue-600 bg-white border border-blue-100 hover:bg-blue-50 rounded-xl transition shadow-sm" title="تعديل">
                      <Pencil size={18} />
                    </button>
                    <button onClick={() => confirmDelete(s.id)} className="p-2.5 text-red-600 bg-white border border-red-100 hover:bg-red-50 rounded-xl transition shadow-sm" title="حذف">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* نافذة تأكيد الحذف */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setDeleteModalOpen(false)}></div>
          <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm p-8 text-center transform animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle size={40} />
            </div>
            <h3 className="text-2xl font-extrabold text-gray-900 mb-2">حذف القسم؟</h3>
            <p className="text-gray-500 mb-8 leading-relaxed">هل أنت متأكد من حذف هذا القسم؟ لا يمكن التراجع عن هذا الإجراء.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-bold hover:bg-gray-200 transition">إلغاء</button>
              <button onClick={handleDelete} disabled={loading} className="flex-1 bg-red-500 text-white py-3 rounded-xl font-bold hover:bg-red-600 transition shadow-lg shadow-red-200 disabled:opacity-50">
                {loading ? 'جاري الحذف...' : 'نعم، احذف'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
