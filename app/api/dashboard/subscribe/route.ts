import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { plan, receipt } = await req.json();
    const amounts: any = { PRO: 29, BUSINESS: 99 };
    const amount = amounts[plan] || 0;

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    await db.paymentRequest.create({
      data: {
        storeId: store.id,
        plan,
        amount,
        receipt,
        status: 'PENDING'
      }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
