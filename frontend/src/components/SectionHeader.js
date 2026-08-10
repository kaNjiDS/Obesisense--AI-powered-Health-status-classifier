import React from 'react';

function SectionHeader({ title, subtitle, centered = true, light = false }) {
  return (
    <div className={`mb-10 ${centered ? 'text-center' : ''}`}>
      <h2 className={`text-3xl md:text-4xl font-bold mb-3 ${light ? 'text-white' : 'text-gray-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`max-w-2xl ${centered ? 'mx-auto' : ''} leading-relaxed ${light ? 'text-teal-100' : 'text-gray-500'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionHeader;