'use client';
import { useState, useMemo } from 'react';
import { Package, Truck, CheckCircle, Clock, Banknote, CreditCard, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import OrderStatusBtn from './OrderStatusBtn';
import OrderFilters from './OrderFilters';
import ExportButton from './ExportButton';

export default function OrdersClient({ orders }: { orders: any[] }) {
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        (order.customerName && order.customerName.toLowerCase().includes(searchLower)) || 
        (order.customerPhone && order.customerPhone.includes(searchLower)) ||
        order.id.toLowerCase().includes(searchLower);
      
      return matchesStatus && matchesSearch;
    });
  }, [orders, filterStatus, searchQuery]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock size={18} className="text-yellow-500" />;
      case 'SHIPPED': return <Truck size={18} className="text-blue-500" />;
      case 'DELIVERED': return <CheckCircle size={18} className="text-green-500" />;
      default: return <Package size={18} className="text-gray-500" />;
    }
  };

  return (
    <div className="p-4 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900">إدارة الطلبات</h2>
            <p className="text-gray-500 mt-1">إجمالي {orders.length} طلب</p>
          </div>
          <ExportButton />
        </div>
        <Link href="/dashboard" className="text-blue-600 flex items-center gap-2 font-bold hover:underline bg-blue-50 px-4 py-2 rounded-xl transition"><ArrowRight size={18} /> العودة للرئيسية</Link>
      </div>

      <OrderFilters onFilter={(status, query) => { setFilterStatus(status); setSearchQuery(query); }} />

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 text-center">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-xl font-bold">لا توجد طلبات مطابقة للبحث.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-4 md:p-6 hover:shadow-md transition">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-50 pb-5 mb-5 gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <p className="text-sm text-gray-500">طلب رقم:</p>
                    <span className="font-mono font-black text-gray-900 bg-gray-100 px-2 py-0.5 rounded-md text-sm">#{order.id.slice(-6).toUpperCase()}</span>
                  </div>
                  <p className="text-sm text-gray-500 flex items-center gap-1"><Clock size={14}/> {new Date(order.createdAt).toLocaleDateString('ar-EG')}</p>
                  
                  <div className="mt-3 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
                    <p className="text-sm font-bold text-gray-800">الزبون: {order.customerName} <span className="text-gray-500 font-normal">({order.customerPhone})</span></p>
                    <p className="text-xs text-gray-600 mt-1">العنوان: {order.customerAddress} - {order.city}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end gap-3 w-full md:w-auto">
                  <div className="flex items-center gap-2 font-bold bg-gray-50 px-4 py-2 rounded-xl w-full md:w-auto justify-center">
                    {getStatusIcon(order.status)}
                    <span className={order.status === 'PENDING' ? 'text-yellow-600' : order.status === 'SHIPPED' ? 'text-blue-600' : 'text-green-600'}>
                      {order.status === 'PENDING' ? 'قيد المراجعة' : order.status === 'SHIPPED' ? 'تم الشحن' : 'تم التوصيل'}
                    </span>
                  </div>
                  
                  <div className={`flex items-center justify-center gap-2 text-sm font-bold px-4 py-2 rounded-xl w-full md:w-auto ${order.paymentMethod === 'COD' ? 'bg-green-50 text-green-700' : 'bg-blue-50 text-blue-700'}`}>
                    {order.paymentMethod === 'COD' ? <><Banknote size={16}/> دفع عند الاستلام</> : <><CreditCard size={16}/> حوالة بنكية</>}
                  </div>
                  
                  <OrderStatusBtn orderId={order.id} currentStatus={order.status} />
                </div>
              </div>

              <div className="space-y-2 mb-5 bg-gray-50/50 p-4 rounded-xl">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center text-sm py-1">
                    <span className="text-gray-700 font-medium">{item.product.name} {item.variantName && <span className="text-xs text-blue-600 bg-blue-50 px-1 rounded">({item.variantName})</span>} <span className="text-gray-400 mx-2">x{item.quantity}</span></span>
                    <span className="font-bold text-gray-900">{(item.price * item.quantity).toLocaleString()} ل.ل</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                <span className="font-bold text-gray-500">الإجمالي {order.discount > 0 && <span className="text-xs text-green-600 ml-1">(شامل خصم)</span>}</span>
                <span className="font-black text-xl md:text-2xl text-gray-900">{order.total.toLocaleString()} <span className="text-sm text-gray-500">ل.ل</span></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
