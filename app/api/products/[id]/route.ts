import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { revalidatePath } from 'next/cache';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    await db.product.delete({ where: { id, storeId: store.id } });
    revalidatePath(`/${store.slug}`);
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { name, price, description, category, image } = await req.json();
    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    // جلب سعر الصرف
    const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
    const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

    const priceInLBP = parseFloat(price) * usdRate;

    const updatedProduct = await db.product.update({
      where: { id, storeId: store.id },
      data: { name, price: priceInLBP, description, category, image }
    });

    revalidatePath(`/${store.slug}`);
    return NextResponse.json(updatedProduct);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
