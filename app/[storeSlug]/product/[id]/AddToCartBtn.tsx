'use client';
import { useCart } from '@/components/shared/CartContext';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AddToCartBtn({ product }: { product: any }) {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleAdd = () => {
    addToCart(product);
    router.push(`/${product.store.slug}/cart`);
  };

  return (
    <button onClick={handleAdd} className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition flex items-center justify-center gap-3 shadow-lg shadow-blue-200">
      <ShoppingCart size={24} /> أضف إلى السلة <ArrowRight size={20} />
    </button>
  );
}
