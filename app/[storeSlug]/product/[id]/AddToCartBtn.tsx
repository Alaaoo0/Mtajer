'use client';
import { useCart } from '@/components/shared/CartContext';
import { ShoppingCart, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function AddToCartBtn({ product }: { product: any }) {
  const { addToCart } = useCart();
  const router = useRouter();
  
  // بنستخدم اللون الأساسي للمتجر
  const color = product.store.primaryColor || '#2563eb';

  const handleAdd = () => {
    addToCart(product);
    router.push(`/${product.store.slug}/cart`);
  };

  return (
    <button onClick={handleAdd} style={{ backgroundColor: color }} className="w-full text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition flex items-center justify-center gap-3 shadow-lg">
      <ShoppingCart size={24} /> أضف إلى السلة <ArrowRight size={20} />
    </button>
  );
}
