import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { image } = await req.json();

    if (!image) return NextResponse.json({ error: 'لا توجد صورة' }, { status: 400 });

    const apiKey = process.env.IMGBB_API_KEY;
    
    if (!apiKey) {
      console.error("❌ IMGBB_API_KEY is missing from environment variables!");
      return NextResponse.json({ error: 'مفتاح API غير موجود في إعدادات السيرفر' }, { status: 500 });
    }
    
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
      console.error("❌ ImgBB Error Details:", data);
      return NextResponse.json({ error: data.error?.message || 'فشل رفع الصورة من ImgBB' }, { status: 500 });
    }
  } catch (error: any) {
    console.error("❌ Upload Route Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
