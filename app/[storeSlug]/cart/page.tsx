import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import CartPageClient from './CartPageClient';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export default async function CartPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ 
    where: { slug: storeSlug },
    include: { owner: true } // <--- هون السر، جبنا بيانات صاحب المتجر
  });
  
  if (!store) notFound();

  const session = (await cookies()).get('customer_session')?.value;
  let customerData = null;
  
  if (session) {
    try {
      const payload = await decrypt(session);
      const customer = await db.customer.findUnique({ where: { id: payload.id } });
      if (customer) {
        customerData = { name: customer.name, phone: customer.phone };
      }
    } catch (e) {}
  }

  return <CartPageClient 
    storeSlug={storeSlug} 
    primaryColor={store.primaryColor || '#2563eb'} 
    paymentDetails={store.paymentDetails || ''}
    shippingRates={store.shippingRates || ''}
    storePhone={store.owner.phone || ''} // <--- هون بنبعت رقم صاحب المتجر
    initialCustomer={customerData}
  />;
}
