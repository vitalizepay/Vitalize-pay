import React from 'react';

const PHOTOS = [
  { id: 1, src: "https://picsum.photos/800/600?random=101", alt: "சென்னை கடற்கரையில் சூரிய உதயம்" },
  { id: 2, src: "https://picsum.photos/800/600?random=102", alt: "மதுரை மீனாட்சி அம்மன் கோவில் விழா" },
  { id: 3, src: "https://picsum.photos/800/600?random=103", alt: "விவசாயிகள் அறுவடை செய்யும் காட்சி" },
  { id: 4, src: "https://picsum.photos/800/600?random=104", alt: "மெட்ரோ ரயில் பயணம்" },
  { id: 5, src: "https://picsum.photos/800/600?random=105", alt: "கோயம்பேடு சந்தை பரபரப்பு" },
  { id: 6, src: "https://picsum.photos/800/600?random=106", alt: "தமிழக மலைவாசஸ்தலம்" },
];

export const PhotoGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {PHOTOS.map((photo) => (
        <div key={photo.id} className="group relative overflow-hidden rounded-lg aspect-square cursor-pointer">
          <img 
            src={photo.src} 
            alt={photo.alt} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-end p-4">
            <p className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
              {photo.alt}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};