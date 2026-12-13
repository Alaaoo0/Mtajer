import Link from 'next/link';

export function Footer({ storeName }: { storeName: string }) {
  return (
    <footer className="bg-gray-900 text-white p-8 mt-12" dir="rtl">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-right">
          <h2 className="text-2xl font-bold mb-2">{storeName}</h2>
          <p className="text-gray-400 text-sm">© {new Date().getFullYear()} {storeName}. جميع الحقوق محفوظة.</p>
        </div>
        <div className="flex gap-6 text-sm font-bold text-gray-300">
          <Link href="/terms" className="hover:text-white transition">الشروط والأحكام</Link>
          <Link href="/privacy" className="hover:text-white transition">سياسة الخصوصية</Link>
        </div>
      </div>
    </footer>
  );
}
