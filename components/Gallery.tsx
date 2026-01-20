import React, { useState, useEffect } from 'react';
import { Photo } from '../types';

// Placeholder images
const DEFAULT_PHOTOS = [
  'public\\image2.jpg',
  'public\\image1.png',
  'public\\image3.png'
];

export const Gallery: React.FC = () => {
  const [photos, setPhotos] = useState<Photo[]>(
    DEFAULT_PHOTOS.map((url, i) => ({ id: `default-${i}`, url }))
  );

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newPhotos = Array.from(files).map(file => ({
        id: `local-${Date.now()}-${Math.random()}`,
        url: URL.createObjectURL(file)
      }));
      setPhotos(prev => [...newPhotos, ...prev]);
    }
  };

  // Cleanup ObjectURLs on unmount
  useEffect(() => {
    return () => {
      photos.forEach(photo => {
        if (photo.url.startsWith('blob:')) {
          URL.revokeObjectURL(photo.url);
        }
      });
    };
  }, []);

  return (
    <div className="w-full bg-white/40 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-white/60">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-700 font-sans">
         Moments ✨
        </h2>
        
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-fr">
        {photos.map((photo) => (
          <div 
            key={photo.id} 
            className="group relative aspect-[4/5] rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
          >
            <img 
              src={photo.url} 
              alt="Memory" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
};
