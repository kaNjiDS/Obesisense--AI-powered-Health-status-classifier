import React from 'react';

/**
 * Circular progress / BMI indicator
 */
function ProgressRing({ value, max = 100, size = 120, stroke = 10, color = '#0d9488', label, sublabel }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(value / max, 1);
  const offset = circumference * (1 - progress);

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center" style={{ width: size, height: size }}>
        <span className="text-2xl font-bold text-gray-900 rotate-0" style={{ transform: 'rotate(0deg)' }}>{value}</span>
        {label && <span className="text-xs text-gray-500">{label}</span>}
      </div>
      {sublabel && <p className="text-sm text-gray-500 mt-2 text-center">{sublabel}</p>}
    </div>
  );
}

export default ProgressRing;