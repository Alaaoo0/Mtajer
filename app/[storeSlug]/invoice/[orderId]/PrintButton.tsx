'use client';
import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button 
      onClick={() => window.print()} 
      className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition flex items-center gap-2 shadow-lg"
    >
      <Printer size={20} /> طباعة الفاتورة
    </button>
  );
}
