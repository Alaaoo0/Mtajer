import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);
    const { code, discount } = await req.json();

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    // فحص حدود الباقة للكوبونات
    const limits = { FREE: 1, PRO: 10, BUSINESS: 999999 };
    const currentLimit = limits[store.plan as keyof typeof limits] || 1;
    const couponCount = await db.coupon.count({ where: { storeId: store.id } });

    if (couponCount >= currentLimit) {
      return NextResponse.json({ 
        error: `وصلت للحد الأقصى (${currentLimit} كوبون) في باقة ${store.plan}. يرجى الترقية!` 
      }, { status: 403 });
    }

    const coupon = await db.coupon.create({
      data: { code: code.toUpperCase(), discount: parseInt(discount), storeId: store.id }
    });
    return NextResponse.json(coupon);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
