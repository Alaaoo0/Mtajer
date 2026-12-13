import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';

export async function GET() {
  try {
    const setting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
    const rate = setting ? parseFloat(setting.value) : 89500;
    return NextResponse.json({ rate });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = (await cookies()).get('session')?.value;
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const payload = await decrypt(session);
    if (payload.role !== 'ADMIN') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

    const { rate } = await req.json();
    if (!rate || isNaN(rate)) return NextResponse.json({ error: 'سعر صرف غير صالح' }, { status: 400 });

    await db.setting.upsert({
      where: { key: 'usd_rate' },
      update: { value: rate.toString() },
      create: { key: 'usd_rate', value: rate.toString() }
    });

    return NextResponse.json({ success: true, rate });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
