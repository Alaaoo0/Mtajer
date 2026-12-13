import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function GET() {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const orders = await db.order.findMany({
      where: { storeId: store.id },
      include: { items: { include: { product: true } } },
      orderBy: { createdAt: 'desc' }
    });

    const headers = ['رقم الطلب', 'التاريخ', 'الزبون', 'الهاتف', 'المدينة', 'العنوان', 'المنتجات', 'الإجمالي', 'الحالة', 'طريقة الدفع'];
    const rows = orders.map(order => [
      `#${order.id.slice(-6).toUpperCase()}`,
      new Date(order.createdAt).toLocaleDateString('ar-EG'),
      order.customerName,
      order.customerPhone,
      order.city || '',
      order.customerAddress,
      order.items.map(i => `${i.product.name} x${i.quantity}`).join(' | '),
      order.total.toString(),
      order.status === 'PENDING' ? 'قيد المراجعة' : order.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل',
      order.paymentMethod === 'COD' ? 'عند الاستلام' : 'حوالة'
    ]);

    const csvContent = [headers, ...rows].map(row => row.map(cell => `"${cell}"`).join(',')).join('\n');
    const bom = '\uFEFF';

    return new NextResponse(bom + csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="orders-${store.slug}.csv"`
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
