import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: Request, { params }: { params: Promise<{ storeSlug: string }> }) {
  try {
    const { storeSlug } = await params;
    const { searchParams } = new URL(req.url);
    const skip = parseInt(searchParams.get('skip') || '0');
    const take = parseInt(searchParams.get('take') || '12');
    const category = searchParams.get('category');
    const q = searchParams.get('q');

    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const whereClause: any = { storeId: store.id };
    if (category) whereClause.category = category;
    if (q) whereClause.name = { contains: q, mode: 'insensitive' };

    const products = await db.product.findMany({
      where: whereClause,
      skip,
      take,
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
