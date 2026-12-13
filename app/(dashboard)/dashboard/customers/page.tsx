import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Users, Mail, Phone, Calendar } from 'lucide-react';
import Link from 'next/link';

export default async function CustomersPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { 
      customers: { 
        orderBy: { createdAt: 'desc' },
        include: { _count: { select: { orders: true } } } 
      } 
    }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  return (
    <div className="p-4 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl md:text-3xl font-black text-gray-900 flex items-center gap-3"><Users className="text-blue-600" size={32} /> إدارة الزبائن</h2>
          <p className="text-gray-500 mt-2">قائمة بجميع الزبائن المسجلين في متجرك.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-blue-50 px-4 py-2 rounded-xl transition">العودة للرئيسية</Link>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900">الزبائن المسجلين</h3>
          <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">{store.customers.length} زبون</span>
        </div>
        
        {store.customers.length === 0 ? (
          <div className="text-center py-20">
            <Users size={64} className="mx-auto text-gray-200 mb-4" />
            <p className="text-gray-500 text-lg font-bold">لا يوجد زبائن مسجلين بعد.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right min-w-[600px]">
              <thead>
                <tr className="bg-white text-gray-500 text-sm border-b border-gray-100">
                  <th className="py-4 px-6 font-bold">الاسم</th>
                  <th className="py-4 px-6 font-bold">البريد الإلكتروني</th>
                  <th className="py-4 px-6 font-bold">رقم الهاتف</th>
                  <th className="py-4 px-6 font-bold">عدد الطلبات</th>
                  <th className="py-4 px-6 font-bold">تاريخ التسجيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {store.customers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50/50 transition">
                    <td className="py-4 px-6 font-bold text-gray-900">{customer.name}</td>
                    <td className="py-4 px-6 text-gray-600 text-sm flex items-center gap-2"><Mail size={14}/> {customer.email}</td>
                    <td className="py-4 px-6 text-gray-600 font-mono text-sm" dir="ltr"><div className="flex items-center gap-1 justify-end">{customer.phone} <Phone size={14}/></div></td>
                    <td className="py-4 px-6">
                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-xs font-bold">{customer._count.orders} طلب</span>
                    </td>
                    <td className="py-4 px-6 text-gray-500 text-sm flex items-center gap-1"><Calendar size={14}/> {new Date(customer.createdAt).toLocaleDateString('ar-EG')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
