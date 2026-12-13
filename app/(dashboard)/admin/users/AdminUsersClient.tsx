'use client';
import { useState, useMemo } from 'react';
import { Users, Mail, ShieldCheck, User, CheckCircle, XCircle, Store, Search } from 'lucide-react';
import DeleteUserBtn from './DeleteUserBtn';

export default function AdminUsersClient({ users }: { users: any[] }) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = useMemo(() => {
    return users.filter(user => {
      const searchLower = searchQuery.toLowerCase();
      return (
        user.name.toLowerCase().includes(searchLower) ||
        user.email.toLowerCase().includes(searchLower) ||
        (user.phone && user.phone.includes(searchQuery))
      );
    });
  }, [users, searchQuery]);

  return (
    <div className="p-6 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-purple-100 text-purple-600 p-3 rounded-xl"><Users size={28} /></div>
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">إدارة التجار والمستخدمين</h1>
          <p className="text-gray-500 mt-1">عرض جميع الحسابات المسجلة في المنصة والتحكم بها.</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center">
        <Search className="text-gray-400 ml-3" size={20} />
        <input 
          type="text" 
          placeholder="ابحث بالاسم، الإيميل، أو رقم الهاتف..." 
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="w-full bg-transparent outline-none text-sm font-medium"
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[800px]">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-200">
                <th className="py-4 px-6 font-bold">الاسم</th>
                <th className="py-4 px-6 font-bold">رقم الهاتف</th>
                <th className="py-4 px-6 font-bold">البريد الإلكتروني</th>
                <th className="py-4 px-6 font-bold">تفعيل الحساب</th>
                <th className="py-4 px-6 font-bold">حالة المتجر</th>
                <th className="py-4 px-6 font-bold">الإجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-500 font-bold">لا توجد نتائج مطابقة للبحث.</td>
                </tr>
              ) : filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900 flex items-center gap-2">
                    <User size={16} className="text-gray-400"/> {user.name}
                    {user.role === 'ADMIN' && <span className="bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded font-bold"><ShieldCheck size={10} className="inline"/> ADMIN</span>}
                  </td>
                  <td className="py-4 px-6 text-gray-700 font-mono text-sm" dir="ltr">{user.phone || '-'}</td>
                  <td className="py-4 px-6 text-gray-500 text-sm flex items-center gap-2"><Mail size={14}/> {user.email}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${user.isVerified ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {user.isVerified ? <><CheckCircle size={14}/> مفعل</> : <><XCircle size={14}/> غير مفعل</>}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    {user.store ? (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${user.store.isActive ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}>
                        <Store size={14}/> {user.store.name} ({user.store.isActive ? 'نشط' : 'مغلق'})
                      </span>
                    ) : (
                      <span className="text-gray-400 text-xs">لا يوجد متجر</span>
                    )}
                  </td>
                  <td className="py-4 px-6">
                    {user.role !== 'ADMIN' && <DeleteUserBtn userId={user.id} name={user.name} />}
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
