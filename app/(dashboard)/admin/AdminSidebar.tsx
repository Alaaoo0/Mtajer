'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Store, CreditCard, ArrowLeftRight, Users, ShoppingCart, ShieldCheck, FileText, Settings, LogOut } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function AdminSidebar() {
  const pathname = usePathname();

  const links = [
    { href: '/admin', label: 'نظرة عامة', icon: <LayoutDashboard size={20} /> },
    { href: '/admin/orders', label: 'إدارة الطلبات', icon: <ShoppingCart size={20} /> },
    { href: '/admin/stores', label: 'إدارة المتاجر', icon: <Store size={20} /> },
    { href: '/admin/payments', label: 'الاشتراكات', icon: <CreditCard size={20} /> },
    { href: '/admin/users', label: 'إدارة التجار', icon: <Users size={20} /> },
    { href: '/admin/blog', label: 'المدونة (SEO)', icon: <FileText size={20} /> },
    { href: '/admin/settings', label: 'الإعدادات', icon: <Settings size={20} /> },
    { href: '/admin/profile', label: 'الملف الشخصي', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white p-4 md:p-6 flex flex-col gap-2 shadow-2xl z-20">
      <div className="hidden md:flex items-center gap-3 mb-6 px-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/50">M</div>
        <h1 className="text-xl font-black tracking-wider">Mtajer | الإدارة</h1>
      </div>
      
      {/* قائمة الروابط (شريط أفقي على الموبايل، عمودي على الكمبيوتر) */}
      <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-hide">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href}
              href={link.href} 
              className={`flex-shrink-0 flex items-center gap-2 md:gap-3 p-3 rounded-xl font-bold transition-all duration-300 ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {link.icon} <span className="hidden md:inline text-sm md:text-base">{link.label}</span>
            </Link>
          );
        })}
        {/* زر تسجيل الخروج للموبايل */}
        <div className="flex-shrink-0 md:hidden flex items-center justify-center p-3 text-red-400 hover:bg-slate-800 rounded-xl transition-all">
          <LogoutButton />
        </div>
      </div>

      <div className="hidden md:flex mt-auto flex-col gap-2 border-t border-slate-800 pt-4">
        <Link href="/" className="flex items-center gap-3 p-3.5 text-slate-400 hover:bg-slate-800 hover:text-white rounded-xl font-bold transition-all">
          <ArrowLeftRight size={20} /> العودة للمنصة
        </Link>
        <LogoutButton />
      </div>
    </aside>
  );
}
