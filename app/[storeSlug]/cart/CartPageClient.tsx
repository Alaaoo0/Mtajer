'use client';
import { useCart } from '@/components/shared/CartContext';
import { Trash2, ArrowRight, ShieldCheck, Banknote, CreditCard } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import SuccessModal from '@/components/shared/SuccessModal';

export default function CartPageClient({ storeSlug, primaryColor, paymentDetails, shippingRates, storePhone, initialCustomer }: { storeSlug: string, primaryColor: string, paymentDetails: string, shippingRates: string, storePhone: string, initialCustomer: any }) {
  const { cart, removeFromCart, total, clearCart } = useCart();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ 
    name: initialCustomer?.name || '', 
    phone: initialCustomer?.phone || '', 
    address: '', 
    city: '' 
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [shippingCost, setShippingCost] = useState(0);
  const [cities, setCities] = useState<{name: string, price: number}[]>([]);

  useEffect(() => {
    if (shippingRates) {
      const parsed = shippingRates.split('\n').map(line => {
        const [name, price] = line.split(':');
        return { name: name?.trim(), price: Number(price?.trim()) || 0 };
      }).filter(c => c.name);
      setCities(parsed);
    }
  }, [shippingRates]);

  const handleCityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const cityName = e.target.value;
    setFormData({...formData, city: cityName});
    const selectedCity = cities.find(c => c.name === cityName);
    setShippingCost(selectedCity ? selectedCity.price : 0);
  };

  const finalTotal = total + shippingCost;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    if (!formData.name || !formData.phone || !formData.address || (cities.length > 0 && !formData.city)) {
      setError('الرجاء إدخال بيانات الشحن كاملة');
      return;
    }
    setError('');
    setIsLoading(true);
    
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ storeSlug, items: cart, total: finalTotal, customer: formData, paymentMethod, shippingCost })
      });

      if (res.ok) {
        clearCart();
        setShowSuccess(true);
      } else {
        const data = await res.json();
        throw new Error(data.error || 'حدث خطأ');
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const sendWhatsApp = () => {
    const orderDetails = cart.map(item => `- ${item.name} (${item.quantity})`).join('\n');
    const message = `مرحباً، طلب جديد من ${storeSlug}:\nالاسم: ${formData.name}\nالهاتف: ${formData.phone}\nالمدينة: ${formData.city}\nالعنوان: ${formData.address}\nالطلبات:\n${orderDetails}\nالإجمالي: ${finalTotal.toLocaleString()} ل.ل`;
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${storePhone}?text=${encoded}`, '_blank');
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-6 md:py-12 font-sans" dir="rtl">
        <div className="container mx-auto px-3 md:px-4 max-w-5xl">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 md:mb-8">سلة المشتريات</h1>
          
          {cart.length === 0 ? (
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm text-center">
              <p className="text-gray-500 text-lg md:text-xl mb-6">السلة فاضية!</p>
              <Link href={`/${storeSlug}`} style={{ backgroundColor: primaryColor }} className="text-white px-6 md:px-8 py-2 md:py-3 rounded-lg font-bold hover:opacity-90 transition inline-flex items-center gap-2 text-sm md:text-base">
                <ArrowRight size={20} /> تصفح المنتجات
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              
              <div className="md:col-span-2 space-y-4 md:space-y-6">
                <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 border-b pb-3 md:pb-4">المنتجات</h3>
                  <div className="space-y-3 md:space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 md:gap-4 border-b pb-3 md:pb-4 last:border-0 last:pb-0">
                        <img src={item.image} alt={item.name} className="w-16 h-16 md:w-20 md:h-20 object-cover rounded-lg" />
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-800 text-sm md:text-base">{item.name} {item.variantName && <span className="text-xs text-gray-500 block">({item.variantName})</span>}</h4>
                          <p className="font-bold text-sm md:text-base" style={{ color: primaryColor }}>{item.price.toLocaleString()} ل.ل</p>
                          <p className="text-xs md:text-sm text-gray-500">الكمية: {item.quantity}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-1.5 md:p-2 rounded-lg transition">
                          <Trash2 size={18} className="md:w-5 md:h-5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 border-b pb-3 md:pb-4">بيانات الشحن</h3>
                  {error && <p className="text-red-500 font-bold mb-4 bg-red-50 p-2 rounded text-sm">{error}</p>}
                  <div className="space-y-3 md:space-y-4">
                    <input type="text" placeholder="الاسم الكامل" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2.5 md:p-3 border border-gray-200 rounded-lg outline-none focus:border-gray-400 text-sm md:text-base" />
                    <input type="text" placeholder="رقم الهاتف" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2.5 md:p-3 border border-gray-200 rounded-lg outline-none focus:border-gray-400 text-sm md:text-base" />
                    
                    {cities.length > 0 && (
                      <select value={formData.city} onChange={handleCityChange} className="w-full p-2.5 md:p-3 border border-gray-200 rounded-lg outline-none focus:border-gray-400 bg-white text-sm md:text-base" required>
                        <option value="">اختر المدينة...</option>
                        {cities.map(c => (
                          <option key={c.name} value={c.name}>{c.name} (شحن: {c.price.toLocaleString()} ل.ل)</option>
                        ))}
                      </select>
                    )}

                    <textarea placeholder="العنوان بالتفصيل" required rows={2} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-2.5 md:p-3 border border-gray-200 rounded-lg outline-none focus:border-gray-400 text-sm md:text-base"></textarea>
                  </div>
                </div>

                <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm">
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 border-b pb-3 md:pb-4">طريقة الدفع</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                    <label className={`border-2 rounded-xl p-3 md:p-4 cursor-pointer flex items-center gap-3 transition ${paymentMethod === 'COD' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                      <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-4 h-4 text-blue-600" />
                      <Banknote className="text-green-600" size={20} />
                      <div><span className="font-bold block text-gray-800 text-sm md:text-base">الدفع عند الاستلام</span></div>
                    </label>
                    <label className={`border-2 rounded-xl p-3 md:p-4 cursor-pointer flex flex-col gap-2 transition ${paymentMethod === 'BANK_TRANSFER' ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
                      <div className="flex items-center gap-3">
                        <input type="radio" name="payment" value="BANK_TRANSFER" checked={paymentMethod === 'BANK_TRANSFER'} onChange={() => setPaymentMethod('BANK_TRANSFER')} className="w-4 h-4 text-blue-600" />
                        <CreditCard className="text-blue-600" size={20} />
                        <div><span className="font-bold block text-gray-800 text-sm md:text-base">حوالة بنكية / Whish</span></div>
                      </div>
                      {paymentMethod === 'BANK_TRANSFER' && paymentDetails && (
                        <div className="mt-2 bg-white p-2 md:p-3 rounded-lg border border-blue-100 text-xs md:text-sm font-mono text-gray-700 whitespace-pre-wrap">{paymentDetails}</div>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm h-fit">
                <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3 md:mb-4 border-b pb-3 md:pb-4">ملخص الطلب</h3>
                
                <div className="flex justify-between mb-3 md:mb-4 text-sm md:text-base text-gray-600">
                  <span>المجموع الفرعي</span>
                  <span>{total.toLocaleString()} ل.ل</span>
                </div>
                <div className="flex justify-between mb-3 md:mb-4 text-sm md:text-base text-gray-600">
                  <span>الشحن</span>
                  <span>{shippingCost > 0 ? `${shippingCost.toLocaleString()} ل.ل` : 'يحدد حسب المدينة'}</span>
                </div>
                <div className="flex justify-between font-extrabold text-lg md:text-xl text-gray-900 mb-4 md:mb-6 border-t pt-3 md:pt-4">
                  <span>الإجمالي</span>
                  <span>{finalTotal.toLocaleString()} ل.ل</span>
                </div>
                <button onClick={handleCheckout} disabled={isLoading} style={{ backgroundColor: primaryColor }} className="w-full text-white py-3 md:py-4 rounded-xl font-bold text-sm md:text-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-lg">
                  {isLoading ? 'جاري إتمام الطلب...' : <><ShieldCheck size={20} /> تأكيد الطلب</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <SuccessModal isOpen={showSuccess} onClose={() => setShowSuccess(false)} storeSlug={storeSlug} primaryColor={primaryColor} onWhatsApp={sendWhatsApp} />
    </>
  );
}
