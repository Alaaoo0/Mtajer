import { CartProvider } from '@/components/shared/CartContext';
import { WishlistProvider } from '@/components/shared/WishlistContext';
import { Navbar } from '@/components/shared/Navbar';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ where: { slug: storeSlug } });
  
  if (!store) notFound();

  return (
    <WishlistProvider storeSlug={storeSlug}>
      <CartProvider storeSlug={storeSlug}>
        <div className="min-h-screen flex flex-col font-sans">
          <Navbar storeName={store.name} storeSlug={storeSlug} logo={store.logo} primaryColor={store.primaryColor} />
          <main className="flex-grow">
            {children}
          </main>
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}
