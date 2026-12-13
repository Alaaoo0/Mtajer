import { CartProvider } from '@/components/shared/CartContext';
import { WishlistProvider } from '@/components/shared/WishlistContext';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';
import { Toaster } from 'react-hot-toast';
import WhatsAppButton from '@/components/shared/WhatsAppButton';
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
  const store = await db.store.findUnique({ 
    where: { slug: storeSlug },
    include: { owner: true }
  });
  
  if (!store) notFound();

  return (
    <WishlistProvider storeSlug={storeSlug}>
      <CartProvider storeSlug={storeSlug}>
        <div className="min-h-screen flex flex-col w-full max-w-[100vw] overflow-x-hidden font-sans bg-[#f8fafc]">
          <Toaster position="bottom-center" toastOptions={{ style: { fontFamily: 'inherit', fontWeight: 'bold' } }} />
          <Navbar storeName={store.name} storeSlug={storeSlug} logo={store.logo || undefined} primaryColor={store.primaryColor || undefined} />
          <main className="flex-grow w-full">
            {children}
          </main>
          <Footer storeName={store.name} />
          <WhatsAppButton phone={store.whatsappNumber || store.owner.phone || ''} />
        </div>
      </CartProvider>
    </WishlistProvider>
  );
}
