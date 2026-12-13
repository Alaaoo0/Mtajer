import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ProfileForm from './ProfileForm';

export default async function ProfilePage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const user = await db.user.findUnique({ where: { id: payload.id } });
  if (!user) redirect('/login');

  return <ProfileForm user={user} />;
}
