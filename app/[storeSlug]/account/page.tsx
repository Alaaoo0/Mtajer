import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Package, Clock, CheckCircle, Truck, LogOut, User } from 'lucide-react';
import Link from 'next/link';

export default async function AccountPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  const session = (await cookies()).get('customer_session')?.value;
  
  if (!session) redirect(`/${storeSlug}/login`);
  
  const payload = await decrypt(session);
  if (payload.role !== 'CUSTOMER') redirect(`/${storeSlug}/login`);

  const customer = await db.customer.findUnique({
    where: { id: payload.id },
    include: { 
      orders: { 
        orderBy: { createdAt: 'desc' },
        include: { items: { include: { product: true } } }
      } 
    }
  });

  if (!customer) redirect(`/${storeSlug}/login`);

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
          <div>
            <h1 className="text-3xl font-black text-gray-900">مرحباً، {customer.name}</h1>
            <p className="text-gray-500 mt-1">{customer.email}</p>
          </div>
          <Link href={`/${storeSlug}/account/profile`} className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-bold hover:bg-blue-100 transition"><User size={18} /> تعديل الملف الشخصي</Link>
          <form action={`/api/customer/auth/logout`} method="POST">
            <button type="submit" className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-2 rounded-xl font-bold hover:bg-red-100 transition">
              <LogOut size={18} /> تسجيل الخروج
            </button>
          </form>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2"><Package /> طلباتي</h2>
        
        {customer.orders.length === 0 ? (
          <div className="bg-white p-10 rounded-3xl shadow-sm text-center border border-gray-100">
            <p className="text-gray-500 mb-4">لا توجد لديك طلبات سابقة.</p>
            <Link href={`/${storeSlug}`} className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold">تصفح المتجر</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {customer.orders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                  <div>
                    <p className="font-bold text-gray-900 text-lg">طلب #{order.id.slice(-6).toUpperCase()}</p>
                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1 ${
                    order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 
                    order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 
                    'bg-green-100 text-green-700'
                  }`}>
                    {order.status === 'PENDING' ? <><Clock size={16}/> قيد المراجعة</> : 
                     order.status === 'SHIPPED' ? <><Truck size={16}/> تم الشحن</> : 
                     <><CheckCircle size={16}/> تم التوصيل</>}
                  </span>
                </div>
                <div className="space-y-2">
                  {order.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.product.name} {item.variantName && `(${item.variantName})`} x{item.quantity}</span>
                      <span className="font-bold">{(item.price * item.quantity).toLocaleString()} ل.ل</span>
                    </div>
                  ))}
                </div>
                <div className="border-t mt-4 pt-4 flex justify-between items-center font-black text-lg">
                  <span>الإجمالي</span>
                  <div className="flex items-center gap-4"><Link href={`/${storeSlug}/invoice/${order.id}`} className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition">عرض الفاتورة</Link><span>{order.total.toLocaleString()} ل.ل</span></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
