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
    <div className="p-8 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900">نظرة عامة على المنصة</h1>
          <p className="text-gray-500 mt-2 font-medium">إدارة المتاجر، الاشتراكات، والأرباح من مكان واحد.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي التجار</p>
            <h2 className="text-4xl font-black text-gray-900">{totalUsers}</h2>
          </div>
          <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl"><Users size={32} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي المتاجر</p>
            <h2 className="text-4xl font-black text-gray-900">{totalStores}</h2>
          </div>
          <div className="bg-green-100 text-green-600 p-4 rounded-2xl"><Store size={32} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">حجم المبيعات الكلي</p>
            <h2 className="text-4xl font-black text-gray-900">{totalRevenue.toLocaleString()} <span className="text-lg text-gray-400 font-bold">ل.ل</span></h2>
          </div>
          <div className="bg-yellow-100 text-yellow-600 p-4 rounded-2xl"><DollarSign size={32} /></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-xl font-black text-gray-900">إدارة المتاجر والاشتراكات</h3>
          <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">{allStores.length} متجر</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-100">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">صاحب المتجر</th>
                <th className="py-4 px-6 font-bold">الحالة</th>
                <th className="py-4 px-6 font-bold">التحكم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {allStores.map((store) => (
                <tr key={store.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900 text-lg">{store.name}</td>
                  <td className="py-4 px-6 text-gray-600 font-medium">{store.owner.name}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${store.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {store.isActive ? 'نشط' : 'مجمد'}
                    </span>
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
