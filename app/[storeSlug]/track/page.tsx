import TrackClient from './TrackClient';
import { db } from '@/lib/db';

export default async function TrackPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ where: { slug: storeSlug } });
  return <TrackClient storeSlug={storeSlug} primaryColor={store?.primaryColor || '#16a34a'} />;
}
