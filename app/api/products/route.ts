import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    const { name, price, image, description } = await req.json();

    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const product = await db.product.create({
      data: { 
        name, 
        price: parseFloat(price), 
        image: image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', 
        description, 
        storeId: store.id 
      }
    });
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: 'Error creating product' }, { status: 500 });
  }
}
