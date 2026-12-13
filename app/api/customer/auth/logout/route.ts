import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST(req: Request) {
  (await cookies()).delete('customer_session');
  const url = new URL(req.url);
  return NextResponse.redirect(new URL('/', url.origin), { status: 303 });
}
