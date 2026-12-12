import { CartProvider } from '@/components/shared/CartContext';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ storeSlug: string }>;
}) {
  const { storeSlug } = await params;

  return (
    <CartProvider storeSlug={storeSlug}>
      {children}
    </CartProvider>
  );
}
