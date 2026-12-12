import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PUT(req: Request) {
  try {
    const { orderId, status } = await req.json();
    await db.order.update({ where: { id: orderId }, data: { status } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
