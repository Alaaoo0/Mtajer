'use client';
import { CheckCircle, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SuccessModal({ isOpen, onClose, storeSlug, primaryColor }: { isOpen: boolean, onClose: () => void, storeSlug: string, primaryColor: string }) {
  const router = useRouter();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      {/* الخلفية الشفافة */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      
      {/* صندوق النافذة */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 text-center transform transition-all animate-in zoom-in-95 duration-300" dir="rtl">
        
        {/* زر الإغلاق */}
        <button onClick={onClose} className="absolute top-4 left-4 text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full transition">
          <X size={20} />
        </button>

        {/* أيقونة النجاح */}
        <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle size={56} strokeWidth={2.5} />
        </div>

        {/* النصوص */}
        <h2 className="text-3xl font-extrabold text-gray-900 mb-3 tracking-tight">fuck yeah! تم الطلب!</h2>
        <p className="text-gray-500 mb-8 leading-relaxed text-lg">تم استلام طلبك بنجاح، والتاجر رح يتواصل معك قريباً جداً لتأكيد التوصيل. شكراً لثقتك فينا!</p>

        {/* الأزرار */}
        <div className="flex flex-col gap-3">
          <button 
            onClick={() => {
              onClose();
              router.push(`/${storeSlug}`);
            }} 
            style={{ backgroundColor: primaryColor }}
            className="w-full text-white py-3.5 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg shadow-gray-200"
          >
            العودة للمتجر
          </button>
          <button 
            onClick={() => {
              onClose();
              router.push(`/${storeSlug}/success`);
            }} 
            className="w-full bg-gray-100 text-gray-700 py-3.5 rounded-xl font-bold text-lg hover:bg-gray-200 transition"
          >
            تتبع الطلب
          </button>
        </div>
      </div>
    </div>
  );
}
