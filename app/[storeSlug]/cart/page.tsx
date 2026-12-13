import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import CartPageClient from './CartPageClient';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export default async function CartPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ 
    where: { slug: storeSlug },
    include: { owner: true }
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

  const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
  const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

  return <CartPageClient 
    storeSlug={storeSlug} 
    primaryColor={store.primaryColor || '#2563eb'} 
    paymentDetails={store.paymentDetails || ''}
    whishNumber={store.whishNumber || ''}
    shippingRates={store.shippingRates || ''}
    storePhone={store.whatsappNumber || store.owner.phone || ''}
    initialCustomer={customerData}
    usdRate={usdRate}
  />;
}
