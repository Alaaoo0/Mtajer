import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import SectionManager from './SectionManager';

export default async function SectionsPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);
  const store = await db.store.findUnique({ where: { ownerId: payload.id }, include: { sections: { orderBy: { order: 'asc' } } } });
  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;
  return <SectionManager sections={store.sections} />;
}
