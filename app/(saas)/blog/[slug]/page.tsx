import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({ where: { slug } });
  
  if (!post) return { title: 'المقال غير موجود' };
  
  return {
    title: `${post.title} | مدونة متاجر`,
    description: post.content.substring(0, 160).replace(/<[^>]*>?/gm, ''),
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await db.blogPost.findUnique({ where: { slug } });

  if (!post || !post.published) notFound();

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      
      {/* شريط علوي فيه زر الرجوع */}
      <div className="w-full max-w-4xl mx-auto px-4 pt-6 pb-2">
        <Link href="/blog" className="inline-flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl font-bold hover:bg-gray-50 transition shadow-sm">
          <ArrowRight size={18} /> العودة للمدونة
        </Link>
      </div>

      {/* غلاف المقال */}
      {post.image ? (
        <div className="w-full h-[40vh] md:h-[50vh] relative mt-2">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <h1 className="text-3xl md:text-5xl font-black text-white text-center max-w-4xl leading-tight">{post.title}</h1>
          </div>
        </div>
      ) : (
        <div className="w-full h-[30vh] bg-blue-900 flex items-center justify-center p-4 mt-2">
          <h1 className="text-3xl md:text-5xl font-black text-white text-center max-w-4xl leading-tight">{post.title}</h1>
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 -mt-10 relative z-10">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-8 border-b pb-6">
            <div className="flex items-center gap-2"><Calendar size={16}/> {new Date(post.createdAt).toLocaleDateString('ar-EG')}</div>
            <div className="flex items-center gap-2"><User size={16}/> فريق متاجر</div>
          </div>
          
          <div className="prose prose-lg prose-blue max-w-none text-gray-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="mt-12 pt-6 border-t border-gray-100">
            <Link href="/blog" className="text-blue-600 font-bold flex items-center gap-2 hover:underline w-fit">
              <ArrowRight size={18} /> العودة لجميع المقالات
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
