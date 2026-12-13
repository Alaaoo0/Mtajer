'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Package, ShoppingCart, Settings, ExternalLink, BarChart2, Tag, LayoutTemplate, Layers, UserCircle, Users, LogOut } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function Sidebar({ store, pendingOrdersCount }: { store: any, pendingOrdersCount: number }) {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'الرئيسية', icon: <Package size={20} /> },
    { href: '/dashboard/orders', label: 'الطلبات', icon: <ShoppingCart size={20} />, badge: pendingOrdersCount },
    { href: '/dashboard/customers', label: 'الزبائن', icon: <Users size={20} /> },
    { href: '/dashboard/sections', label: 'أقسام الصفحة', icon: <Layers size={20} /> },
    { href: '/dashboard/templates', label: 'تصميم المتجر', icon: <LayoutTemplate size={20} /> },
    { href: '/dashboard/coupons', label: 'الخصومات', icon: <Tag size={20} /> },
    { href: '/dashboard/analytics', label: 'التحليلات', icon: <BarChart2 size={20} /> },
    { href: '/dashboard/profile', label: 'الملف الشخصي', icon: <UserCircle size={20} /> },
    { href: '/dashboard/settings', label: 'الإعدادات', icon: <Settings size={20} /> },
  ];

  return (
    <aside className="w-full md:w-64 bg-slate-900 text-white p-4 md:p-6 flex flex-col gap-2 shadow-2xl z-10">
      <div className="hidden md:flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/50">M</div>
        <h1 className="text-xl font-black tracking-wider truncate">{store.name}</h1>
      </div>
      
      <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 scrollbar-hide">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.href}
              href={link.href} 
              className={`flex-shrink-0 flex items-center justify-between p-3 rounded-xl font-bold transition-all duration-300 ${
                isActive ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-900/50 scale-[1.02]' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2 md:gap-3">
                {link.icon} <span className="hidden md:inline text-sm md:text-base">{link.label}</span>
              </div>
              {link.badge && link.badge > 0 ? (
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full md:ml-2 animate-pulse">{link.badge}</span>
              ) : null}
            </Link>
          );
        })}
        
        <Link href={`/${store.slug}`} target="_blank" className="flex-shrink-0 flex items-center gap-2 p-3 rounded-xl font-bold text-green-400 bg-slate-800 hover:bg-slate-700 transition md:hidden">
          <ExternalLink size={20} /> <span className="text-sm">زيارة المتجر</span>
        </Link>
        
        <div className="flex-shrink-0 flex items-center justify-center p-1 md:hidden">
          <LogoutButton />
        </div>
      </div>
      
      <div className="hidden md:flex mt-auto pt-6 flex-col gap-2 border-t border-slate-800">
        <Link href={`/${store.slug}`} target="_blank" className="flex items-center justify-center gap-2 p-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition shadow-md">
          <ExternalLink size={18} /> زيارة المتجر
        </Link>
        <LogoutButton />
      </div>
    </aside>
  );
}
