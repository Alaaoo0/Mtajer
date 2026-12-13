import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function PUT(req: Request) {
  try {
    const session = (await cookies()).get('customer_session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);

    if (payload.role !== 'CUSTOMER') {
      return NextResponse.json({ error: 'غير مصرح' }, { status: 403 });
    }

    const { name, phone, currentPassword, newPassword } = await req.json();
    const customer = await db.customer.findUnique({ where: { id: payload.id } });
    if (!customer) return NextResponse.json({ error: 'Customer not found' }, { status: 404 });

    const updateData: any = { name, phone };

    if (currentPassword && newPassword) {
      const validPassword = await bcrypt.compare(currentPassword, customer.password);
      if (!validPassword) {
        return NextResponse.json({ error: 'كلمة المرور الحالية غير صحيحة' }, { status: 400 });
      }
      updateData.password = await bcrypt.hash(newPassword, 10);
    }

    await db.customer.update({
      where: { id: customer.id },
      data: updateData
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
