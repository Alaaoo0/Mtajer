import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { name, email, password, storeName } = await req.json();

    if (!name || !email || !password || !storeName) {
      return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
    }

    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'البريد الإلكتروني مستخدم بالفعل' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const slug = storeName.toLowerCase().replace(/\s+/g, '-') + '-' + Math.floor(Math.random() * 1000);

    await db.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        store: {
          create: {
            name: storeName,
            slug: slug,
            isActive: false, // المتجر مقفل لحد ما يدفع
            plan: 'FREE'
          }
        }
      }
    });

    return NextResponse.json({ message: 'تم إنشاء الحساب بنجاح' }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
