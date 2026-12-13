import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    if (payload.role !== 'ADMIN') {
      return NextResponse.json({ error: 'أنت مو أدمن!' }, { status: 403 });
    }

    const { name, email, phone, currentPassword, newPassword } = await req.json();

    const user = await db.user.findUnique({ where: { id: payload.id } });
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const updateData: any = { name, email, phone };

    // تغيير كلمة المرور إذا طلب
    if (currentPassword && newPassword) {
      const validPassword = await bcrypt.compare(currentPassword, user.password);
      if (!validPassword) {
        return NextResponse.json({ error: 'كلمة المرور الحالية غير صحيحة' }, { status: 400 });
      }
      if (newPassword.length < 6) {
        return NextResponse.json({ error: 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل' }, { status: 400 });
      }
      updateData.password = await bcrypt.hash(newPassword, 10);
    }

    await db.user.update({
      where: { id: user.id },
      data: updateData
    });

    return NextResponse.json({ success: true, message: 'تم تحديث بيانات الأدمن بنجاح' });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
