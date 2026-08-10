import React from 'react';

function FeatureCard({
  icon,
  title,
  description,
  accent = 'brand'
}) {
  const bgMap = {
    brand: 'bg-teal-50 text-teal-600',
    green: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-amber-50 text-amber-600',
    purple: 'bg-violet-50 text-violet-600',
    blue: 'bg-sky-50 text-sky-600',
  };

  return (
    <div className="group">
      {/* Icon */}
      <div
        className={`w-14 h-14 rounded-2xl ${
          bgMap[accent] || bgMap.brand
        } flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-slate-800 mb-2">
        {title}
      </h3>

      {/* Description */}
      <p className="text-slate-500 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default FeatureCard;