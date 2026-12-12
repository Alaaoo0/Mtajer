import { CartProvider } from '@/components/shared/CartContext';
import { WishlistProvider } from '@/components/shared/WishlistContext';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  // Await الـ params (ضروري في Next.js 15/16)
  const resolvedParams = await params;
  const store = await db.store.findUnique({ where: { slug: resolvedParams.storeSlug } });
  
  if (!store) notFound();

  return (
    <WishlistProvider storeSlug={resolvedParams.storeSlug}>
      <CartProvider storeSlug={resolvedParams.storeSlug}>
        <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
          <Navbar 
            storeName={store.name} 
            storeSlug={resolvedParams.storeSlug} 
            logo={store.logo || undefined} 
            primaryColor={store.primaryColor || undefined} 
          />
          <main className="flex-grow">
            {children}
          </main>
          <Footer storeName={store.name} />
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}
