'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, User, Store, Mail, Lock, Phone } from 'lucide-react';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', storeName: '', phone: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من صيغة رقم الهاتف (يبدأ بـ + أو 00 ويحتوي على أرقام فقط)
    const phoneRegex = /^(\+|00)[0-9]{7,15}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError('الرجاء إدخال رقم هاتف صحيح مع رمز الدولة (مثال: +96176123456)');
      return;
    }

    setLoading(true);
    
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (res.ok) {
        toast.success('تم إنشاء حسابك بنجاح! يمكنك الدخول الآن.');
        router.push('/login');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans bg-white" dir="rtl">
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <Link href="/" className="text-3xl font-extrabold text-blue-600 mb-8 block">متاجر | Mtajer</Link>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">أنشئ متجرك الآن</h2>
          <p className="text-gray-500 mb-8">دقيقة واحدة تفصلك عن إطلاق متجرك الإلكتروني.</p>
          
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 font-bold text-sm text-center">{error}</div>}
          
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الاسم الكامل</label>
                <div className="relative">
                  <User className="absolute right-3 top-3.5 text-gray-400" size={18} />
                  <input type="text" required className="w-full pr-9 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="محمد أحمد" onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">اسم المتجر</label>
                <div className="relative">
                  <Store className="absolute right-3 top-3.5 text-gray-400" size={18} />
                  <input type="text" required className="w-full pr-9 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="متجر الأناقة" onChange={e => setFormData({...formData, storeName: e.target.value})} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">رقم الهاتف (مع رمز الدولة)</label>
              <div className="relative">
                <Phone className="absolute right-3 top-3.5 text-gray-400" size={18} />
                <input type="tel" required dir="ltr" className="w-full pr-9 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-left text-sm font-mono" placeholder="+961 76 123 456" onChange={e => setFormData({...formData, phone: e.target.value})} />
              </div>
              <p className="text-xs text-gray-400 mt-1">يجب أن يبدأ بـ + أو 00 (مثال: +96176123456)</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-3.5 text-gray-400" size={18} />
                <input type="email" required className="w-full pr-9 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="name@example.com" onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-3.5 text-gray-400" size={18} />
                <input type="password" required className="w-full pr-9 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm" placeholder="••••••••" onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>
            </div>
            
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2 mt-4">
              {loading ? 'جاري إنشاء الحساب...' : <><span>إنشاء الحساب</span> <ArrowRight size={20}/></>}
            </button>
          </form>
          
          <p className="text-center text-gray-500 mt-6 font-medium">لديك حساب بالفعل؟ <Link href="/login" className="text-blue-600 font-bold hover:underline">تسجيل الدخول</Link></p>
        </div>
      </div>

      <div className="hidden md:flex w-1/2 bg-blue-900 relative items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" alt="Register" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent"></div>
        <div className="relative z-10 text-center px-10">
          <ShieldCheck size={80} className="text-blue-400 mx-auto mb-6" />
          <h1 className="text-4xl font-black text-white mb-6">انضم إلينا اليوم</h1>
          <p className="text-xl text-blue-200">نوفر لك كل الأدوات التي تحتاجها لإدارة متجرك باحترافية.</p>
        </div>
      </div>
    </div>
  );
}
