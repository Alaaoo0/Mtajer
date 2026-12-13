export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 font-sans" dir="rtl">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold mb-6">سياسة الخصوصية</h1>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>نحن في منصة متاجر نأخذ خصوصيتك على محمل الجد.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">1. جمع المعلومات</h2>
          <p>نقوم بجمع المعلومات التي تقدمها عند التسجيل مثل الاسم، البريد الإلكتروني، ورقم الهاتف.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">2. استخدام المعلومات</h2>
          <p>نستخدم معلوماتك لتقديم الخدمة، تحسين المنصة، والتواصل معك بخصوص حسابك.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">3. حماية البيانات</h2>
          <p>نتخذ إجراءات أمنية صارمة لحماية بياناتك من الوصول غير المصرح به.</p>
        </div>
      </div>
    </div>
  );
}
