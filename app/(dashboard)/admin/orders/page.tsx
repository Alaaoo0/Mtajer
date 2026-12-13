import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminOrdersClient from './AdminOrdersClient';

export default async function AdminOrdersPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  if (payload.role !== 'ADMIN') redirect('/dashboard');

  // جلب كل الطلبات من كل المتاجر
  const orders = await db.order.findMany({
    include: { 
      store: true,
      items: { include: { product: true } } 
    },
    orderBy: { createdAt: 'desc' }
  });

  return <AdminOrdersClient orders={orders} />;
}
