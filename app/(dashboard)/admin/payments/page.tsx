import { db } from '@/lib/db';
import { CreditCard, CheckCircle, XCircle, Mail, DollarSign, Calendar } from 'lucide-react';
import AdminPaymentActions from './AdminPaymentActions';

export default async function AdminPaymentsPage() {
  // جلب المتاجر اللي بانتظار الدفع (مجمدين)
  const pendingStores = await db.store.findMany({
    where: { isActive: false },
    include: { owner: true },
    orderBy: { createdAt: 'desc' }
  });

  // جلب المتاجر النشطة
  const activeStores = await db.store.findMany({
    where: { isActive: true },
    include: { owner: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="p-10 font-sans min-h-screen bg-gray-50" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl"><CreditCard size={28} /></div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">إدارة الاشتراكات والمدفوعات</h1>
          <p className="text-gray-500 mt-1">مراجعة طلبات التجار الجدد وتفعيل متاجرهم بعد الدفع.</p>
        </div>
      </div>

      {/* بانتظار الدفع */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-10">
        <div className="p-6 border-b border-gray-200 bg-red-50/50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-red-800 flex items-center gap-2"><XCircle size={20} /> بانتظار الدفع (طلبات جديدة)</h3>
          <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-1 rounded-full">{pendingStores.length} طلب</span>
        </div>
        
        {pendingStores.length === 0 ? (
          <p className="text-gray-500 text-center py-10">لا توجد طلبات دفع جديدة حالياً.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                  <th className="py-4 px-6 font-bold">اسم المتجر</th>
                  <th className="py-4 px-6 font-bold">التاجر</th>
                  <th className="py-4 px-6 font-bold">البريد الإلكتروني</th>
                  <th className="py-4 px-6 font-bold">الباقة المطلوبة</th>
                  <th className="py-4 px-6 font-bold">تاريخ التسجيل</th>
                  <th className="py-4 px-6 font-bold">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pendingStores.map((store) => (
                  <tr key={store.id} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6 font-bold text-gray-900">{store.name}</td>
                    <td className="py-4 px-6 text-gray-700">{store.owner.name}</td>
                    <td className="py-4 px-6 text-gray-500 text-sm flex items-center gap-2"><Mail size={14}/> {store.owner.email}</td>
                    <td className="py-4 px-6"><span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-bold">{store.plan}</span></td>
                    <td className="py-4 px-6 text-gray-500 text-sm">{new Date(store.createdAt).toLocaleDateString('ar-EG')}</td>
                    <td className="py-4 px-6">
                      <AdminPaymentActions storeId={store.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* المتاجر النشطة */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-green-50/50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-green-800 flex items-center gap-2"><CheckCircle size={20} /> المتاجر النشطة (المشتركة)</h3>
          <span className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full">{activeStores.length} متجر</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">التاجر</th>
                <th className="py-4 px-6 font-bold">الباقة</th>
                <th className="py-4 px-6 font-bold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {activeStores.map((store) => (
                <tr key={store.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900">{store.name}</td>
                  <td className="py-4 px-6 text-gray-700">{store.owner.name}</td>
                  <td className="py-4 px-6"><span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-bold">{store.plan}</span></td>
                  <td className="py-4 px-6">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                      <CheckCircle size={14}/> نشط
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
