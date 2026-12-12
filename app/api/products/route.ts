import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { name, price, image, description, category } = await req.json();
    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const limits = { FREE: 10, PRO: 100, BUSINESS: 999999 };
    const currentLimit = limits[store.plan as keyof typeof limits] || 10;

    if (store.totalProductsCreated >= currentLimit) {
      return NextResponse.json({ 
        error: `لقد وصلت للحد الأقصى (${currentLimit} منتج) في باقة ${store.plan}. يرجى ترقية الباقة!` 
      }, { status: 403 });
    }

    const product = await db.product.create({
      data: { name, price: parseFloat(price), image, description, category, storeId: store.id }
    });

    await db.store.update({
      where: { id: store.id },
      data: { totalProductsCreated: { increment: 1 } }
    });

    revalidatePath(`/${store.slug}`);
    return NextResponse.json(product);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
