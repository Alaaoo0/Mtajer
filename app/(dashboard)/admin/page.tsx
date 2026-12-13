import { db } from '@/lib/db';
import { Users, Store, DollarSign, ShoppingCart } from 'lucide-react';

export default async function AdminDashboard() {
  const totalUsers = await db.user.count();
  const totalStores = await db.store.count();
  const totalOrders = await db.order.count();
  
  const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
  const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

  const approvedPayments = await db.paymentRequest.findMany({
    where: { status: 'APPROVED' },
    select: { amount: true }
  });
  const platformRevenue = approvedPayments.reduce((sum, payment) => sum + payment.amount, 0);

  const allOrders = await db.order.findMany({ select: { total: true } });
  const totalMerchantSalesLBP = allOrders.reduce((sum, order) => sum + order.total, 0);
  const totalMerchantSalesUSD = totalMerchantSalesLBP / usdRate;

  const recentStores = await db.store.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { owner: true }
  });

  return (
    <div className="p-6 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-black text-gray-900">نظرة عامة على المنصة</h1>
          <p className="text-gray-500 mt-2 font-medium">إحصائيات حية لكل ما يحدث في منصة متاجر.</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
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
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">إجمالي الطلبات</p>
            <h2 className="text-4xl font-black text-gray-900">{totalOrders}</h2>
          </div>
          <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl"><ShoppingCart size={32} /></div>
        </div>
        
        <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
          <div>
            <p className="text-gray-500 font-bold mb-1">أرباح المنصة</p>
            <h2 className="text-3xl font-black text-gray-900">${platformRevenue.toLocaleString()}</h2>
            <p className="text-xs text-green-600 font-bold mt-1">مبيعات التجار: ${totalMerchantSalesUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
          </div>
          <div className="bg-yellow-100 text-yellow-600 p-4 rounded-2xl"><DollarSign size={32} /></div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex justify-between items-center">
          <h3 className="text-xl font-black text-gray-900">أحدث المتاجر المنضمة</h3>
          <span className="bg-blue-100 text-blue-700 text-sm font-bold px-3 py-1 rounded-full">{totalStores} متجر</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right min-w-[600px]">
            <thead>
              <tr className="bg-white text-gray-500 text-sm border-b border-gray-100">
                <th className="py-4 px-6 font-bold">اسم المتجر</th>
                <th className="py-4 px-6 font-bold">صاحب المتجر</th>
                <th className="py-4 px-6 font-bold">البريد الإلكتروني</th>
                <th className="py-4 px-6 font-bold">تاريخ التسجيل</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentStores.map((store) => (
                <tr key={store.id} className="hover:bg-gray-50/50 transition">
                  <td className="py-4 px-6 font-bold text-gray-900 text-lg">{store.name}</td>
                  <td className="py-4 px-6 text-gray-600 font-medium">{store.owner.name}</td>
                  <td className="py-4 px-6 text-gray-500 text-sm">{store.owner.email}</td>
                  <td className="py-4 px-6 text-gray-500 text-sm">{new Date(store.createdAt).toLocaleDateString('ar-EG')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
