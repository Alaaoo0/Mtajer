export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 font-sans" dir="rtl">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow-sm">
        <h1 className="text-3xl font-bold mb-6">الشروط والأحكام</h1>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>مرحباً بك في منصة متاجر. باستخدامك لهذه المنصة، فإنك توافق على الشروط التالية...</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">1. الحساب</h2>
          <p>يجب أن تكون المعلومات المقدمة دقيقة وكاملة. أنت مسؤول عن الحفاظ على سرية حسابك.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">2. الاشتراكات</h2>
          <p>تخضع الاشتراكات لسياسة الدفع المتاحة، ولا يتم استرداد المبالغ بعد تفعيل الخدمة.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-6">3. المحتوى</h2>
          <p>أنت مسؤول عن جميع المنتجات والصور التي ترفعها على المنصة.</p>
        </div>
      </div>
    </div>
  );
}
