import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
  try {
    const { name, email, password, storeName, phone } = await req.json();

    if (!name || !email || !password || !storeName || !phone) {
      return NextResponse.json({ error: 'جميع الحقول مطلوبة' }, { status: 400 });
    }

    const existingUser = await db.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'البريد الإلكتروني مستخدم بالفعل' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const slug = storeName.toLowerCase().replace(/\s+/g, '-') + '-' + Math.floor(Math.random() * 1000);
    
    // توليد كود تفعيل عشوائي (6 أرقام)
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    await db.user.create({
      data: {
        name,
        email,
        phone,
        password: hashedPassword,
        isVerified: false,
        otpCode: otpCode,
        store: {
          create: { name: storeName, slug: slug, isActive: false, plan: 'FREE' }
        }
      }
    });

    // ⚠️ هنا يتم إرسال الكود عبر الواتساب. حالياً بنطبعه بالطرفية للتجربة.
    console.log(`\n========================================`);
    console.log(`📱 كود التفعيل للتاجر ${name} (${phone}) هو: ${otpCode}`);
    console.log(`========================================\n`);

    return NextResponse.json({ message: 'تم إنشاء الحساب، يرجى تفعيل الكود من الواتساب', email }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
