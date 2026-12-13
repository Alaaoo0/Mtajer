import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { name, email, password, phone, storeSlug } = await req.json();
    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const existing = await db.customer.findFirst({ where: { email, storeId: store.id } });
    if (existing) return NextResponse.json({ error: 'البريد مستخدم بالفعل في هذا المتجر' }, { status: 400 });

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.customer.create({
      data: { name, email, phone, password: hashedPassword, storeId: store.id }
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
