import React from 'react';
import { NewsItem } from '../types';
import { Clock, ArrowRight } from 'lucide-react';

interface NewsCardProps {
  news: NewsItem;
  layout?: 'vertical' | 'horizontal';
  compact?: boolean;
}

export const NewsCard: React.FC<NewsCardProps> = ({ news, layout = 'vertical', compact = false }) => {
  const isHorizontal = layout === 'horizontal';

  return (
    <article className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-300 flex ${isHorizontal ? 'flex-row h-32 md:h-40' : 'flex-col'}`}>
      
      {/* Image */}
      <div className={`relative overflow-hidden ${isHorizontal ? 'w-1/3 md:w-48' : 'w-full h-48'} ${compact && !isHorizontal ? 'h-32' : ''}`}>
        <img 
          src={news.image} 
          alt={news.headline} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
        />
        {news.category && !compact && !isHorizontal && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
            {news.category}
          </span>
        )}
      </div>

      {/* Content */}
      <div className={`p-4 flex flex-col justify-between ${isHorizontal ? 'w-2/3' : 'w-full'}`}>
        <div>
          <h3 className={`font-bold text-gray-900 leading-tight mb-2 hover:text-red-700 cursor-pointer ${compact ? 'text-sm line-clamp-2' : 'text-lg line-clamp-2'}`}>
            {news.headline}
          </h3>
          
          {!compact && (
            <p className={`text-gray-600 text-sm line-clamp-2 mb-3 ${isHorizontal ? 'hidden md:block' : ''}`}>
              {news.summary}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-xs text-gray-500 font-medium">{news.source}</span>
            <div className="flex items-center text-xs text-gray-400 mt-1">
              <Clock size={12} className="mr-1" />
              {news.timeAgo}
            </div>
          </div>
          
          <button className="text-red-700 hover:text-red-900 text-xs font-bold flex items-center">
             மேலும் <ArrowRight size={12} className="ml-1" />
          </button>
        </div>
      </div>
    </article>
  );
};