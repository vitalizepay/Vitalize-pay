import React from 'react';

interface SectionHeaderProps {
  title: string;
  color?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, color = 'red' }) => {
  const colorClasses: {[key: string]: string} = {
    red: 'border-l-red-600 text-red-700',
    blue: 'border-l-blue-600 text-blue-700',
    green: 'border-l-green-600 text-green-700',
    orange: 'border-l-orange-500 text-orange-600',
    purple: 'border-l-purple-600 text-purple-700',
    pink: 'border-l-pink-500 text-pink-600',
    teal: 'border-l-teal-500 text-teal-600',
    gray: 'border-l-gray-600 text-gray-700',
  };

  const activeClass = colorClasses[color] || colorClasses['red'];

  return (
    <div className={`flex items-center justify-between border-b border-gray-200 pb-2 mb-4`}>
      <h2 className={`text-2xl font-bold pl-3 border-l-4 ${activeClass}`}>
        {title}
      </h2>
      <a href="#" className="text-sm text-gray-500 hover:text-gray-900 hidden sm:block">
        அனைத்தையும் காண்க &rarr;
      </a>
    </div>
  );
};