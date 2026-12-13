'use client';
import { useCart } from '@/components/shared/CartContext';
import { Trash2, ArrowRight, ShieldCheck, Banknote, CreditCard, Tag, X, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import SuccessModal from '@/components/shared/SuccessModal';
import toast from 'react-hot-toast';

export default function CartPageClient({ storeSlug, primaryColor, paymentDetails, whishNumber, shippingRates, storePhone, initialCustomer }: { storeSlug: string, primaryColor: string, paymentDetails: string, whishNumber: string, shippingRates: string, storePhone: string, initialCustomer: any }) {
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

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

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

  const handleApplyCoupon = async () => {
    if (!couponCode) return;
    setIsApplyingCoupon(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, storeSlug })
      });
      const data = await res.json();
      
      if (res.ok) {
        setDiscountPercent(data.discount);
        toast.success(`تم تطبيق خصم ${data.discount}% بنجاح!`);
      } else {
        toast.error(data.error);
        setDiscountPercent(0);
      }
    } catch (e) {
      toast.error('حدث خطأ أثناء التحقق من الكوبون');
    } finally {
      setIsApplyingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
    toast.success('تم إلغاء الكوبون');
  };

  const discountAmount = (total * discountPercent) / 100;
  const finalTotal = total + shippingCost - discountAmount;

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    if (!formData.name || !formData.phone || !formData.address || (cities.length > 0 && !formData.city)) {
      setError('الرجاء إدخال بيانات الشحن كاملة (الاسم، الهاتف، المدينة، والعنوان)');
      return;
    }
    setError('');
    setIsLoading(true);
    
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          storeSlug, 
          items: cart, 
          total: finalTotal, 
          customer: formData, 
          paymentMethod, 
          shippingCost, 
          discount: discountAmount 
        })
      });

      if (res.ok) {
        clearCart();
        setShowSuccess(true);
        setTimeout(() => {
          sendWhatsApp();
        }, 1000);
      } else {
        const data = await res.json();
        throw new Error(data.error || 'حدث خطأ أثناء إتمام الطلب');
      }
    } catch (err: any) {
      setError(err.message);
      toast.error(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const sendWhatsApp = () => {
    if (!storePhone) {
      toast.error('التاجر لم يقم بإضافة رقم واتساب لاستلام الطلبات.');
      return;
    }
    const cleanPhone = storePhone.replace(/[^0-9]/g, '');
    const orderDetails = cart.map(item => `- ${item.name} ${item.variantName ? `(${item.variantName})` : ''} x${item.quantity}`).join('\n');
    
    const message = `مرحباً، طلب جديد من ${storeSlug}:\n\n👤 الاسم: ${formData.name}\n📱 الهاتف: ${formData.phone}\n📍 المدينة: ${formData.city}\n🏠 العنوان: ${formData.address}\n\n🛒 الطلبات:\n${orderDetails}\n\n💰 الإجمالي: ${finalTotal.toLocaleString()} ل.ل\n💳 طريقة الدفع: ${paymentMethod === 'COD' ? 'عند الاستلام' : 'حوالة/ويش'}`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${cleanPhone}?text=${encoded}`, '_blank');
  };

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-6 md:py-12 font-sans" dir="rtl">
        <div className="container mx-auto px-3 md:px-4 max-w-5xl">
          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-6 md:mb-8 flex items-center gap-3">
            <ShieldCheck className="text-blue-600" /> سلة المشتريات
          </h1>
          
          {cart.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl shadow-sm text-center border border-gray-100">
              <div className="w-24 h-24 bg-gray-50 text-gray-400 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingCart size={48} />
              </div>
              <p className="text-gray-500 text-xl font-bold mb-6">السلة فاضية حالياً!</p>
              <Link href={`/${storeSlug}`} style={{ backgroundColor: primaryColor }} className="text-white px-8 py-3.5 rounded-xl font-bold hover:opacity-90 transition inline-flex items-center gap-2 shadow-lg">
                <ArrowRight size={20} /> تصفح المنتجات والعودة
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              
              <div className="md:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-5 border-b pb-4 flex items-center gap-2"><ShoppingCart size={20}/> المنتجات ({cart.length})</h3>
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={`${item.id}-${item.variantId}`} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                        <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-gray-50 rounded-xl p-1 border border-gray-100" />
                        <div className="flex-1">
                          <h4 className="font-bold text-gray-900">{item.name}</h4>
                          {item.variantName && (
                            <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md mt-1 inline-block font-bold">{item.variantName}</span>
                          )}
                          <p className="font-black text-sm mt-1" style={{ color: primaryColor }}>{item.price.toLocaleString()} ل.ل</p>
                          <p className="text-xs text-gray-500 mt-1">الكمية: {item.quantity}</p>
                        </div>
                        <button onClick={() => removeFromCart(item.id, item.variantId)} className="text-red-500 hover:bg-red-50 p-2.5 rounded-xl transition">
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-5 border-b pb-4">بيانات الشحن والتوصيل</h3>
                  {error && <p className="text-red-600 font-bold mb-4 bg-red-50 p-3 rounded-xl border border-red-100 text-sm">{error}</p>}
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">الاسم الكامل</label>
                        <input type="text" placeholder="الاسم الكامل" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">رقم الهاتف</label>
                        <input type="text" placeholder="رقم الهاتف" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">المدينة / المنطقة</label>
                      {cities.length > 0 ? (
                        <select value={formData.city} onChange={handleCityChange} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 bg-white font-bold" required>
                          <option value="">-- اختر مدينتك لحساب الشحن --</option>
                          {cities.map(c => (
                            <option key={c.name} value={c.name}>{c.name} (شحن: {c.price.toLocaleString()} ل.ل)</option>
                          ))}
                        </select>
                      ) : (
                        <input type="text" placeholder="اكتب مدينتك" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">العنوان بالتفصيل (الشارع، المبنى، الطابق)</label>
                      <textarea placeholder="العنوان بالتفصيل..." required rows={2} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-3 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 resize-none"></textarea>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold mb-5 border-b pb-4">طريقة الدفع</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className={`border-2 rounded-xl p-4 cursor-pointer flex items-center gap-3 transition ${paymentMethod === 'COD' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <input type="radio" name="payment" value="COD" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} className="w-5 h-5 text-blue-600" />
                      <Banknote className="text-green-600" size={28} />
                      <div>
                        <span className="font-bold block text-gray-900">الدفع عند الاستلام</span>
                        <span className="text-xs text-gray-500">ادفع كاش للمندوب</span>
                      </div>
                    </label>
                    
                    <label className={`border-2 rounded-xl p-4 cursor-pointer flex flex-col gap-3 transition ${paymentMethod === 'BANK_TRANSFER' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className="flex items-center gap-3">
                        <input type="radio" name="payment" value="BANK_TRANSFER" checked={paymentMethod === 'BANK_TRANSFER'} onChange={() => setPaymentMethod('BANK_TRANSFER')} className="w-5 h-5 text-blue-600" />
                        <CreditCard className="text-blue-600" size={28} />
                        <div>
                          <span className="font-bold block text-gray-900">حوالة بنكية / Whish</span>
                          <span className="text-xs text-gray-500">حول المبلغ وأرسل الإيصال</span>
                        </div>
                      </div>
                      
                      {paymentMethod === 'BANK_TRANSFER' && (whishNumber || paymentDetails) && (
                        <div className="mt-2 bg-white p-3 rounded-lg border border-blue-100 text-sm font-mono text-gray-800 whitespace-pre-wrap space-y-2">
                          {whishNumber && (
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-blue-700">Whish:</span>
                              <span dir="ltr">{whishNumber}</span>
                            </div>
                          )}
                          {paymentDetails && <div>{paymentDetails}</div>}
                        </div>
                      )}
                      {paymentMethod === 'BANK_TRANSFER' && !whishNumber && !paymentDetails && (
                        <p className="text-xs text-red-500 mt-2">التاجر لم يقم بإضافة بيانات الدفع بعد.</p>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 h-fit sticky top-24">
                <h3 className="text-xl font-black text-gray-900 mb-5 border-b pb-4">ملخص الطلب</h3>
                
                <div className="mb-6">
                  <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-1"><Tag size={16}/> هل لديك كود خصم؟</label>
                  {discountPercent > 0 ? (
                    <div className="flex items-center justify-between bg-green-50 border border-green-200 p-3 rounded-xl">
                      <span className="text-green-700 font-bold text-sm">تم تطبيق خصم {discountPercent}%</span>
                      <button onClick={removeCoupon} className="text-red-500 hover:bg-red-100 p-1 rounded-md transition"><X size={16}/></button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input type="text" placeholder="أدخل الكود هنا" value={couponCode} onChange={e => setCouponCode(e.target.value.toUpperCase())} className="flex-1 p-2.5 border border-gray-200 rounded-xl outline-none text-sm uppercase" />
                      <button onClick={handleApplyCoupon} disabled={isApplyingCoupon} className="bg-gray-900 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition disabled:opacity-50">
                        {isApplyingCoupon ? '...' : 'تطبيق'}
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>المجموع الفرعي</span>
                    <span>{total.toLocaleString()} ل.ل</span>
                  </div>
                  
                  <div className="flex justify-between text-gray-600 font-medium">
                    <span>تكلفة الشحن</span>
                    <span>{shippingCost > 0 ? `${shippingCost.toLocaleString()} ل.ل` : 'يحدد حسب المدينة'}</span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex justify-between text-green-600 font-bold">
                      <span>الخصم ({discountPercent}%)</span>
                      <span>- {discountAmount.toLocaleString()} ل.ل</span>
                    </div>
                  )}
                </div>

                <div className="flex justify-between font-black text-2xl text-gray-900 mb-6 border-t border-gray-100 pt-4">
                  <span>الإجمالي</span>
                  <span>{finalTotal.toLocaleString()} <span className="text-base text-gray-500">ل.ل</span></span>
                </div>
                
                <button 
                  onClick={handleCheckout} 
                  disabled={isLoading} 
                  style={{ backgroundColor: primaryColor }} 
                  className="w-full text-white py-4 rounded-xl font-black text-lg hover:opacity-90 transition disabled:opacity-50 flex items-center justify-center gap-2 shadow-xl shadow-gray-200"
                >
                  {isLoading ? 'جاري إتمام الطلب...' : <><ShieldCheck size={24} /> تأكيد الطلب</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <SuccessModal 
        isOpen={showSuccess} 
        onClose={() => setShowSuccess(false)} 
        storeSlug={storeSlug} 
        primaryColor={primaryColor} 
        onWhatsApp={sendWhatsApp}
      />
    </>
  );
}
