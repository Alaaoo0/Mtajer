import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Printer, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import PrintButton from './PrintButton';

export default async function InvoicePage({ params }: { params: Promise<{ storeSlug: string, orderId: string }> }) {
  const { storeSlug, orderId } = await params;

  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { 
      store: true,
      items: { include: { product: true } } 
    }
  });

  if (!order || order.store.slug !== storeSlug) notFound();

  const subtotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = order.total;

  return (
    <div className="min-h-screen bg-gray-100 py-10 font-sans print:bg-white print:py-0">
      <div className="max-w-3xl mx-auto bg-white p-10 rounded-3xl shadow-xl print:shadow-none print:rounded-none">
        
        {/* شريط الأدوات (مخفي عند الطباعة) */}
        <div className="flex justify-between items-center mb-10 print:hidden">
          <Link href={`/${storeSlug}/account`} className="text-gray-500 hover:text-gray-900 flex items-center gap-2 font-bold"><ArrowRight size={18}/> العودة للحساب</Link>
          <PrintButton />
        </div>

        {/* رأس الفاتورة */}
        <div className="flex justify-between items-start border-b-2 border-gray-900 pb-8 mb-8">
          <div>
            <h1 className="text-4xl font-black text-gray-900 mb-2">{order.store.name}</h1>
            <p className="text-gray-500 text-sm">{order.store.description || 'متجر إلكتروني'}</p>
            <p className="text-gray-500 text-sm mt-1">رقم الهاتف: {order.store.whatsappNumber || '-'}</p>
          </div>
          <div className="text-left">
            <h2 className="text-2xl font-bold text-gray-900 mb-1">فاتورة</h2>
            <p className="text-gray-500 font-mono">#{order.id.slice(-6).toUpperCase()}</p>
            <p className="text-gray-500 text-sm mt-1">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
          </div>
        </div>

        {/* بيانات الزبون */}
        <div className="grid grid-cols-2 gap-8 mb-10">
          <div>
            <h3 className="text-sm font-bold text-gray-400 mb-2">فاتورة إلى:</h3>
            <p className="font-bold text-gray-900 text-lg">{order.customerName}</p>
            <p className="text-gray-600">{order.customerPhone}</p>
            <p className="text-gray-600 max-w-xs">{order.customerAddress}</p>
            <p className="text-gray-600">{order.city}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-400 mb-2">طريقة الدفع:</h3>
            <p className="font-bold text-gray-900">{order.paymentMethod === 'COD' ? 'الدفع عند الاستلام' : 'حوالة بنكية / Whish'}</p>
            <p className="text-gray-600 mt-2">حالة الطلب: 
              <span className={`ml-2 font-bold ${order.status === 'PENDING' ? 'text-yellow-600' : order.status === 'SHIPPED' ? 'text-blue-600' : 'text-green-600'}`}>
                {order.status === 'PENDING' ? 'قيد المراجعة' : order.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل'}
              </span>
            </p>
          </div>
        </div>

        {/* جدول المنتجات */}
        <table className="w-full mb-8">
          <thead>
            <tr className="border-b-2 border-gray-200 text-right">
              <th className="py-3 px-2 text-sm font-bold text-gray-600">المنتج</th>
              <th className="py-3 px-2 text-sm font-bold text-gray-600 text-center">الكمية</th>
              <th className="py-3 px-2 text-sm font-bold text-gray-600 text-left">السعر</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="py-4 px-2">
                  <p className="font-bold text-gray-900">{item.product.name}</p>
                  {item.variantName && <p className="text-xs text-gray-500">{item.variantName}</p>}
                </td>
                <td className="py-4 px-2 text-center text-gray-700">{item.quantity}</td>
                <td className="py-4 px-2 text-left font-bold text-gray-900">{(item.price * item.quantity).toLocaleString()} ل.ل</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* المجاميع */}
        <div className="w-1/2 mr-auto space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>المجموع الفرعي:</span>
            <span>{subtotal.toLocaleString()} ل.ل</span>
          </div>
          {order.shippingCost > 0 && (
            <div className="flex justify-between text-gray-600">
              <span>الشحن:</span>
              <span>{order.shippingCost.toLocaleString()} ل.ل</span>
            </div>
          )}
          {order.discount > 0 && (
            <div className="flex justify-between text-green-600 font-bold">
              <span>الخصم:</span>
              <span>- {order.discount.toLocaleString()} ل.ل</span>
            </div>
          )}
          <div className="flex justify-between font-black text-xl text-gray-900 border-t-2 border-gray-900 pt-3">
            <span>الإجمالي:</span>
            <span>{total.toLocaleString()} ل.ل</span>
          </div>
        </div>

        <div className="text-center text-gray-400 text-sm mt-16 pt-8 border-t border-gray-100">
          شكراً لتسوقك من {order.store.name}! تم إنشاء هذه الفاتورة بواسطة منصة متاجر.
        </div>
      </div>
    </div>
  );
}
