'use client';
import { Download } from 'lucide-react';

export default function ExportButton() {
  const handleExport = () => {
    window.location.href = '/api/dashboard/orders/export';
  };

  return (
    <button 
      onClick={handleExport} 
      className="bg-green-600 text-white px-4 py-2 rounded-xl font-bold hover:bg-green-700 transition flex items-center gap-2 text-sm shadow-md"
    >
      <Download size={18} /> تصدير Excel
    </button>
  );
}
