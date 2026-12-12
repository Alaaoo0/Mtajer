import { Toaster } from 'react-hot-toast';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: 'inherit', fontWeight: 'bold' } }} />
      {children}
    </>
  );
}
