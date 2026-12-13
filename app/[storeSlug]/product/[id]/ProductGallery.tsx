'use client';
import { useState } from 'react';

export default function ProductGallery({ mainImage, images }: { mainImage: string, images: string[] }) {
  const allImages = images.length > 0 ? images : [mainImage];
  const [activeImage, setActiveImage] = useState(allImages[0]);

  return (
    <div className="flex flex-col md:flex-row-reverse gap-4">
      <div className="flex-1 bg-gray-50 rounded-3xl overflow-hidden h-[400px] md:h-[600px] border border-gray-100 shadow-sm relative group">
        <img src={activeImage} alt="Product" className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-500" />
      </div>

      {allImages.length > 1 && (
        <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto md:max-h-[600px] scrollbar-hide">
          {allImages.map((img, i) => (
            <button 
              key={i} 
              onClick={() => setActiveImage(img)} 
              className={`w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 flex-shrink-0 bg-white p-1 transition ${activeImage === img ? 'border-blue-600 shadow-md' : 'border-gray-100 hover:border-gray-300'}`}
            >
              <img src={img} alt={`Thumbnail ${i}`} className="w-full h-full object-contain rounded-xl" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
