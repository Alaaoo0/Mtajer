import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { storeSlug, items, total, customer, paymentMethod } = await req.json();

    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const order = await db.order.create({
      data: {
        storeId: store.id,
        total: parseFloat(total),
        paymentMethod: paymentMethod || 'COD',
        customerName: customer.name,
        customerPhone: customer.phone,
        customerAddress: customer.address,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });

    return NextResponse.json({ message: 'Order created', order });
  } catch (error: any) {
    console.error("Order Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
