'use client';
import { useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function CustomerLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const params = useParams();
  const storeSlug = params.storeSlug as string;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/customer/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, storeSlug })
      });
      if (res.ok) {
        toast.success('تم تسجيل الدخول!');
        router.push(`/${storeSlug}/account`);
      } else {
        const data = await res.json();
        toast.error(data.error);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4" dir="rtl">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md">
        <h2 className="text-3xl font-black text-center mb-6">تسجيل الدخول</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="email" placeholder="البريد الإلكتروني" required onChange={e => setEmail(e.target.value)} className="w-full pr-10 p-3 border rounded-xl" />
          </div>
          <div className="relative">
            <Lock className="absolute right-3 top-3.5 text-gray-400" size={20} />
            <input type="password" placeholder="كلمة المرور" required onChange={e => setPassword(e.target.value)} className="w-full pr-10 p-3 border rounded-xl" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition">{loading ? 'جاري...' : 'دخول'}</button>
        </form>
        <p className="text-center mt-6 text-sm">ليس لديك حساب؟ <Link href={`/${storeSlug}/register`} className="text-blue-600 font-bold">سجل الآن</Link></p>
      </div>
    </div>
  );
}
