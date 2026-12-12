'use client';
import Link from 'next/link';
import { LayoutDashboard, Store, CreditCard, ArrowLeftRight, Users } from 'lucide-react';
import LogoutButton from '@/components/shared/LogoutButton';

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-6 flex flex-col gap-2">
      <h1 className="text-2xl font-extrabold mb-8 text-blue-400">Mtajer | الإدارة</h1>
      
      <Link href="/admin" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition">
        <LayoutDashboard size={20} /> نظرة عامة
      </Link>
      <Link href="/admin" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition">
        <Store size={20} /> إدارة المتاجر
      </Link>
      <Link href="/admin/payments" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition">
        <CreditCard size={20} /> الاشتراكات والمدفوعات
      </Link>
      <Link href="/admin/users" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition">
        <Users size={20} /> إدارة التجار
      </Link>
      <Link href="/" className="flex items-center gap-3 p-3 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg font-bold transition mt-4 border-t border-gray-700 pt-4">
        <ArrowLeftRight size={20} /> العودة للمنصة
      </Link>
      
      <div className="mt-auto">
        <LogoutButton />
      </div>
    </aside>
  );
}
