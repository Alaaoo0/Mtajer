import Link from 'next/link';
import { Package, ShoppingCart, Settings, ExternalLink, BarChart2, Tag } from 'lucide-react';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { db } from '@/lib/db';
import { redirect } from 'next/navigation';
import AddProductForm from './AddProductForm';
import LogoutButton from '@/components/shared/LogoutButton';

export default async function MerchantDashboard() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { products: true }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans" dir="rtl">
      <aside className="w-64 bg-white border-l border-gray-200 p-6 flex flex-col gap-4">
        <h1 className="text-2xl font-extrabold text-blue-600 mb-6">متجري: {store.name}</h1>
        <Link href="/dashboard" className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-lg font-bold">
          <Package size={20} /> المنتجات
        </Link>
        <Link href="/dashboard/orders" className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 rounded-lg font-bold">
          <ShoppingCart size={20} /> الطلبات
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
        <div className="mt-auto flex flex-col gap-2">
          <Link href={`/${store.slug}`} target="_blank" className="flex items-center justify-center gap-2 p-3 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 transition">
            <ExternalLink size={18} /> زيارة المتجر
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">إدارة المنتجات</h2>
          <AddProductForm />
        </div>
        
        {store.products.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <p className="text-gray-500 text-center py-10">لا توجد منتجات حالياً. اضغط على "إضافة منتج" للبدء.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {store.products.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
                <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg mb-4" />
                <h3 className="font-bold text-gray-800">{product.name}</h3>
                <p className="text-blue-600 font-bold">{product.price.toLocaleString()} ل.ل</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
