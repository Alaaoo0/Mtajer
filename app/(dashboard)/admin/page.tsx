import { db } from '@/lib/db';
import { Users, Store, DollarSign } from 'lucide-react';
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
    <div className="p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-10">لوحة تحكم المنصة (Super Admin)</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-4 rounded-xl"><Users size={32} /></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي التجار</p>
            <h2 className="text-4xl font-extrabold text-gray-800">{totalUsers}</h2>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-4 rounded-xl"><Store size={32} /></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي المتاجر</p>
            <h2 className="text-4xl font-extrabold text-gray-800">{totalStores}</h2>
          </div>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-yellow-100 text-yellow-600 p-4 rounded-xl"><DollarSign size={32} /></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">حجم المبيعات الكلي</p>
            <h2 className="text-4xl font-extrabold text-gray-800">{totalRevenue.toLocaleString()} ل.ل</h2>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h3 className="text-2xl font-bold mb-6 text-gray-800">إدارة المتاجر والاشتراكات</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="border-b text-gray-500">
                <th className="pb-3 px-4">اسم المتجر</th>
                <th className="pb-3 px-4">صاحب المتجر</th>
                <th className="pb-3 px-4">الحالة</th>
                <th className="pb-3 px-4">التحكم</th>
              </tr>
            </thead>
            <tbody>
              {allStores.map((store) => (
                <tr key={store.id} className="border-b last:border-0 hover:bg-gray-50">
                  <td className="py-4 px-4 font-bold text-gray-800">{store.name}</td>
                  <td className="py-4 px-4 text-gray-600">{store.owner.name}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${store.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {store.isActive ? 'نشط' : 'مجمد'}
                    </span>
                  </td>
                  <td className="py-4 px-4">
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
