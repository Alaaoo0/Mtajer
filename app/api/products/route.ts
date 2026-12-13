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

    const { name, price, salePrice, image, images, description, category, stock, variants } = await req.json();
    const store = await db.store.findUnique({ where: { ownerId: payload.id } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    // جلب سعر الصرف
    const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
    const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

    const limits = { FREE: 10, PRO: 100, BUSINESS: 999999 };
    const currentLimit = limits[store.plan as keyof typeof limits] || 10;

    if (store.totalProductsCreated >= currentLimit) {
      return NextResponse.json({ error: `وصلت للحد الأقصى (${currentLimit} منتج). يرجى ترقية الباقة!` }, { status: 403 });
    }

    // تحويل السعر من دولار ليرة
    const priceInLBP = parseFloat(price) * usdRate;
    const salePriceInLBP = salePrice ? parseFloat(salePrice) * usdRate : null;

    const product = await db.product.create({
      data: { 
        name, 
        price: priceInLBP, 
        salePrice: salePriceInLBP,
        image, 
        images: images ? JSON.stringify(images) : null,
        description, 
        category, 
        stock: parseInt(stock) || 0, 
        storeId: store.id,
        variants: variants && variants.length > 0 ? {
          create: variants.map((v: any) => ({
            name: v.name,
            stock: parseInt(v.stock) || 0,
            priceDiff: parseFloat(v.priceDiff) || 0
          }))
        } : undefined
      }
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
