import CartPageClient from './CartPageClient';

export default async function CartPage({ params }: { params: Promise<{ storeSlug: string }> }) {
  const { storeSlug } = await params;
  return <CartPageClient storeSlug={storeSlug} />;
}
