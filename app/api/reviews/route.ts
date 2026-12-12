import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: Request) {
  try {
    const { productId, name, rating, comment } = await req.json();

    const review = await db.review.create({
      data: { productId, name, rating: parseInt(rating), comment }
    });

    return NextResponse.json(review, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
