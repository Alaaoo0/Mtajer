import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AnalyticsCharts from './AnalyticsCharts';
import { DollarSign, ShoppingBag, Package, TrendingUp, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default async function AnalyticsPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { orders: { include: { items: true } }, products: true }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  // جلب سعر الصرف
  const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
  const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

  const totalRevenueLBP = store.orders.reduce((sum, order) => sum + order.total, 0);
  const totalRevenueUSD = totalRevenueLBP / usdRate;
  
  const totalOrders = store.orders.length;
  const totalProducts = store.products.length;
  
  // حساب متوسط قيمة الطلب بالدولار
  const avgOrderValueUSD = totalOrders > 0 ? totalRevenueUSD / totalOrders : 0;

  // تجهيز بيانات الرسم البياني للمبيعات بالدولار
  const salesData = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateString = d.toLocaleDateString('ar-EG', { weekday: 'short' });
    const dayOrders = store.orders.filter(o => new Date(o.createdAt).toDateString() === d.toDateString());
    const dayRevenueLBP = dayOrders.reduce((sum, o) => sum + o.total, 0);
    const dayRevenueUSD = dayRevenueLBP / usdRate;
    salesData.push({ name: dateString, المبيعات: Math.round(dayRevenueUSD) });
  }

  const pendingCount = store.orders.filter(o => o.status === 'PENDING').length;
  const shippedCount = store.orders.filter(o => o.status === 'SHIPPED').length;
  const deliveredCount = store.orders.filter(o => o.status === 'DELIVERED').length;
  
  const statusData = [
    { name: 'قيد المراجعة', value: pendingCount },
    { name: 'تم الشحن', value: shippedCount },
    { name: 'تم التوصيل', value: deliveredCount },
  ].filter(d => d.value > 0);

  return (
    <div className="p-6 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-3xl font-black text-gray-900">التحليلات والأداء</h2>
          <p className="text-gray-500 mt-2 font-medium">راقب نمو متجرك واتخذ قرارات مبنية على أرقام حقيقية.</p>
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-blue-50 px-4 py-2 rounded-xl transition shadow-sm">
          <ArrowRight size={18} /> العودة للرئيسية
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-4 rounded-2xl"><DollarSign size={28} /></div>
          <div>
            <p className="text-gray-500 font-bold text-sm mb-1">إجمالي المبيعات</p>
            <h3 className="text-2xl font-black text-gray-900">${totalRevenueUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl"><ShoppingBag size={28} /></div>
          <div>
            <p className="text-gray-500 font-bold text-sm mb-1">إجمالي الطلبات</p>
            <h3 className="text-2xl font-black text-gray-900">{totalOrders}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl"><Package size={28} /></div>
          <div>
            <p className="text-gray-500 font-bold text-sm mb-1">عدد المنتجات</p>
            <h3 className="text-2xl font-black text-gray-900">{totalProducts}</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="bg-yellow-100 text-yellow-600 p-4 rounded-2xl"><TrendingUp size={28} /></div>
          <div>
            <p className="text-gray-500 font-bold text-sm mb-1">متوسط قيمة الطلب</p>
            <h3 className="text-2xl font-black text-gray-900">${avgOrderValueUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
          </div>
        </div>
      </div>

      <AnalyticsCharts salesData={salesData} statusData={statusData} />
    </div>
  );
}
