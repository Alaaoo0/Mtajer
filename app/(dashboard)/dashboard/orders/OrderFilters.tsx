'use client';
import { useState } from 'react';
import { Search, Filter } from 'lucide-react';

export default function OrderFilters({ onFilter }: { onFilter: (status: string, query: string) => void }) {
  const [status, setStatus] = useState('ALL');
  const [query, setQuery] = useState('');

  const handleStatusChange = (newStatus: string) => {
    setStatus(newStatus);
    onFilter(newStatus, query);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    onFilter(status, e.target.value);
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex flex-col md:flex-row gap-4">
      {/* البحث */}
      <div className="relative flex-1">
        <Search className="absolute right-3 top-3 text-gray-400" size={20} />
        <input 
          type="text" 
          placeholder="ابحث باسم الزبون أو رقم الهاتف..." 
          value={query}
          onChange={handleSearch}
          className="w-full pr-10 p-2.5 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm"
        />
      </div>

      {/* الفلترة */}
      <div className="flex gap-2 overflow-x-auto pb-1 md:pb-0 scrollbar-hide">
        <button onClick={() => handleStatusChange('ALL')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${status === 'ALL' ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>الكل</button>
        <button onClick={() => handleStatusChange('PENDING')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>قيد المراجعة</button>
        <button onClick={() => handleStatusChange('SHIPPED')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${status === 'SHIPPED' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>تم الشحن</button>
        <button onClick={() => handleStatusChange('DELIVERED')} className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition ${status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>تم التوصيل</button>
      </div>
    </div>
  );
}
