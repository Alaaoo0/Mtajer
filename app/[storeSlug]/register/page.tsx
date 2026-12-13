'use client';
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Lock, Phone, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerRegister() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', phone: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const storeSlug = params.storeSlug as string;

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/customer/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, storeSlug })
      });
      const data = await res.json();
      if (res.ok) {
        toast.success('تم إنشاء حسابك بنجاح! يمكنك الدخول الآن.');
        router.push(`/${storeSlug}/login`);
      } else {
        toast.error(data.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4 font-sans" dir="rtl">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-black text-center mb-2">إنشاء حساب</h2>
        <p className="text-center text-gray-500 mb-6 text-sm">أنشئ حسابك لتتمكن من تتبع طلباتك بسهولة.</p>
        
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="relative">
            <User className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="text" placeholder="الاسم الكامل" required onChange={e => setFormData({...formData, name: e.target.value})} className="w-full pr-10 p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500" />
          </div>
          <div className="relative">
            <Phone className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="tel" placeholder="رقم الهاتف" required onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full pr-10 p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 text-left" dir="ltr" />
          </div>
          <div className="relative">
            <Mail className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="email" placeholder="البريد الإلكتروني" required onChange={e => setFormData({...formData, email: e.target.value})} className="w-full pr-10 p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500" />
          </div>
          <div className="relative">
            <Lock className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="password" placeholder="كلمة المرور" required onChange={e => setFormData({...formData, password: e.target.value})} className="w-full pr-10 p-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500" />
          </div>
          
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200 flex items-center justify-center gap-2">
            {loading ? 'جاري التسجيل...' : <><span>تسجيل</span> <ArrowRight size={20}/></>}
          </button>
        </form>
        
        <p className="text-center mt-6 text-sm">لديك حساب بالفعل؟ <Link href={`/${storeSlug}/login`} className="text-blue-600 font-bold hover:underline">تسجيل الدخول</Link></p>
      </div>
    </div>
  );
}
