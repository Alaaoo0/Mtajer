'use client';
import { useCart } from '@/components/shared/CartContext';
import { ShoppingCart, Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function AddToCartBtn({ product, variants }: { product: any, variants: any[] }) {
  const { addToCart } = useCart();
  const router = useRouter();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(variants.length > 0 ? variants[0].id : null);
  
  const color = product.store.primaryColor || '#16a34a';
  const currentVariant = variants.find(v => v.id === selectedVariant);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({ ...product, variantId: selectedVariant, variantName: currentVariant?.name });
    }
    toast.success('تمت الإضافة إلى السلة بنجاح!', {
      icon: '🛒',
      style: { borderRadius: '10px', background: '#333', color: '#fff' },
    });
    router.push(`/${product.store.slug}/cart`);
  };

  return (
    <div className="space-y-4">
      {/* اختيار المقاس */}
      {variants.length > 0 && (
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">اختر الخيار:</label>
          <div className="flex flex-wrap gap-2">
            {variants.map(v => (
              <button
                key={v.id}
                onClick={() => setSelectedVariant(v.id)}
                className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${selectedVariant === v.id ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'} ${v.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                disabled={v.stock <= 0}
              >
                {v.name} {v.stock <= 0 && '(نفذ)'}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-4 items-center">
        {/* اختيار الكمية */}
        <div className="flex items-center border-2 border-gray-200 rounded-xl bg-white h-14">
          <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="px-4 text-gray-500 hover:text-gray-900 h-full"><Minus size={18}/></button>
          <span className="w-8 text-center font-bold text-lg">{quantity}</span>
          <button onClick={() => setQuantity(q => q + 1)} className="px-4 text-gray-500 hover:text-gray-900 h-full"><Plus size={18}/></button>
        </div>

        <button onClick={handleAdd} style={{ backgroundColor: color }} className="flex-1 text-white h-14 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg flex items-center justify-center gap-3">
          <ShoppingCart size={24} /> أضف إلى السلة
        </button>
      </div>
    </div>
  );
}
