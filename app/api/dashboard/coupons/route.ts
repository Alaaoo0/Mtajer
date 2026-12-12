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

    const coupon = await db.coupon.create({
      data: { code: code.toUpperCase(), discount: parseInt(discount), storeId: store.id }
    });
    return NextResponse.json(coupon);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
