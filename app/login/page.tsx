'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Lock, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();

      if (res.ok) {
        toast.success('تم تسجيل الدخول بنجاح!');
        router.push(data.role === 'ADMIN' ? '/admin' : '/dashboard');
      } else {
        setError(data.error);
      }
    } catch (err: any) {
      setError('حدث خطأ غير متوقع');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* النصف الأيمن: الفورم */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full">
          <Link href="/" className="text-3xl font-extrabold text-blue-600 mb-10 block">متاجر | Mtajer</Link>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">أهلاً بعودتك!</h2>
          <p className="text-gray-500 mb-8">سجل دخولك لإدارة متجرك ومتابعة طلباتك.</p>
          
          {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 font-bold text-sm text-center">{error}</div>}
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-3.5 text-gray-400" size={20} />
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full pr-10 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="name@example.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-3.5 text-gray-400" size={20} />
                <input type="password" required value={password} onChange={e => setPassword(e.target.value)} className="w-full pr-10 p-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="••••••••" />
              </div>
            </div>
            
            <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200 disabled:opacity-50 flex items-center justify-center gap-2">
              {loading ? 'جاري الدخول...' : <><span>تسجيل الدخول</span> <ArrowRight size={20}/></>}
            </button>
          </form>
          
          <p className="text-center text-gray-500 mt-8 font-medium">ليس لديك حساب؟ <Link href="/register" className="text-blue-600 font-bold hover:underline">سجل الآن مجاناً</Link></p>
        </div>
      </div>

      {/* النصف الأيسر: الصورة (يختفي على الموبايل) */}
      <div className="hidden md:flex w-1/2 bg-gray-900 relative items-center justify-center overflow-hidden">
        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Login" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 text-center px-10">
          <h1 className="text-5xl font-black text-white mb-6 leading-tight">ابدأ رحلة نجاحك <br/> مع منصة متاجر</h1>
          <p className="text-xl text-gray-300">انضم لآلاف التجار الذين يبنون إمبراطورياتهم الرقمية معنا.</p>
        </div>
      </div>
    </div>
  );
}
