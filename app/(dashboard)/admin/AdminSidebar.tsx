'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, CreditCard, ArrowLeftRight, Users } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/admin', label: 'نظرة عامة', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/stores', label: 'إدارة المتاجر', icon: <Store size={20} /> },
    { href: '/admin/payments', label: 'الاشتراكات والمدفوعات', icon: <CreditCard size={20} /> },
    { href: '/admin/users', label: 'إدارة التجار', icon: <Users size={20} /> },
  ];

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col gap-2">
      <h1 className="text-2xl font-extrabold mb-8 text-blue-400">Mtajer | الإدارة</h1>
      
      {links.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link 
            key={link.href}
            href={link.href} 
            className={`flex items-center gap-3 p-3 rounded-lg font-bold transition ${
              isActive 
                ? 'bg-gray-800 text-white border-r-4 border-blue-500' 
                : 'text-gray-400 hover:bg-gray-800 hover:text-white'
            }`}
          >
            {link.icon} {link.label}
          </Link>
        );
      })}

      <Link href="/" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition mt-4 border-t border-gray-700 pt-4">
        <ArrowLeftRight size={20} /> العودة للمنصة
      </Link>
      
      <div className="mt-auto">
        <LogoutButton />
      </div>
    </aside>
  );
}
