import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import CartPageClient from './CartPageClient';

export default async function CartPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ where: { slug: storeSlug } });
  
  if (!store) notFound();

  return (
    <CartPageClient 
      storeSlug={storeSlug} 
      primaryColor={store.primaryColor || '#2563eb'} 
      paymentDetails={store.paymentDetails || ''}
      shippingRates={store.shippingRates || ''}
      storePhone="96176123456" // تقدر تغيرها لرقم التاجر لاحقاً
    />
  );
}
