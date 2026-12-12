'use client';
import { CheckCircle, X, MessageCircle } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SuccessModal({ isOpen, onClose, storeSlug, primaryColor, onWhatsApp }: { isOpen: boolean, onClose: () => void, storeSlug: string, primaryColor: string, onWhatsApp?: () => void }) {
  const router = useRouter();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center transform transition-all animate-in zoom-in-95 duration-300" dir="rtl">
        
        <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition">
          <X size={20} />
        </button>

        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle size={56} strokeWidth={2.5} />
        </div>

        <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">fuck yeah! تم الطلب!</h2>
        <p className="text-gray-500 mb-8 leading-relaxed text-lg">تم استلام طلبك بنجاح، والتاجر رح يتواصل معك قريباً جداً لتأكيد التوصيل.</p>

        <div className="flex flex-col gap-3">
          {onWhatsApp && (
            <button 
              onClick={onWhatsApp} 
              className="w-full bg-[#25D366] text-white py-3.5 rounded-xl font-bold text-lg hover:bg-[#1ebd5a] transition shadow-lg shadow-green-200 flex items-center justify-center gap-2"
            >
              <MessageCircle size={22} /> إرسال تفاصيل الطلب على واتساب
            </button>
          )}
          
          <button 
            onClick={() => {
              onClose();
              router.push(`/${storeSlug}`);
            }} 
            style={{ backgroundColor: primaryColor }}
            className="w-full text-white py-3.5 rounded-xl font-bold text-lg hover:opacity-90 transition"
          >
            العودة للمتجر
          </button>
        </div>
      </div>
    </div>
  );
}
