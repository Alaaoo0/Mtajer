import { db } from '@/lib/db';
import Link from 'next/link';
import { ArrowRight, Calendar, FileText, Home } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'المدونة | متاجر',
  description: 'نصائح، أدوات، ومقالات لمساعدتك في بناء متجرك الإلكتروني وإدارته باحترافية.',
};

export default async function BlogPage() {
  const posts = await db.blogPost.findMany({ 
    where: { published: true },
    orderBy: { createdAt: 'desc' } 
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20" dir="rtl">
      
      {/* الشريط العلوي (Header) مع زر الرجوع */}
      <div className="bg-white border-b border-gray-200 mb-12 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/" className="text-2xl font-black text-blue-600">متاجر | Mtajer</Link>
          <Link href="/" className="flex items-center gap-2 bg-gray-100 text-gray-800 px-5 py-2.5 rounded-xl font-bold hover:bg-gray-200 transition text-sm">
            <Home size={18} /> العودة للمنصة
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4">مدونة متاجر</h1>
          <p className="text-xl text-gray-500">كل ما تحتاجه لبناء وتنمية متجرك الإلكتروني.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(post => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col group">
              {post.image ? (
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
              ) : (
                <div className="w-full h-48 bg-blue-100 flex items-center justify-center text-blue-300"><FileText size={48}/></div>
              )}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Calendar size={14}/> {new Date(post.createdAt).toLocaleDateString('ar-EG')}
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{post.title}</h2>
                </div>
                <div className="text-blue-600 font-bold flex items-center gap-1 mt-4 group-hover:underline">اقرأ المزيد <ArrowRight size={16}/></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
