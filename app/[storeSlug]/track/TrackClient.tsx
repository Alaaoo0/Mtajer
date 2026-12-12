'use client';
import { useState } from 'react';
import { Search, Package, Truck, CheckCircle, Clock } from 'lucide-react';

export default function TrackClient({ storeSlug, primaryColor }: { storeSlug: string, primaryColor: string }) {
  const [phone, setPhone] = useState('');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, storeSlug })
      });
      const data = await res.json();
      setOrders(data);
      setSearched(true);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock size={20} className="text-yellow-500" />;
      case 'SHIPPED': return <Truck size={20} className="text-blue-500" />;
      case 'DELIVERED': return <CheckCircle size={20} className="text-green-500" />;
      default: return <Package size={20} className="text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 mb-8 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Package size={40} style={{ color: primaryColor }} />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">تتبع طلباتك</h1>
          <p className="text-gray-500 mb-8">أدخل رقم الهاتف الذي استخدمته عند الطلب لمعرفة حالة طلباتك.</p>
          
          <form onSubmit={handleTrack} className="flex gap-3 max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="رقم الهاتف..." 
              required
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="flex-1 p-4 border border-gray-200 rounded-xl outline-none focus:border-gray-400 bg-gray-50"
            />
            <button type="submit" disabled={loading} style={{ backgroundColor: primaryColor }} className="text-white px-8 rounded-xl font-bold hover:opacity-90 transition disabled:opacity-50">
              {loading ? 'جاري البحث...' : 'بحث'}
            </button>
          </form>
        </div>

        {searched && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl text-center border border-gray-100">
                <p className="text-gray-500 text-lg">لم يتم العثور على طلبات لهذا الرقم.</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <div>
                      <p className="font-bold text-gray-900 text-lg">طلب #{order.id.slice(-6).toUpperCase()}</p>
                      <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
                    </div>
                    <div className="flex items-center gap-2 font-bold px-4 py-2 rounded-xl bg-gray-50">
                      {getStatusIcon(order.status)}
                      <span className={order.status === 'PENDING' ? 'text-yellow-600' : order.status === 'SHIPPED' ? 'text-blue-600' : 'text-green-600'}>
                        {order.status === 'PENDING' ? 'قيد المراجعة' : order.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل'}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    {order.items.map((item: any) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span className="text-gray-700">{item.product.name} <span className="text-gray-400">x{item.quantity}</span></span>
                        <span className="font-bold">{(item.price * item.quantity).toLocaleString()} ل.ل</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t pt-4 flex justify-between font-black text-lg">
                    <span>الإجمالي</span>
                    <span>{order.total.toLocaleString()} ل.ل</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
