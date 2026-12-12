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

    const store = await db.store.findUnique({ where: { ownerId: userId } });
    
    if (store) {
      // 1. حذف عناصر الطلبات (OrderItems) أولاً
      await db.orderItem.deleteMany({
        where: { order: { storeId: store.id } }
      });
      
      // 2. حذف الطلبات (Orders)
      await db.order.deleteMany({ where: { storeId: store.id } });
      
      // 3. حذف التقييمات (Reviews)
      await db.review.deleteMany({ where: { product: { storeId: store.id } } });
      
      // 4. حذف المنتجات (Products)
      await db.product.deleteMany({ where: { storeId: store.id } });
      
      // 5. حذف الأقسام، الكوبونات، وطلبات الدفع
      await db.section.deleteMany({ where: { storeId: store.id } });
      await db.coupon.deleteMany({ where: { storeId: store.id } });
      await db.paymentRequest.deleteMany({ where: { storeId: store.id } });
      
      // 6. حذف المتجر نفسه
      await db.store.delete({ where: { id: store.id } });
    }

    // 7. حذف المستخدم
    await db.user.delete({ where: { id: userId } });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Delete Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
