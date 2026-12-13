import ExchangeRateForm from './ExchangeRateForm';

export default function AdminSettingsPage() {
  return (
    <div className="p-8 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <h1 className="text-3xl font-black text-gray-900 mb-8">إعدادات المنصة</h1>
      <ExchangeRateForm />
    </div>
  );
}
