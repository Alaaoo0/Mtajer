import { templateRegistry } from '@/templates/registry';
export default function TemplatePreview({ params }: { params: { templateId: string } }) {
  const storeData = {
    name: 'معاينة المتجر',
    description: 'أفضل تشكيلة عصرية بأسعار تنافسية',
    templateId: params.templateId,
    products: [
      { id: "p1", name: "حذاء رياضي أنيق", price: 150000, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", rating: 4.5, isNew: true },
      { id: "p2", name: "ساعة يد كلاسيكية", price: 200000, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", rating: 4.8, isNew: false },
      { id: "p3", name: "حقيبة ظهر جلدية", price: 90000, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80", rating: 4.2, isNew: true },
      { id: "p4", name: "نظارات شمسية", price: 120000, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500&q=80", rating: 4.0, isNew: false },
    ],
  };
  const SelectedTemplate = templateRegistry[params.templateId];
  if (!SelectedTemplate) return <div className="min-h-screen flex items-center justify-center text-2xl font-bold bg-red-50 text-red-600" dir="rtl">القالب غير موجود!</div>;
  return (
    <div>
      <div className="bg-black text-white p-3 text-center text-sm sticky top-0 z-[100] font-bold">
        أنت الآن تعاين قالب: {params.templateId} | <a href="/templates" className="text-blue-400 hover:underline">الرجوع للقائمة</a>
      </div>
      <SelectedTemplate storeData={storeData} />
    </div>
  );
}
