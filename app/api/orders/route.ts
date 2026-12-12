import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request) {
  try {
    const { storeSlug, items, total, customer, paymentMethod, shippingCost } = await req.json();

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
        city: customer.city,
        shippingCost: parseFloat(shippingCost) || 0,
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          }))
        }
      }
    });

    revalidatePath(`/${storeSlug}`);
    return NextResponse.json({ message: 'Order created', order });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
