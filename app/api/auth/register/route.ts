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
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

    await db.user.create({
      data: {
        name, email, phone, password: hashedPassword, isVerified: false, otpCode: otpCode,
        store: { create: { name: storeName, slug: slug, isActive: false, plan: 'FREE' } }
      }
    });

    // 🟢 هنا كود إرسال الواتساب الحقيقي (بس بدك تحط الـ Token تبعك)
    /*
    const instanceId = process.env.ULTRAMSG_INSTANCE_ID;
    const token = process.env.ULTRAMSG_TOKEN;
    
    if (instanceId && token) {
      await fetch(`https://api.ultramsg.com/${instanceId}/messages/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: token,
          to: phone,
          body: `مرحباً ${name}، كود تفعيل حسابك في Mtajer هو: ${otpCode}`
        })
      });
    }
    */

    return NextResponse.json({ 
      message: 'تم إنشاء الحساب', 
      email, 
      debugOtp: otpCode // بنرجعه عشان نعرضه بالصندوق الأصفر (لحد ما نربط الواتساب)
    }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
