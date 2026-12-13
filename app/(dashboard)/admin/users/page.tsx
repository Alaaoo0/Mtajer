import { db } from '@/lib/db';
import AdminUsersClient from './AdminUsersClient';

export default async function AdminUsersPage() {
  const users = await db.user.findMany({
    include: { store: true },
    orderBy: { createdAt: 'desc' }
  });

  return <AdminUsersClient users={users} />;
}
