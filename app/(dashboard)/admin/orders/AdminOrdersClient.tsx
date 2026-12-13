'use client';
import { useState, useMemo } from 'react';
import { Package, Truck, CheckCircle, Clock, Store, Search } from 'lucide-react';

export default function AdminOrdersClient({ orders, usdRate }: { orders: any[], usdRate: number }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  const filteredOrders = useMemo(() => {
    return orders.filter(order => {
      const matchesStatus = filterStatus === 'ALL' || order.status === filterStatus;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = 
        (order.customerName && order.customerName.toLowerCase().includes(searchLower)) || 
        (order.customerPhone && order.customerPhone.includes(searchLower)) ||
        (order.store.name && order.store.name.toLowerCase().includes(searchLower)) ||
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
    <div className="p-8 md:p-10 font-sans min-h-screen bg-slate-50" dir="rtl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-black text-gray-900">إدارة طلبات المنصة</h1>
          <p className="text-gray-500 mt-1">مراقبة جميع الطلبات التي تتم عبر المنصة ({orders.length} طلب).</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute right-3 top-3 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="ابحث باسم الزبون، رقم الهاتف، اسم المتجر..." 
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pr-10 p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
          <button onClick={() => setFilterStatus('ALL')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${filterStatus === 'ALL' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>الكل</button>
          <button onClick={() => setFilterStatus('PENDING')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${filterStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>قيد المراجعة</button>
          <button onClick={() => setFilterStatus('SHIPPED')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${filterStatus === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>تم الشحن</button>
          <button onClick={() => setFilterStatus('DELIVERED')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${filterStatus === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>تم التوصيل</button>
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 text-center">
          <Package size={48} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-xl font-bold">لا توجد طلبات مطابقة للبحث.</p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-right min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
                  <th className="py-4 px-6 font-bold">رقم الطلب</th>
                  <th className="py-4 px-6 font-bold">المتجر</th>
                  <th className="py-4 px-6 font-bold">الزبون</th>
                  <th className="py-4 px-6 font-bold">التاريخ</th>
                  <th className="py-4 px-6 font-bold">الحالة</th>
                  <th className="py-4 px-6 font-bold">الإجمالي (USD)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition">
                    <td className="py-4 px-6 font-mono font-bold text-gray-900">#{order.id.slice(-6).toUpperCase()}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2 font-bold text-blue-600">
                        <Store size={16} /> {order.store.name}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="font-bold text-gray-800">{order.customerName}</p>
                      <p className="text-xs text-gray-500 font-mono">{order.customerPhone}</p>
                    </td>
                    <td className="py-4 px-6 text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('ar-EG')}
                    </td>
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : order.status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
                        {order.status === 'PENDING' ? <><Clock size={14}/> قيد المراجعة</> : order.status === 'SHIPPED' ? <><Truck size={14}/> تم الشحن</> : <><CheckCircle size={14}/> تم التوصيل</>}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-black text-green-600">${(order.total / usdRate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
