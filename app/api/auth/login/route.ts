import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { encrypt } from '@/lib/auth';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const user = await db.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: 'بيانات الدخول غير صحيحة' }, { status: 401 });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) return NextResponse.json({ error: 'بيانات الدخول غير صحيحة' }, { status: 401 });

    // 🛑 الحماية القصوى: منع الدخول إذا كان الحساب غير مفعل
    if (!user.isVerified) {
      return NextResponse.json({ error: 'حسابك غير مفعل! يرجى إدخال كود التفعيل الذي وصلك على الواتساب.' }, { status: 403 });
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
  } catch (error) {
    return NextResponse.json({ error: 'حدث خطأ في السيرفر' }, { status: 500 });
  }
}
