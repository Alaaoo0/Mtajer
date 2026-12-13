import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import CustomerProfileForm from './CustomerProfileForm';

export default async function CustomerProfilePage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const session = (await cookies()).get('customer_session')?.value;
  
  if (!session) redirect(`/${storeSlug}/login`);
  
  const payload = await decrypt(session);
  if (payload.role !== 'CUSTOMER') redirect(`/${storeSlug}/login`);

  const customer = await db.customer.findUnique({ where: { id: payload.id } });
  if (!customer) redirect(`/${storeSlug}/login`);

  return <CustomerProfileForm customer={customer} storeSlug={storeSlug} />;
}
