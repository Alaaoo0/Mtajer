import { db } from '@/lib/db';
import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Package, Truck, CheckCircle, Clock, Banknote, CreditCard } from 'lucide-react';
import OrderStatusBtn from './OrderStatusBtn';

export default async function OrdersPage() {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  const payload = await decrypt(session);

  const store = await db.store.findUnique({
    where: { ownerId: payload.id },
    include: { orders: { include: { items: { include: { product: true } } }, orderBy: { createdAt: 'desc' } } }
  });

  if (!store) return <div className="p-10 text-center text-red-500">المتجر غير موجود</div>;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock size={18} className="text-yellow-500" />;
      case 'SHIPPED': return <Truck size={18} className="text-blue-500" />;
      case 'DELIVERED': return <CheckCircle size={18} className="text-green-500" />;
      default: return <Package size={18} className="text-gray-500" />;
    }
  };

  return (
    <div className="p-10 font-sans" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800">إدارة الطلبات</h2>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>

      {store.orders.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-10 text-center">
          <p className="text-gray-500 text-xl">لا توجد طلبات حالياً.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {store.orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4 mb-4 gap-4">
                <div>
                  <p className="text-sm text-gray-500">طلب رقم: <span className="font-mono font-bold text-gray-800">{order.id.slice(-6).toUpperCase()}</span></p>
                  <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
                  <p className="text-sm font-bold text-gray-700 mt-1">الزبون: {order.customerName} - {order.customerPhone}</p>
                  <p className="text-sm text-gray-500">{order.customerAddress}</p>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <div className="flex items-center gap-2 font-bold bg-gray-50 px-3 py-1 rounded-lg">
                    {getStatusIcon(order.status)}
                    <span className={order.status === 'PENDING' ? 'text-yellow-600' : order.status === 'SHIPPED' ? 'text-blue-600' : 'text-green-600'}>
                      {order.status === 'PENDING' ? 'قيد المراجعة' : order.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل'}
                    </span>
                  </div>
                  <div className={`flex items-center gap-2 text-sm font-bold px-3 py-1 rounded-lg ${order.paymentMethod === 'COD' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                    {order.paymentMethod === 'COD' ? <><Banknote size={16}/> دفع عند الاستلام</> : <><CreditCard size={16}/> حوالة بنكية</>}
                  </div>
                  <OrderStatusBtn orderId={order.id} currentStatus={order.status} />
                </div>
              </div>
              <div className="space-y-2">
                {order.items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span>{item.product.name} <span className="text-gray-400">x{item.quantity}</span></span>
                    <span className="font-bold">{(item.price * item.quantity).toLocaleString()} ل.ل</span>
                  </div>
                ))}
              </div>
              <div className="border-t pt-4 mt-4 flex justify-between items-center">
                <span className="font-extrabold text-lg">الإجمالي: {order.total.toLocaleString()} ل.ل</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
