import { cookies } from 'next/headers';
import { decrypt } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Toaster } from 'react-hot-toast';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = (await cookies()).get('session')?.value;
  if (!session) redirect('/login');
  
  return (
    <div className="w-full max-w-[100vw] overflow-x-hidden">
      <Toaster position="bottom-center" />
      {children}
    </div>
  );
}
