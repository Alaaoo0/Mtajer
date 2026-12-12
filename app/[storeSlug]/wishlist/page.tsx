import WishlistClient from './WishlistClient';
import { db } from '@/lib/db';

export default async function WishlistPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ where: { slug: storeSlug } });
  
  return <WishlistClient storeSlug={storeSlug} primaryColor={store?.primaryColor || '#2563eb'} />;
}
