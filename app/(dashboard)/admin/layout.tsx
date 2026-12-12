import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from './AdminSidebar';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = (await cookies()).get('session')?.value;
  
  if (!session) redirect('/login');
  
  const payload = await decrypt(session);

  if (payload.role !== 'ADMIN') {
    redirect('/dashboard');
  }

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans" dir="rtl">
      <AdminSidebar />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
}
