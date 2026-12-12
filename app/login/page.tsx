'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      // التحقق إذا كان الرد JSON أو HTML
      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("السيرفر وقع! تأكد من ربط قاعدة البيانات في الطرفية.");
      }

      const data = await res.json();

      if (res.ok) {
        router.push(data.role === 'ADMIN' ? '/admin' : '/dashboard');
      } else {
        setError(data.error || 'بيانات الدخول غير صحيحة');
      }
    } catch (err: any) {
      setError(err.message || 'حدث خطأ غير متوقع');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50" dir="rtl">
      <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">تسجيل الدخول</h2>
        {error && <p className="text-red-500 text-center mb-4 bg-red-50 p-2 rounded">{error}</p>}
        <div className="space-y-4">
          <input type="email" placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setEmail(e.target.value)} />
          <input type="password" placeholder="كلمة المرور" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setPassword(e.target.value)} />
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">دخول</button>
        </div>
        <p className="text-center text-gray-500 mt-6">ليس لديك حساب؟ <Link href="/register" className="text-blue-600 font-bold hover:underline">سجل الآن</Link></p>
      </form>
    </div>
  );
}
