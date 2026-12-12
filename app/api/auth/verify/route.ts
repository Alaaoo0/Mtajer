import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { email, otpCode } = await req.json();

    const user = await db.user.findUnique({ where: { email } });
    if (!user) return NextResponse.json({ error: 'المستخدم غير موجود' }, { status: 404 });

    if (user.otpCode !== otpCode) {
      return NextResponse.json({ error: 'كود التفعيل غير صحيح' }, { status: 400 });
    }

    await db.user.update({
      where: { email },
      data: { isVerified: true, otpCode: null }
    });

    return NextResponse.json({ success: true, message: 'تم تفعيل الحساب بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
