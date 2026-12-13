import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { 
      name, description, templateId, logo, primaryColor, 
      paymentDetails, shippingRates, openingHours, deliveryInfo,
      whatsappNumber, whishNumber 
    } = await req.json();

    const updatedStore = await db.store.update({
      where: { ownerId: payload.id },
      data: { 
        name, description, templateId, logo, primaryColor, 
        paymentDetails, shippingRates, openingHours, deliveryInfo,
        whatsappNumber, whishNumber 
      }
    });

    return NextResponse.json(updatedStore);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
