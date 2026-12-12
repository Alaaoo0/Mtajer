import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { revalidatePath } from 'next/cache'; // استيراد أداة تحديث الكاش

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { name, price, image, description, category } = await req.json();

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const product = await db.product.create({
      data: { name, price: parseFloat(price), image, description, category, storeId: store.id }
    });

    // تحديث الكاش فوراً للمتجر عشان المنتج والقسم يبينوا من أول ضربة
    revalidatePath(`/${store.slug}`);
    
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: 'Error creating product' }, { status: 500 });
  }
}
