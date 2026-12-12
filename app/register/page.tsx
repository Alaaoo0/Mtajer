'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', storeName: '' });
  const [error, setError] = useState('');
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (res.ok) {
        router.push('/login');
      } else {
        const textError = await res.text();
        setError(textError);
      }
    } catch (err: any) {
      setError("السيرفر وقع تماماً! شوف الطرفية.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10" dir="rtl">
      <form onSubmit={handleRegister} className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">أنشئ حسابك</h2>
        {error && <p className="text-red-500 text-sm text-center mb-4 bg-red-50 p-3 rounded break-words" dir="ltr">{error}</p>}
        <div className="space-y-4">
          <input type="text" placeholder="الاسم الكامل" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, name: e.target.value})} />
          <input type="text" placeholder="اسم المتجر" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, storeName: e.target.value})} />
          <input type="email" placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="كلمة المرور" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, password: e.target.value})} />
          <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">إنشاء الحساب</button>
        </div>
        <p className="text-center text-gray-500 mt-6">لديك حساب بالفعل؟ <Link href="/login" className="text-blue-600 font-bold hover:underline">تسجيل الدخول</Link></p>
      </form>
    </div>
  );
}
