import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { storeSlug, items, total, customer, paymentMethod, shippingCost } = await req.json();

    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    // فحص إذا الزبون مسجل دخول
    const session = (await cookies()).get('customer_session')?.value;
    let customerId = null;
    
    if (session) {
      try {
        const payload = await decrypt(session);
        if (payload.role === 'CUSTOMER') {
          customerId = payload.id;
        }
      } catch (e) {
        // تجاهل الإيرور إذا الكوكي تالف
      }
    }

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
        customerId: customerId, // ربط الطلب بالزبون
        items: {
          create: items.map((item: any) => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price,
            variantId: item.variantId || null,
            variantName: item.variantName || null
          }))
        }
      }
    });

    revalidatePath(`/${storeSlug}`);
    return NextResponse.json({ message: 'Order created', order });
  } catch (error: any) {
    console.error("Order Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
