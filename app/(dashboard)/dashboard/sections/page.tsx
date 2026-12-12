import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import SectionManager from './SectionManager';

export default async function SectionsPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);
  
  let store = await db.store.findUnique({ 
    where: { ownerId: payload.id }, 
    include: { sections: { orderBy: { order: 'asc' } } } 
  });
  
  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  // إذا كان المتجر جديد وما عنده أقسام، نضيفله أقسام افتراضية فخمة
  if (store.sections.length === 0) {
    await db.section.createMany({
      data: [
        {
          storeId: store.id,
          type: 'HERO',
          title: 'مرحباً بك في متجرنا!',
          subtitle: 'أفضل المنتجات وأجودها بأسعار لا تقاوم. تسوق الآن واستفد من العروض.',
          buttonText: 'تسوق الآن',
          buttonLink: '#products',
          image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&q=80',
          order: 0
        },
        {
          storeId: store.id,
          type: 'FEATURES',
          order: 1
        }
      ]
    });
    
    // إعادة جلب البيانات بعد الإضافة
    store = await db.store.findUnique({ 
      where: { ownerId: payload.id }, 
      include: { sections: { orderBy: { order: 'asc' } } } 
    });
  }

  return <SectionManager sections={store?.sections || []} />;
}
