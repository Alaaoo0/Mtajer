import Link from 'next/link';
import { DollarSign, ShoppingCart, Package, Clock, Lock, ExternalLink } from 'lucide-react';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import AddProductForm from './AddProductForm';
import StoreStatusToggle from './StoreStatusToggle';
import ProductActions from './ProductActions';
import Sidebar from './Sidebar';
import { Toaster } from 'react-hot-toast';

export default async function MerchantDashboard() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { 
      products: { orderBy: { createdAt: 'desc' }, take: 4 },
      orders: { orderBy: { createdAt: 'desc' }, take: 5 }
    }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  const isExpired = store.planExpiresAt && new Date(store.planExpiresAt) < new Date();

  if (!store.isActive || isExpired) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center font-sans p-4" dir="rtl">
        <Toaster position="bottom-center" />
        <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-red-500 to-orange-500"></div>
          <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <Lock size={48} />
          </div>
          <h1 className="text-3xl font-black text-gray-900 mb-4">متجرك مجمد أو انتهى اشتراكك!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed font-medium">عذراً يا شريكنا العزيز، يرجى تجديد اشتراكك لتفعيل متجرك والبدء بعرض منتجاتك للزبائن.</p>
          <Link href="/pricing" className="bg-gray-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-black transition flex items-center justify-center gap-2 shadow-xl w-full">
            <DollarSign size={20} /> عرض باقات الاشتراك والتجديد
          </Link>
        </div>
      </div>
    );
  }

  const rateSetting = await db.setting.findUnique({ where: { key: 'usd_rate' } });
  const usdRate = rateSetting ? parseFloat(rateSetting.value) : 89500;

  const totalOrdersCount = await db.order.count({ where: { storeId: store.id } });
  const pendingOrdersCount = await db.order.count({ where: { storeId: store.id, status: 'PENDING' } });
  const totalRevenueData = await db.order.aggregate({ where: { storeId: store.id }, _sum: { total: true } });
  const totalRevenueLBP = totalRevenueData._sum.total || 0;
  const totalRevenueUSD = totalRevenueLBP / usdRate;
  const productLimit = store.plan === "FREE" ? 10 : store.plan === "PRO" ? 100 : 999999;

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 font-sans" dir="rtl">
      <Toaster position="bottom-center" />
      <Sidebar store={store} pendingOrdersCount={pendingOrdersCount} />
      
      <main className="flex-1 p-4 md:p-10 overflow-y-auto h-screen">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">نظرة عامة</h2>
            <p className="text-gray-500 mt-1 font-medium">مرحباً بك مجدداً، إليك ملخص أداء متجرك اليوم.</p>
          </div>
          <StoreStatusToggle isOpen={store.isOpen} />
        </div>
        
        {/* كروت الإحصائيات */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="bg-gradient-to-br from-green-400 to-green-600 text-white p-4 rounded-2xl shadow-lg shadow-green-200"><DollarSign size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي المبيعات</p>
              <h3 className="text-3xl font-black text-gray-900">${totalRevenueUSD.toLocaleString(undefined, { maximumFractionDigits: 0 })}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-200"><ShoppingCart size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي الطلبات</p>
              <h3 className="text-3xl font-black text-gray-900">{totalOrdersCount}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform duration-500"></div>
            <div className="bg-gradient-to-br from-purple-400 to-purple-600 text-white p-4 rounded-2xl shadow-lg shadow-purple-200"><Package size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">المنتجات المضافة</p>
              <h3 className="text-3xl font-black text-gray-900">{store.totalProductsCreated} <span className="text-lg text-gray-400">/ {productLimit === 999999 ? '∞' : productLimit}</span></h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-gray-900">أحدث المنتجات</h3>
              <AddProductForm currentCount={store.totalProductsCreated} limit={productLimit} plan={store.plan} />
            </div>
            {store.products.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-medium">لا توجد منتجات. ابدأ بإضافة منتجك الأول!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {store.products.map(p => (
                  <div key={p.id} className="p-3 border border-gray-100 rounded-2xl hover:shadow-md transition bg-white group">
                    <div className="flex items-center gap-3">
                      <img src={p.image} className="w-16 h-16 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" alt="" />
                      <div className="flex-1">
                        <p className="font-bold text-gray-800 text-sm line-clamp-1">{p.name}</p>
                        <p className="text-green-600 font-black text-sm mt-1">{p.price.toLocaleString()} ل.ل</p>
                      </div>
                    </div>
                    <ProductActions product={p} usdRate={usdRate} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-gray-900">أحدث الطلبات</h3>
              <Link href="/dashboard/orders" className="text-sm font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition">عرض الكل</Link>
            </div>
            {store.orders.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-medium">لا توجد طلبات بعد.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {store.orders.map(o => (
                  <div key={o.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-2xl bg-white hover:shadow-md transition group">
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{o.customerName || 'زبون'}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={12}/> {new Date(o.createdAt).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-black text-sm text-gray-900">${(o.total / usdRate).toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-lg mt-1 inline-block ${o.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : o.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                        {o.status === 'PENDING' ? 'قيد المراجعة' : o.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
