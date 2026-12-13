import { db } from '@/lib/db';
import AdminStoreActions from '../AdminStoreActions';
import { Phone } from 'lucide-react';

export default async function AdminStoresPage() {
  const allStores = await db.store.findMany({
    include: { owner: true, orders: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900">إدارة جميع المتاجر</h1>
        <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">{allStores.length} متجر</span>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead>
              <tr className="bg-gray-50 text-gray-600 text-sm border-b border-gray-200">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">صاحب المتجر</th>
                <th className="py-4 px-6 font-bold">رقم الهاتف</th>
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
                  <td className="py-4 px-6 text-gray-700 font-mono text-sm" dir="ltr">
                    <div className="flex items-center gap-1 justify-end">
                      {store.owner.phone || '-'} <Phone size={14} className="text-gray-400" />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-500 text-sm">{store.owner.email}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${store.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {store.isActive ? 'نشط' : 'مجمد'}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-bold text-blue-600">{store.plan}</td>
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
