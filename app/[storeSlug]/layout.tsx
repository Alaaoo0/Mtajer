import { CartProvider } from '@/components/shared/CartContext';
import { WishlistProvider } from '@/components/shared/WishlistContext';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;

  return (
    <WishlistProvider storeSlug={storeSlug}>
      <CartProvider storeSlug={storeSlug}>
        {children}
      </CartProvider>
    </WishlistProvider>
  );
}
