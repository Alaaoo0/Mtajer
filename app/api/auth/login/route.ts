import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    // فحص إذا كان الاتصال بقاعدة البيانات شغال
    await db.$connect();

    const user = await db.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: 'الإيميل غير مسجل، روح سجل حساب جديد' }, { status: 401 });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return NextResponse.json({ error: 'الباسورد غلط' }, { status: 401 });
    }

    const token = await encrypt({ id: user.id, role: user.role, name: user.name });

    (await cookies()).set('session', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24 
    });

    return NextResponse.json({ message: 'تم تسجيل الدخول', role: user.role });
  } catch (error: any) {
    console.error("🔥 Login Error:", error); // هاد اللي رح يطلع بالطرفية
    // هون رح نبعت الإيرور الحقيقي للمتصفح عشان نعرف شو القصة
    return NextResponse.json({ error: `خطأ في السيرفر: ${error.message || 'تأكد من الداتا بيز'}` }, { status: 500 });
  }
}
