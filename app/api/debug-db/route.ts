import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    // محاولة بسيطة جداً للاتصال
    const count = await db.user.count();
    return new NextResponse(`✅ fuck yeah! الداتا بيز شغالة! عدد المستخدمين: ${count}`, { 
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  } catch (error: any) {
    // هون رح نطبع الإيرور الحقيقي كـ نص عادي
    return new NextResponse(`❌ مشكلة بالداتا بيز:\n\n${error.message || error}\n\n${JSON.stringify(error, null, 2)}`, { 
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}
