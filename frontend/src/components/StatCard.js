import React from 'react';

function StatCard({ icon, value, label, color = 'brand' }) {
  const colorMap = {
    brand: 'from-brand-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    orange: 'from-orange-400 to-amber-500',
    purple: 'from-purple-500 to-indigo-500',
    red: 'from-red-400 to-rose-500',
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex items-center gap-4 hover:shadow-lg transition-shadow">
      <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorMap[color] || colorMap.brand} flex items-center justify-center text-white text-xl shadow-md flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
    </div>
  );
}

export default StatCard;