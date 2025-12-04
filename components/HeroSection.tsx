import React from 'react';
import { NewsItem } from '../types';
import { Clock } from 'lucide-react';

interface HeroSectionProps {
  news: NewsItem[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({ news }) => {
  if (!news || news.length === 0) return null;

  const mainStory = news[0];

  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg group">
      <div className="aspect-w-16 aspect-h-9 md:aspect-h-7 lg:h-[500px]">
        <img 
          src={mainStory.image} 
          alt={mainStory.headline} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      </div>

      <div className="absolute bottom-0 left-0 p-6 md:p-8 w-full md:w-3/4 text-white">
        <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded mb-3">
          முக்கிய செய்தி
        </span>
        <h2 className="text-2xl md:text-4xl font-extrabold leading-tight mb-4 drop-shadow-md">
          {mainStory.headline}
        </h2>
        <p className="text-gray-200 text-base md:text-lg mb-4 line-clamp-3 hidden md:block">
          {mainStory.summary}
        </p>
        
        <div className="flex items-center justify-between md:justify-start gap-6 border-t border-white/20 pt-4">
            <span className="text-sm text-gray-300 font-medium">
                {mainStory.source}
            </span>
            <span className="text-sm text-gray-300 flex items-center gap-1">
                <Clock size={16} /> {mainStory.timeAgo}
            </span>
            <button className="bg-white text-red-700 hover:bg-gray-100 px-4 py-2 rounded font-bold text-sm transition-colors">
                மேலும் படிக்க
            </button>
        </div>
      </div>
    </div>
  );
};