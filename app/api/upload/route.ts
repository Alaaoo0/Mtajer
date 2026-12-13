import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { image } = await req.json();

    if (!image) return NextResponse.json({ error: 'لا توجد صورة' }, { status: 400 });

    // تقدر تحط الـ API Key تبعك هون أو بملف .env
    const apiKey = process.env.IMGBB_API_KEY || 'YOUR_IMGBB_API_KEY_HERE';
    
    // إزالة البادئة data:image/...;base64, قبل الإرسال
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");

    const formData = new FormData();
    formData.append('image', base64Data);

    const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
      method: 'POST',
      body: formData,
    });

    const data = await res.json();

    if (data.success) {
      return NextResponse.json({ url: data.data.url });
    } else {
      return NextResponse.json({ error: 'فشل رفع الصورة، تأكد من مفتاح API' }, { status: 500 });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
