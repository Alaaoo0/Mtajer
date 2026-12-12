import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    if (payload.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const { requestId, action } = await req.json();

    const request = await db.paymentRequest.findUnique({ where: { id: requestId } });
    if (!request) return NextResponse.json({ error: 'Request not found' }, { status: 404 });

    if (action === 'APPROVE') {
      // تفعيل المتجر وتاريخ انتهاء الاشتراك بعد شهر
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + 1);

      await db.store.update({
        where: { id: request.storeId },
        data: { plan: request.plan, isActive: true, planExpiresAt: expiryDate }
      });
    }

    await db.paymentRequest.update({
      where: { id: requestId },
      data: { status: action === 'APPROVE' ? 'APPROVED' : 'REJECTED' }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
