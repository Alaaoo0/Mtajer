import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminProfileForm from './AdminProfileForm';

export default async function AdminProfilePage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  if (payload.role !== 'ADMIN') redirect('/dashboard');

  const user = await db.user.findUnique({ where: { id: payload.id } });
  if (!user) redirect('/login');

  return <AdminProfileForm user={user} />;
}
