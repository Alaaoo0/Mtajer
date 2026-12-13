import { db } from '@/lib/db';
import AdminStoresClient from './AdminStoresClient';

export default async function AdminStoresPage() {
  const allStores = await db.store.findMany({
    include: { owner: true, orders: true },
    orderBy: { createdAt: 'desc' }
  });

  return <AdminStoresClient allStores={allStores} />;
}
