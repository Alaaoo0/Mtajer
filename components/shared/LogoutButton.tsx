'use client';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function LogoutButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      // توجيه المستخدم للصفحة الرئيسية
      window.location.href = '/';
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };

  return (
    <button onClick={handleLogout} disabled={loading} className="w-full flex items-center justify-center gap-2 p-3 bg-red-50 text-red-600 rounded-lg font-bold hover:bg-red-100 transition disabled:opacity-50">
      <LogOut size={18} /> {loading ? 'جاري الخروج...' : 'تسجيل الخروج'}
    </button>
  );
}
