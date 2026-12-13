'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, Trash2, FileText, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';

export default function BlogManager({ initialPosts }: { initialPosts: any[] }) {
  const [posts, setPosts] = useState(initialPosts);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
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
    const res = await fetch('/api/admin/blog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content, image: imageBase64, published: true })
    });
    if (res.ok) {
      toast.success('تم نشر المقال بنجاح!');
      setTitle(''); setContent(''); setImageBase64('');
      router.refresh();
    } else {
      toast.error('حدث خطأ');
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا المقال؟')) return;
    await fetch('/api/admin/blog', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ postId: id })
    });
    setPosts(posts.filter(p => p.id !== id));
    toast.success('تم الحذف');
    router.refresh();
  };

  return (
    <div className="p-6 md:p-10 font-sans" dir="rtl">
      <h1 className="text-3xl font-black text-gray-900 mb-8">إدارة المدونة (SEO)</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* نموذج كتابة مقال */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><FileText /> مقال جديد</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="عنوان المقال" required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border rounded-xl outline-none focus:border-blue-500" />
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">صورة الغلاف</label>
              <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full p-2 border rounded-xl text-sm bg-gray-50" />
              {imageBase64 && <img src={imageBase64} className="mt-2 h-20 w-full object-cover rounded-lg" alt="Preview" />}
            </div>
            <textarea placeholder="محتوى المقال (يدعم HTML)..." required value={content} onChange={e => setContent(e.target.value)} rows={8} className="w-full p-3 border rounded-xl outline-none focus:border-blue-500 resize-none"></textarea>
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition flex justify-center items-center gap-2">
              <Plus size={20} /> {loading ? 'جاري النشر...' : 'نشر المقال'}
            </button>
          </form>
        </div>

        {/* قائمة المقالات */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold mb-4">المقالات المنشورة</h2>
          <div className="space-y-4">
            {posts.length === 0 ? <p className="text-gray-500">لا توجد مقالات بعد.</p> : posts.map(post => (
              <div key={post.id} className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl bg-gray-50">
                {post.image ? <img src={post.image} className="w-16 h-16 object-cover rounded-lg" alt="" /> : <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400"><ImageIcon /></div>}
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">{post.title}</h3>
                  <p className="text-xs text-gray-500">{new Date(post.createdAt).toLocaleDateString('ar-EG')}</p>
                </div>
                <button onClick={() => handleDelete(post.id)} className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
