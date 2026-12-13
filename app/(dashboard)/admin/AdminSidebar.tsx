'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, CreditCard, ArrowLeftRight, Users, ShoppingCart, ShieldCheck } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/admin', label: 'نظرة عامة', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/orders', label: 'إدارة الطلبات', icon: <ShoppingCart size={20} /> },
    { href: '/admin/stores', label: 'إدارة المتاجر', icon: <Store size={20} /> },
    { href: '/admin/payments', label: 'الاشتراكات والمدفوعات', icon: <CreditCard size={20} /> },
    { href: '/admin/users', label: 'إدارة التجار', icon: <Users size={20} /> },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white min-h-screen p-6 flex flex-col gap-2 shadow-2xl z-20">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/50">M</div>
        <h1 className="text-xl font-black tracking-wider">Mtajer | الإدارة</h1>
      </div>
      
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link 
            key={link.href}
            href={link.href} 
            className={`flex items-center gap-3 p-3.5 rounded-xl font-bold transition-all duration-300 ${
              isActive 
                ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/50 scale-[1.02]' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {link.icon} {link.label}
          </Link>
        );
      })}

      <Link href="/admin/profile" className="flex items-center gap-3 p-3.5 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl font-bold transition-all mt-4 border-t border-slate-800 pt-4">
        <ShieldCheck size={20} /> الملف الشخصي
      </Link>
      <Link href="/" className="flex items-center gap-3 p-3.5 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl font-bold transition-all mt-2">
        <ArrowLeftRight size={20} /> العودة للمنصة
      </Link>
      
      <div className="mt-auto">
        <LogoutButton />
      </div>
    </aside>
  );
}
