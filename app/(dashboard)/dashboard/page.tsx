import Link from 'next/link';
import { Package, ShoppingCart, Settings, ExternalLink, BarChart2, Tag, DollarSign, Clock, LayoutTemplate, Layers, Lock, UserCircle } from 'lucide-react';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import AddProductForm from './AddProductForm';
import StoreStatusToggle from './StoreStatusToggle';
import LogoutButton from '@/components/shared/LogoutButton';
import ProductActions from './ProductActions';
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center font-sans p-4" dir="rtl">
        <Toaster position="bottom-center" />
        <div className="bg-white p-10 rounded-3xl shadow-xl max-w-lg w-full text-center border-t-4 border-red-500">
          <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Lock size={48} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">متجرك مجمد أو انتهى اشتراكك!</h1>
          <p className="text-gray-500 mb-8 leading-relaxed">عذراً يا شريكنا العزيز، يرجى تجديد اشتراكك لتفعيل متجرك والبدء بعرض منتجاتك للزبائن.</p>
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
  const productLimit = store.plan === "FREE" ? 10 : store.plan === "PRO" ? 100 : 999999;

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans" dir="rtl">
      <Toaster position="bottom-center" />
      <aside className="w-64 bg-white border-l border-gray-200 p-6 flex flex-col gap-2 shadow-sm z-10">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">M</div>
          <h1 className="text-xl font-extrabold text-gray-800 truncate">{store.name}</h1>
        </div>
        
        <Link href="/dashboard" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-700 rounded-xl font-bold transition">
          <Package size={20} /> الرئيسية
        </Link>
        <Link href="/dashboard/orders" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <ShoppingCart size={20} /> الطلبات
        </Link>
        <Link href="/dashboard/sections" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <Layers size={20} /> أقسام الصفحة
        </Link>
        <Link href="/dashboard/templates" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <LayoutTemplate size={20} /> تصميم المتجر
        </Link>
        <Link href="/dashboard/coupons" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <Tag size={20} /> الخصومات
        </Link>
        <Link href="/dashboard/analytics" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <BarChart2 size={20} /> التحليلات
        </Link>
        <Link href="/dashboard/profile" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <UserCircle size={20} /> الملف الشخصي
        </Link>
        <Link href="/dashboard/settings" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl font-bold transition">
          <Settings size={20} /> الإعدادات
        </Link>
        
        <div className="mt-auto pt-6 flex flex-col gap-2 border-t border-gray-100">
          <Link href={`/${store.slug}`} target="_blank" className="flex items-center justify-center gap-2 p-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition shadow-md">
            <ExternalLink size={18} /> زيارة المتجر
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-8 md:p-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h2 className="text-3xl font-black text-gray-900">نظرة عامة</h2>
            <p className="text-gray-500 mt-1">مرحباً بك مجدداً، إليك ملخص أداء متجرك اليوم.</p>
          </div>
          <StoreStatusToggle isOpen={store.isOpen} />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="bg-green-100 text-green-600 p-4 rounded-2xl"><DollarSign size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي المبيعات</p>
              <h3 className="text-2xl font-black text-gray-900">{totalRevenue.toLocaleString()} <span className="text-sm font-bold text-gray-400">ل.ل</span></h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="bg-blue-100 text-blue-600 p-4 rounded-2xl"><ShoppingCart size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">إجمالي الطلبات</p>
              <h3 className="text-2xl font-black text-gray-900">{totalOrdersCount}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center gap-4 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="bg-purple-100 text-purple-600 p-4 rounded-2xl"><Package size={28} /></div>
            <div>
              <p className="text-gray-500 font-bold text-sm mb-1">المنتجات المضافة</p>
              <h3 className="text-2xl font-black text-gray-900">{store.totalProductsCreated} / {productLimit === 999999 ? '∞' : productLimit}</h3>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">أحدث المنتجات</h3>
              <AddProductForm currentCount={store.totalProductsCreated} limit={productLimit} plan={store.plan} />
            </div>
            {store.products.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-medium">لا توجد منتجات. ابدأ بإضافة منتجك الأول!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {store.products.map(p => (
                  <div key={p.id} className="p-3 border border-gray-100 rounded-2xl hover:shadow-md transition bg-white">
                    <div className="flex items-center gap-3">
                      <img src={p.image} className="w-14 h-14 rounded-xl object-cover shadow-sm" alt="" />
                      <div className="flex-1">
                        <p className="font-bold text-gray-800 text-sm line-clamp-1">{p.name}</p>
                        <p className="text-blue-600 font-black text-xs mt-1">{p.price.toLocaleString()} ل.ل</p>
                      </div>
                    </div>
                    <ProductActions product={p} />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">أحدث الطلبات</h3>
              <Link href="/dashboard/orders" className="text-sm font-bold text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition">عرض الكل</Link>
            </div>
            {store.orders.length === 0 ? (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-medium">لا توجد طلبات بعد.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {store.orders.map(o => (
                  <div key={o.id} className="flex justify-between items-center p-4 border border-gray-100 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-sm transition">
                    <div>
                      <p className="font-bold text-gray-800 text-sm">{o.customerName || 'زبون'}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1"><Clock size={12}/> {new Date(o.createdAt).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-black text-sm text-gray-900">{o.total.toLocaleString()} ل.ل</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md mt-1 inline-block ${o.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : o.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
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
