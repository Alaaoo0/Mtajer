import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    // التأكد إن اللي عم يعدل هو أدمن
    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'أنت مو أدمن يا boss man!' }, { status: 403 });
    }

    const { storeId, plan, isActive } = await req.json();

    const updatedStore = await db.store.update({
      where: { id: storeId },
      data: { plan, isActive }
    });

    return NextResponse.json(updatedStore);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
