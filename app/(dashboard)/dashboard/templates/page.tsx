import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import TemplateGallery from './TemplateGallery';

export default async function TemplatesPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({ where: { ownerId: payload.id } });
  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  return <TemplateGallery currentTemplateId={store.templateId} plan={store.plan} />;
}
