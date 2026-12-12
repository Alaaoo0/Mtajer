import Link from 'next/link';
import { Package, ShoppingCart, Settings, ExternalLink, BarChart2, Tag, DollarSign, Clock, LayoutTemplate, Layers, Lock } from 'lucide-react';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import AddProductForm from './AddProductForm';
import StoreStatusToggle from './StoreStatusToggle';
import LogoutButton from '@/components/shared/LogoutButton';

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

  // فحص إذا المتجر مجمد أو الاشتراك منتهي
  const isExpired = store.planExpiresAt && new Date(store.planExpiresAt) < new Date();

  if (!store.isActive || isExpired) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans p-4" dir="rtl">
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border-t-4 border-red-500">
          <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock size={48} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">متجرك مجمد أو انتهى اشتراكك!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">عذراً يا شريكنا العزيز، متجرك غير نشط حالياً. يرجى تجديد اشتراكك لتفعيل متجرك والبدء بعرض منتجاتك للزبائن.</p>
          <div className="flex flex-col gap-3">
            <Link href="/pricing" className="bg-blue-600 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-blue-700 transition flex items-center justify-center gap-2 shadow-lg">
              <DollarSign size={20} /> عرض باقات الاشتراك والتجديد
            </Link>
            <LogoutButton />
          </div>
        </div>
      </div>
    );
  }

  const totalOrdersCount = await db.order.count({ where: { storeId: store.id } });
  const totalRevenueData = await db.order.aggregate({
    where: { storeId: store.id },
    _sum: { total: true }
  });
  const totalRevenue = totalRevenueData._sum.total || 0;

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans" dir="rtl">
      <aside className="w-64 bg-white border-l border-gray-200 p-6 flex flex-col gap-2">
        <h1 className="text-2xl font-extrabold text-blue-600 mb-6 truncate">متجري: {store.name}</h1>
        
        <Link href="/dashboard" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-lg font-bold">
          <Package size={20} /> الرئيسية
        </Link>
        <Link href="/dashboard/orders" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <ShoppingCart size={20} /> الطلبات
        </Link>
        <Link href="/dashboard/sections" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <Layers size={20} /> أقسام الصفحة
        </Link>
        <Link href="/dashboard/templates" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <LayoutTemplate size={20} /> تصميم المتجر
        </Link>
        <Link href="/dashboard/coupons" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <Tag size={20} /> الخصومات
        </Link>
        <Link href="/dashboard/analytics" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <BarChart2 size={20} /> التحليلات
        </Link>
        <Link href="/dashboard/settings" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <Settings size={20} /> الإعدادات
        </Link>
        
        <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-gray-100">
          <Link href={`/${store.slug}`} target="_blank" className="flex items-center justify-center gap-2 p-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition shadow-sm">
            <ExternalLink size={18} /> زيارة المتجر
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-10">
        <div className="flex justify-between items-center mb-8"><h2 className="text-3xl font-bold text-gray-800">نظرة عامة</h2><StoreStatusToggle isOpen={store.isOpen} /></div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-green-100 text-green-600 p-4 rounded-xl"><DollarSign size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي المبيعات</p>
              <h3 className="text-2xl font-extrabold text-gray-800">{totalRevenue.toLocaleString()} ل.ل</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl"><ShoppingCart size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي الطلبات</p>
              <h3 className="text-2xl font-extrabold text-gray-800">{totalOrdersCount}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="bg-purple-100 text-purple-600 p-4 rounded-xl"><Package size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">عدد المنتجات</p>
              <h3 className="text-2xl font-extrabold text-gray-800">{store.products.length}</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">أحدث المنتجات</h3>
              <AddProductForm currentCount={store.products.length} limit={store.plan === "FREE" ? 10 : store.plan === "PRO" ? 100 : 999999} plan={store.plan} />
            </div>
            {store.products.length === 0 ? (
              <p className="text-gray-500 text-center py-6">لا توجد منتجات.</p>
            ) : (
              <div className="space-y-4">
                {store.products.map(p => (
                  <div key={p.id} className="flex items-center gap-4 p-2 hover:bg-gray-50 rounded-lg transition">
                    <img src={p.image} className="w-12 h-12 rounded object-cover" alt="" />
                    <div className="flex-1">
                      <p className="font-bold text-gray-800 text-sm">{p.name}</p>
                      <p className="text-blue-600 font-bold text-xs">{p.price.toLocaleString()} ل.ل</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-800">أحدث الطلبات</h3>
              <Link href="/dashboard/orders" className="text-sm font-bold text-blue-600 hover:underline">عرض الكل</Link>
            </div>
            {store.orders.length === 0 ? (
              <p className="text-gray-500 text-center py-6">لا توجد طلبات بعد.</p>
            ) : (
              <div className="space-y-4">
                {store.orders.map(o => (
                  <div key={o.id} className="flex justify-between items-center p-3 border border-gray-100 rounded-lg bg-gray-50">
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{o.customerName || 'زبون'}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1"><Clock size={12}/> {new Date(o.createdAt).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-sm text-gray-800">{o.total.toLocaleString()} ل.ل</p>
                      <span className={`text-xs font-bold ${o.status === 'PENDING' ? 'text-yellow-600' : o.status === 'SHIPPED' ? 'text-blue-600' : 'text-green-600'}`}>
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
