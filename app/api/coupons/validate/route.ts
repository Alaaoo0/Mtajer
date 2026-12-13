import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { code, storeSlug } = await req.json();
    
    if (!code) return NextResponse.json({ error: 'الرجاء إدخال كود الخصم' }, { status: 400 });

    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const coupon = await db.coupon.findFirst({
      where: { 
        code: code.toUpperCase(), 
        storeId: store.id, 
        isActive: true 
      }
    });

    if (!coupon) {
      return NextResponse.json({ error: 'كود الخصم غير صحيح أو منتهي الصلاحية' }, { status: 404 });
    }

    return NextResponse.json({ success: true, discount: coupon.discount });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
