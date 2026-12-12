import { db } from '@/lib/db';
import { Users, Store, DollarSign, Mail, CheckCircle, XCircle } from 'lucide-react';
import AdminStoreActions from './AdminStoreActions';

export default async function AdminDashboard() {
  const totalUsers = await db.user.count();
  const totalStores = await db.store.count();
  const allStores = await db.store.findMany({
    include: { owner: true, orders: true },
    orderBy: { createdAt: 'desc' }
  });

  const totalRevenue = allStores.reduce((sum, store) => {
    return sum + store.orders.reduce((s, o) => s + o.total, 0);
  }, 0);

  return (
    <div className="p-10 font-sans">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">نظرة عامة على المنصة</h1>
          <p className="text-gray-500 mt-2">إدارة المتاجر، الاشتراكات، والأرباح من مكان واحد.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي التجار</p>
            <h2 className="text-4xl font-extrabold text-gray-900">{totalUsers}</h2>
          </div>
          <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl"><Users size={32} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي المتاجر</p>
            <h2 className="text-4xl font-extrabold text-gray-900">{totalStores}</h2>
          </div>
          <div className="bg-green-50 text-green-600 p-4 rounded-2xl"><Store size={32} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
          <div>
            <p className="text-gray-500 font-bold mb-1">حجم المبيعات الكلي</p>
            <h2 className="text-4xl font-extrabold text-gray-900">{totalRevenue.toLocaleString()} <span className="text-lg">ل.ل</span></h2>
          </div>
          <div className="bg-yellow-50 text-yellow-600 p-4 rounded-2xl"><DollarSign size={32} /></div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">إدارة المتاجر والاشتراكات</h3>
          <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">{allStores.length} متجر</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">صاحب المتجر</th>
                <th className="py-4 px-6 font-bold">البريد الإلكتروني</th>
                <th className="py-4 px-6 font-bold">الحالة</th>
                <th className="py-4 px-6 font-bold">الباقة</th>
                <th className="py-4 px-6 font-bold">التحكم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {allStores.map((store) => (
                <tr key={store.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900">{store.name}</td>
                  <td className="py-4 px-6 text-gray-700">{store.owner.name}</td>
                  <td className="py-4 px-6 text-gray-500 text-sm flex items-center gap-2"><Mail size={14}/> {store.owner.email}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${store.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {store.isActive ? <CheckCircle size={14}/> : <XCircle size={14}/>}
                      {store.isActive ? 'نشط' : 'بانتظار الدفع'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-bold">{store.plan}</span>
                  </td>
                  <td className="py-4 px-6">
                    <AdminStoreActions store={store} />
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
