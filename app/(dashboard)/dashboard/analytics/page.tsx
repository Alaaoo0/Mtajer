import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AnalyticsCharts from './AnalyticsCharts';
import { DollarSign, ShoppingBag } from 'lucide-react';

export default async function AnalyticsPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { orders: true }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  const totalRevenue = store.orders.reduce((sum, order) => sum + order.total, 0);
  const totalOrders = store.orders.length;

  // تجهيز بيانات الرسم البياني (آخر 7 أيام)
  const chartData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateString = d.toLocaleDateString('ar-EG', { weekday: 'short' });
    const dayOrders = store.orders.filter(o => new Date(o.createdAt).toDateString() === d.toDateString());
    const dayRevenue = dayOrders.reduce((sum, o) => sum + o.total, 0);
    chartData.push({ name: dateString, المبيعات: dayRevenue });
  }

  return (
    <div className="p-10 font-sans" dir="rtl">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">تحليلات المتجر</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-4 rounded-xl"><DollarSign size={32} /></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي المبيعات</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{totalRevenue.toLocaleString()} ل.ل</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-4 rounded-xl"><ShoppingBag size={32} /></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي الطلبات</p>
            <h3 className="text-3xl font-extrabold text-gray-800">{totalOrders}</h3>
          </div>
        </div>
      </div>

      <AnalyticsCharts data={chartData} />
    </div>
  );
}
