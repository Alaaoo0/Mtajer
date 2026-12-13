const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const posts = [
    {
      title: 'كيف تبدأ متجرك الإلكتروني الأول في 2026؟',
      slug: 'how-to-start-ecommerce-2026',
      content: '<p>بدء متجر إلكتروني لم يكن أسهل من الآن. في هذا المقال، سنرشدك خطوة بخطوة لكيفية اختيار المنتج المناسب، تحديد الجمهور المستهدف، واستخدام منصة متاجر لإطلاق متجرك في دقائق.</p><h3>1. اختر منتجك</h3><p>ابحث عن منتج يحل مشكلة أو يلبي حاجة.</p><h3>2. جهز صورك</h3><p>الصور الاحترافية تزيد من مبيعاتك بنسبة 40%.</p>',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
      published: true
    },
    {
      title: 'أفضل استراتيجيات التسويق لمتجرك الإلكتروني',
      slug: 'best-ecommerce-marketing-strategies',
      content: '<p>التسويق هو عصب أي متجر إلكتروني. تعرف على أفضل الطرق لجذب الزبائن وزيادة المبيعات، بدءاً من إعلانات السوشيال ميديا وصولاً إلى تحسين محركات البحث (SEO).</p><h3>1. إعلانات فيسبوك وانستغرام</h3><p>استهدف الجمهور الصحيح بمنتجك.</p><h3>2. التسويق بالمحتوى</h3><p>اكتب مقالات تهم جمهورك ليجدوك في جوجل.</p>',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      published: true
    },
    {
      title: 'كيف تختار قالب المتجر المناسب لنشاطك؟',
      slug: 'how-to-choose-store-template',
      content: '<p>قالب المتجر هو الواجهة التي يراها زبونك. يجب أن يعكس هوية علامتك التجارية ويسهل عملية الشراء. في متاجر، نوفر لك 18 قالباً جاهزاً لكل المجالات.</p><h3>قالب الأزياء</h3><p>يتميز بالأناقة والصور الكبيرة.</p><h3>قالب الإلكترونيات</h3><p>يركز على المواصفات الفنية.</p>',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80',
      published: true
    }
  ];

  for (const post of posts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {},
      create: post
    });
  }
  
  console.log('✅ fuck yeah! تم إضافة 3 مقالات افتراضية للمدونة!');
}

main().finally(() => prisma.$disconnect());
