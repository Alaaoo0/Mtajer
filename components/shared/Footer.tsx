export function Footer({ storeName }: { storeName: string }) {
  return (
    <footer className="bg-gray-900 text-white p-10 text-center mt-12" dir="rtl">
      <h2 className="text-2xl font-bold mb-4">{storeName}</h2>
      <p className="text-gray-400">© 2026 {storeName}. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
