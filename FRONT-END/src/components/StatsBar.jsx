import React from 'react';
import { Play, Star, Smile, Trophy } from 'lucide-react';

const StatsBar = () => {
  const stats = [
    {
      icon: Play,
      value: '100+',
      label: 'Projects',
      fillIcon: true,
    },
    {
      icon: Star,
      value: '2+',
      label: 'Years Experience',
      fillIcon: true,
    },
    {
      icon: Smile,
      value: '100%',
      label: 'Client Satisfaction',
      fillIcon: false,
    },
    {
      icon: Trophy,
      value: null,
      label: 'Creative Edits',
      fillIcon: true,
    },
  ];

  return (
    <section className="relative z-20 -mt-12 sm:-mt-14 px-6 lg:px-10">
      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.06)] border border-gray-100/80 py-7 px-6 sm:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 md:gap-y-0 md:divide-x md:divide-gray-200">
          {stats.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <div
                key={index}
                className="flex flex-col items-center justify-center text-center px-4"
              >
                {/* Orange Icon */}
                <div className="mb-2.5 flex items-center justify-center text-[#FF6B00]">
                  <IconComponent
                    size={28}
                    strokeWidth={2.5}
                    className={item.fillIcon ? 'fill-[#FF6B00] text-[#FF6B00]' : 'text-[#FF6B00]'}
                  />
                </div>

                {/* Stat Value (if present) */}
                {item.value ? (
                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-950 tracking-tight leading-tight">
                    {item.value}
                  </h3>
                ) : (
                  <div className="h-3 sm:h-4" />
                )}

                {/* Label */}
                <p className="mt-1 text-sm sm:text-[15px] font-medium text-gray-600">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;