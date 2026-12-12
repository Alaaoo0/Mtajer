'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function SectionManager({ sections }: { sections: any[] }) {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageBase64, setImageBase64] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.size < 2 * 1024 * 1024) {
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
      body: JSON.stringify({ title, subtitle, image: imageBase64 })
    });
    setTitle(''); setSubtitle(''); setImageBase64(''); router.refresh(); setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من الحذف؟')) return;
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
        <h2 className="text-3xl font-bold text-gray-800">أقسام الصفحة الرئيسية</h2>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold mb-4">إضافة قسم جديد (بانر)</h3>
          <form onSubmit={handleAdd} className="space-y-4">
            <input type="text" placeholder="العنوان" required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border rounded-lg" />
            <input type="text" placeholder="الوصف" value={subtitle} onChange={e => setSubtitle(e.target.value)} className="w-full p-3 border rounded-lg" />
            <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full p-2 border rounded-lg text-sm bg-gray-50" />
            {imageBase64 && <img src={imageBase64} className="h-20 w-full object-cover rounded-lg" alt="Preview" />}
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold flex justify-center gap-2"><Plus size={20}/> إضافة</button>
          </form>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-xl font-bold mb-4">الأقسام الحالية</h3>
          {sections.length === 0 ? <p className="text-gray-500">لا يوجد أقسام.</p> : sections.map(s => (
            <div key={s.id} className="flex items-center gap-4 p-3 border-b last:border-0">
              {s.image && <img src={s.image} className="w-16 h-12 object-cover rounded" alt="" />}
              <div className="flex-1"><h4 className="font-bold">{s.title}</h4><p className="text-sm text-gray-500">{s.subtitle}</p></div>
              <button onClick={() => handleDelete(s.id)} className="text-red-500 hover:bg-red-50 p-2 rounded"><Trash2 size={18}/></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
