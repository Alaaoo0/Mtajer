import { db } from '@/lib/db';
import BlogManager from './BlogManager';

export default async function AdminBlogPage() {
  const posts = await db.blogPost.findMany({ orderBy: { createdAt: 'desc' } });
  return <BlogManager initialPosts={posts} />;
}
