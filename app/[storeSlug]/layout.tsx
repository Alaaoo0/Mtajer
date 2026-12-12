import { CartProvider } from '@/components/shared/CartContext';
import { WishlistProvider } from '@/components/shared/WishlistContext';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { Toaster } from 'react-hot-toast';
import { db } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ storeSlug: string }> }): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = await db.store.findUnique({ where: { slug: storeSlug } });
  
  if (!store) return { title: 'المتجر غير موجود' };

  return {
    title: `${store.name} | متاجر`,
    description: store.description || 'تسوق الآن أفضل المنتجات بأسعار تنافسية.',
    openGraph: {
      title: store.name,
      description: store.description || 'تسوق الآن أفضل المنتجات بأسعار تنافسية.',
      images: store.logo ? [{ url: store.logo }] : [],
    },
  };
}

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
        <div className="min-h-screen flex flex-col font-sans bg-[#f8fafc]">
          <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: 'inherit', fontWeight: 'bold' } }} />
          <Navbar storeName={store.name} storeSlug={storeSlug} logo={store.logo || undefined} primaryColor={store.primaryColor || undefined} />
          <main className="flex-grow">
            {children}
          </main>
          <Footer storeName={store.name} />
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}
