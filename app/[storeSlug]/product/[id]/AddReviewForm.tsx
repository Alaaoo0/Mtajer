'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star } from 'lucide-react';

export default function AddReviewForm({ productId }: { productId: string }) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, name, rating, comment })
    });
    if (res.ok) {
      setName(''); setComment(''); setRating(5);
      router.refresh();
    }
    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
      <h3 className="text-xl font-bold mb-4">أضف تقييمك</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="اسمك" required value={name} onChange={e => setName(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" />
        
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">التقييم</label>
          <div className="flex gap-1 text-yellow-400 cursor-pointer">
            {[1, 2, 3, 4, 5].map((star) => (
              <button type="button" key={star} onClick={() => setRating(star)}>
                <Star size={24} fill={star <= rating ? "currentColor" : "none"} className={star <= rating ? "text-yellow-400" : "text-gray-300"} />
              </button>
            ))}
          </div>
        </div>

        <textarea placeholder="تعليقك..." required rows={3} value={comment} onChange={e => setComment(e.target.value)} className="w-full p-3 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"></textarea>
        
        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition disabled:opacity-50">
          {loading ? 'جاري الإرسال...' : 'إرسال التقييم'}
        </button>
      </form>
    </div>
  );
}
