'use client';
import { useState, useMemo } from 'react';
import { Store, Phone, Mail, Search } from 'lucide-react';
import AdminStoreActions from '../AdminStoreActions';

export default function AdminStoresClient({ allStores }: { allStores: any[] }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredStores = useMemo(() => {
    return allStores.filter(store => {
      const searchLower = searchQuery.toLowerCase();
      return (
        store.name.toLowerCase().includes(searchLower) ||
        store.owner.name.toLowerCase().includes(searchLower) ||
        store.owner.email.toLowerCase().includes(searchLower) ||
        (store.owner.phone && store.owner.phone.includes(searchQuery))
      );
    });
  }, [allStores, searchQuery]);

  return (
    <div className="p-6 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black text-gray-900">إدارة جميع المتاجر</h1>
          <p className="text-gray-500 mt-1">تحكم كامل بالمتاجر والاشتراكات</p>
        </div>
        <span className="bg-blue-100 text-blue-700 text-sm font-bold px-4 py-2 rounded-xl">{allStores.length} متجر</span>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center">
        <Search className="text-gray-400 ml-3" size={20} />
        <input 
          type="text" 
          placeholder="ابحث باسم المتجر، التاجر، الإيميل، أو رقم الهاتف..." 
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full bg-transparent outline-none text-sm font-medium"
        />
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[900px]">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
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
              {filteredStores.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-gray-500 font-bold">لا توجد نتائج مطابقة للبحث.</td>
                </tr>
              ) : filteredStores.map((store) => (
                <tr key={store.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900">{store.name}</td>
                  <td className="py-4 px-6 text-gray-700">{store.owner.name}</td>
                  <td className="py-4 px-6 text-gray-700 font-mono text-sm" dir="ltr">
                    <div className="flex items-center gap-1 justify-end">
                      {store.owner.phone || '-'} <Phone size={14} className="text-gray-400" />
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-500 text-sm flex items-center gap-2"><Mail size={14}/> {store.owner.email}</td>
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
