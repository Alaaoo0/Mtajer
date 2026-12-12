'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, AlertCircle, CheckCircle } from 'lucide-react';

export default function RegisterPage() {
  const [step, setStep] = useState(1); 
  const [formData, setFormData] = useState({ name: '', email: '', password: '', storeName: '', phone: '' });
  const [otpCode, setOtpCode] = useState('');
  const [debugOtp, setDebugOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isVerifiedSuccess, setIsVerifiedSuccess] = useState(false); // حالة النجاح
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      
      if (res.ok) {
        if (data.debugOtp) setDebugOtp(data.debugOtp);
        setStep(2); 
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch('/api/auth/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: formData.email, otpCode })
      });
      const data = await res.json();
      
      if (res.ok) {
        setIsVerifiedSuccess(true);
        setTimeout(() => {
          router.push('/login');
        }, 2500); // نطيره لصفحة الدخول بعد ثانيتين
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10 font-sans" dir="rtl">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
        
        {isVerifiedSuccess ? (
          // شاشة النجاح الفخمة
          <div className="text-center py-10">
            <div className="w-24 h-24 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">تم التفعيل بنجاح!</h2>
            <p className="text-gray-500 mb-8">حسابك جاهز الآن، جاري تحويلك لصفحة الدخول...</p>
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto"></div>
          </div>
        ) : step === 1 ? (
          <>
            <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">أنشئ حسابك</h2>
            {error && <p className="text-red-500 text-center mb-4 bg-red-50 p-2 rounded text-sm">{error}</p>}
            
            <form onSubmit={handleRegister} className="space-y-4">
              <input type="text" placeholder="الاسم الكامل" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, name: e.target.value})} />
              <input type="text" placeholder="اسم المتجر" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, storeName: e.target.value})} />
              <input type="tel" placeholder="رقم الهاتف (مع رمز الدولة)" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 text-left" dir="ltr" onChange={e => setFormData({...formData, phone: e.target.value})} />
              <input type="email" placeholder="البريد الإلكتروني" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, email: e.target.value})} />
              <input type="password" placeholder="كلمة المرور" required className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" onChange={e => setFormData({...formData, password: e.target.value})} />
              
              <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50 flex justify-center items-center gap-2">
                {loading ? 'جاري إنشاء الحساب...' : <><span>إنشاء الحساب</span> <ArrowRight size={20}/></>}
              </button>
            </form>
          </>
        ) : (
          <>
            <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShieldCheck size={40} />
            </div>
            <h2 className="text-2xl font-extrabold text-center text-gray-800 mb-2">تفعيل الحساب</h2>
            
            {debugOtp && (
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-xl mb-6 text-center">
                <div className="flex justify-center items-center gap-2 text-yellow-800 mb-2">
                  <AlertCircle size={20} />
                  <span className="font-bold text-sm">كود التفعيل (للتجربة)</span>
                </div>
                <p className="text-3xl font-mono font-bold text-yellow-600 tracking-widest">{debugOtp}</p>
              </div>
            )}

            <p className="text-center text-gray-500 mb-6 text-sm">أدخل كود التفعيل المكون من 6 أرقام</p>
            
            {error && <p className="text-red-500 text-center mb-4 bg-red-50 p-2 rounded text-sm">{error}</p>}
            
            <form onSubmit={handleVerify} className="space-y-4">
              <input 
                type="text" placeholder="أدخل الكود هنا" required maxLength={6} value={otpCode}
                onChange={e => setOtpCode(e.target.value)}
                className="w-full p-4 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-green-500 text-center text-2xl font-bold tracking-widest" 
              />
              <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-3 rounded-lg font-bold hover:bg-green-700 transition disabled:opacity-50">
                {loading ? 'جاري التحقق...' : 'تفعيل الحساب'}
              </button>
              <button type="button" onClick={() => setStep(1)} className="w-full text-gray-500 text-sm mt-2 hover:underline">الرجوع للخلف</button>
            </form>
          </>
        )}

        {!isVerifiedSuccess && (
          <p className="text-center text-gray-500 mt-6 text-sm">لديك حساب بالفعل؟ <Link href="/login" className="text-blue-600 font-bold hover:underline">تسجيل الدخول</Link></p>
        )}
      </div>
    </div>
  );
}
