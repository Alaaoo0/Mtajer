import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'أنت مو أدمن!' }, { status: 403 });
    }

    const { 
      storeId, 
      plan, 
      isActive, 
      planExpiresAt,
      storeName,
      ownerName,
      ownerPhone,
      paymentDetails,
      shippingRates
    } = await req.json();

    // جلب المتجر عشان نعرف مين صاحبه
    const store = await db.store.findUnique({ where: { id: storeId } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    // 1. تحديث بيانات التاجر (الاسم والهاتف)
    if (ownerName || ownerPhone) {
      await db.user.update({
        where: { id: store.ownerId },
        data: { 
          name: ownerName || undefined, 
          phone: ownerPhone || undefined 
        }
      });
    }

    // 2. تحديث بيانات المتجر
    const updatedStore = await db.store.update({
      where: { id: storeId },
      data: { 
        plan: plan || undefined, 
        isActive: isActive !== undefined ? isActive : undefined, 
        planExpiresAt: planExpiresAt !== undefined ? (planExpiresAt ? new Date(planExpiresAt) : null) : undefined,
        name: storeName || undefined,
        paymentDetails: paymentDetails !== undefined ? paymentDetails : undefined,
        shippingRates: shippingRates !== undefined ? shippingRates : undefined
      }
    });

    return NextResponse.json(updatedStore);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
