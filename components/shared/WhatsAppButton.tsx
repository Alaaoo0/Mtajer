'use client';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton({ phone }: { phone: string }) {
  if (!phone) return null;

  // تنظيف الرقم من أي رموز أو مسافات
  const cleanPhone = phone.replace(/[^0-9]/g, '');

  return (
    <a 
      href={`https://wa.me/${cleanPhone}`} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-3xl transition-all duration-300 flex items-center justify-center group"
      title="تواصل معنا عبر واتساب"
    >
      <MessageCircle size={32} />
      <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        تواصل معنا عبر واتساب
      </span>
    </a>
  );
}
