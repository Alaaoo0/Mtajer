'use client';
import { useCart } from '@/components/shared/CartContext';
import { Trash2, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function CartPageClient({ storeSlug }: { storeSlug: string }) {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', address: '' });
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    const res = await fetch('/api/coupons/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: couponCode, storeSlug })
    });
    const data = await res.json();
    if (res.ok) {
      setDiscount(data.discount);
      setCouponMsg(`تم تطبيق خصم ${data.discount}% بنجاح!`);
    } else {
      setDiscount(0);
      setCouponMsg(data.error);
    }
  };

  const finalTotal = total - (total * (discount / 100));

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    if (!formData.name || !formData.phone || !formData.address) {
      alert('الرجاء إدخال بيانات الشحن كاملة');
      return;
    }
    setIsLoading(true);
    
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeSlug, items: cart, total: finalTotal, customer: formData })
      });

      if (res.ok) {
        alert('fuck yeah! تم استلام طلبك بنجاح، التاجر رح يتواصل معك!');
        clearCart();
        router.push(`/${storeSlug}`);
      } else {
        alert('حدث خطأ أثناء إتمام الطلب.');
      }
    } catch (e) {
      alert('السيرفر وقع!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 font-sans" dir="rtl">
      <div className="container mx-auto px-4 max-w-5xl">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">سلة المشتريات</h1>
        
        {cart.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl shadow-sm text-center">
            <p className="text-gray-500 text-xl mb-6">السلة فاضية يا boss man!</p>
            <Link href={`/${storeSlug}`} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition inline-flex items-center gap-2">
              <ArrowRight size={20} /> تصفح المنتجات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* قائمة المنتجات وبيانات الشحن */}
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-4 border-b pb-4">المنتجات</h3>
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{item.name}</h4>
                        <p className="text-blue-600 font-bold">{item.price.toLocaleString()} ل.ل</p>
                        <p className="text-sm text-gray-500">الكمية: {item.quantity}</p>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <h3 className="text-xl font-bold mb-4 border-b pb-4">بيانات الشحن</h3>
                <div className="space-y-4">
                  <input type="text" placeholder="الاسم الكامل" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                  <input type="text" placeholder="رقم الهاتف" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                  <textarea placeholder="العنوان بالتفصيل" required rows={2} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></textarea>
                </div>
              </div>
            </div>

            {/* ملخص الطلب */}
            <div className="bg-white p-6 rounded-xl shadow-sm h-fit">
              <h3 className="text-xl font-bold text-gray-800 mb-4 border-b pb-4">ملخص الطلب</h3>
              
              <div className="flex gap-2 mb-6">
                <input type="text" placeholder="كود الخصم" value={couponCode} onChange={e => setCouponCode(e.target.value)} className="flex-1 p-2 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
                <button onClick={handleApplyCoupon} className="bg-gray-800 text-white px-4 py-2 rounded-lg font-bold hover:bg-gray-900 transition">تطبيق</button>
              </div>
              {couponMsg && <p className={`text-sm font-bold mb-4 ${discount > 0 ? 'text-green-600' : 'text-red-500'}`}>{couponMsg}</p>}

              <div className="flex justify-between mb-4 text-gray-600">
                <span>المجموع الفرعي</span>
                <span>{total.toLocaleString()} ل.ل</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between mb-4 text-green-600 font-bold">
                  <span>الخصم ({discount}%)</span>
                  <span>- {(total * (discount / 100)).toLocaleString()} ل.ل</span>
                </div>
              )}
              <div className="flex justify-between mb-6 text-gray-600">
                <span>التوصيل</span>
                <span>يحدد لاحقاً</span>
              </div>
              <div className="flex justify-between font-extrabold text-xl text-gray-900 mb-6 border-t pt-4">
                <span>الإجمالي</span>
                <span>{finalTotal.toLocaleString()} ل.ل</span>
              </div>
              <button onClick={handleCheckout} disabled={isLoading} className="w-full bg-green-500 text-white py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition disabled:opacity-50 flex items-center justify-center gap-2">
                {isLoading ? 'جاري إتمام الطلب...' : <><ShieldCheck size={20} /> إتمام الطلب</>}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
