'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';

export default function DeleteUserBtn({ userId, name }: { userId: string, name: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`هل أنت متأكد من حذف التاجر "${name}" ومتجره نهائياً؟ هذا الإجراء لا يمكن التراجع عنه!`)) return;
    
    setLoading(true);
    const res = await fetch('/api/admin/users', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId })
    });

    if (res.ok) {
      router.refresh();
    } else {
      const data = await res.json();
      alert(data.error);
    }
    setLoading(false);
  };

  return (
    <button 
      onClick={handleDelete} 
      disabled={loading}
      className="p-2 text-red-500 bg-red-50 hover:bg-red-100 rounded-lg transition disabled:opacity-50"
      title="حذف المستخدم نهائياً"
    >
      <Trash2 size={18} />
    </button>
  );
}
