import { db } from '@/lib/db';
import { CreditCard, CheckCircle, XCircle, FileText } from 'lucide-react';
import AdminPaymentActions from './AdminPaymentActions';
import PaymentHistoryActions from './PaymentHistoryActions';

export default async function AdminPaymentsPage() {
  const requests = await db.paymentRequest.findMany({
    include: { store: { include: { owner: true } } },
    orderBy: { createdAt: 'desc' }
  });

  const pendingRequests = requests.filter(r => r.status === 'PENDING');
  const historyRequests = requests.filter(r => r.status !== 'PENDING');

  return (
    <div className="p-10 font-sans min-h-screen bg-gray-50" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl"><CreditCard size={28} /></div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">إدارة الاشتراكات والمدفوعات</h1>
          <p className="text-gray-500 mt-1">مراجعة طلبات الترقية وتفعيل المتاجر.</p>
        </div>
      </div>

      {/* طلبات بانتظار الموافقة */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mb-10">
        <div className="p-6 border-b border-gray-200 bg-red-50/50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-red-800 flex items-center gap-2"><XCircle size={20} /> طلبات بانتظار الموافقة</h3>
          <span className="bg-red-100 text-red-700 text-sm font-bold px-3 py-1 rounded-full">{pendingRequests.length} طلب</span>
        </div>
        
        {pendingRequests.length === 0 ? (
          <p className="text-gray-500 text-center py-10">لا توجد طلبات جديدة حالياً.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                  <th className="py-4 px-6 font-bold">اسم المتجر</th>
                  <th className="py-4 px-6 font-bold">الباقة المطلوبة</th>
                  <th className="py-4 px-6 font-bold">المبلغ</th>
                  <th className="py-4 px-6 font-bold">إيصال الدفع</th>
                  <th className="py-4 px-6 font-bold">التاريخ</th>
                  <th className="py-4 px-6 font-bold">الإجراء</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pendingRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6 font-bold text-gray-900">
                      {req.store.name}
                      <span className="block text-xs text-gray-400 font-normal">{req.store.owner.email}</span>
                    </td>
                    <td className="py-4 px-6"><span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-lg text-sm font-bold">{req.plan}</span></td>
                    <td className="py-4 px-6 font-bold text-green-600">${req.amount}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 bg-gray-100 p-2 rounded text-sm font-mono max-w-[200px] truncate">
                        <FileText size={14} className="text-gray-500"/> {req.receipt}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-gray-500 text-sm">{new Date(req.createdAt).toLocaleDateString('ar-EG')}</td>
                    <td className="py-4 px-6">
                      <AdminPaymentActions requestId={req.id} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* سجل المدفوعات */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">سجل المدفوعات</h3>
          <PaymentHistoryActions />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">الباقة</th>
                <th className="py-4 px-6 font-bold">المبلغ</th>
                <th className="py-4 px-6 font-bold">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {historyRequests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900">{req.store.name}</td>
                  <td className="py-4 px-6 font-bold">{req.plan}</td>
                  <td className="py-4 px-6 font-bold">${req.amount}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${req.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {req.status === 'APPROVED' ? <><CheckCircle size={14}/> مقبول</> : <><XCircle size={14}/> مرفوض</>}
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
