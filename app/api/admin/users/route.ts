import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function DELETE(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'أنت مو أدمن!' }, { status: 403 });
    }

    const { userId } = await req.json();

    // منع الأدمن من حذف نفسه
    if (userId === payload.id) {
      return NextResponse.json({ error: 'ما بتقدر تحذف حسابك يا زعيم!' }, { status: 400 });
    }

    // لازم نحذف المتجر أولاً (بسبب الـ Foreign Key)
    const store = await db.store.findUnique({ where: { ownerId: userId } });
    if (store) {
      // حذف منتجات المتجر
      await db.product.deleteMany({ where: { storeId: store.id } });
      // حذف كوبونات المتجر
      await db.coupon.deleteMany({ where: { storeId: store.id } });
      // حذف المتجر نفسه (الطلبات بتنحذف معها بسبب Cascade)
      await db.store.delete({ where: { id: store.id } });
    }

    // حذف المستخدم
    await db.user.delete({ where: { id: userId } });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
