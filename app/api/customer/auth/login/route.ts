import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { email, password, storeSlug } = await req.json();
    const store = await db.store.findUnique({ where: { slug: storeSlug } });
    if (!store) return NextResponse.json({ error: 'Store not found' }, { status: 404 });

    const customer = await db.customer.findFirst({ where: { email, storeId: store.id } });
    if (!customer) return NextResponse.json({ error: 'بيانات الدخول غير صحيحة' }, { status: 401 });

    const valid = await bcrypt.compare(password, customer.password);
    if (!valid) return NextResponse.json({ error: 'بيانات الدخول غير صحيحة' }, { status: 401 });

    const token = await encrypt({ id: customer.id, name: customer.name, role: 'CUSTOMER' });

    (await cookies()).set('customer_session', token, {
      httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
