import React from 'react';

const severityColors = {
  healthy: 'border-l-green-500 bg-green-50',
  caution: 'border-l-yellow-500 bg-yellow-50',
  alert: 'border-l-red-400 bg-red-50',
  info: 'border-l-brand-500 bg-brand-50',
  purple: 'border-l-purple-500 bg-purple-50',
};

function TipCard({ emoji, title, description, tips = [], severity = 'info' }) {
  return (
    <div className={`rounded-2xl border-l-4 p-5 shadow-sm ${severityColors[severity] || severityColors.info}`}>
      <div className="flex items-start gap-3 mb-3">
        <span className="text-3xl">{emoji}</span>
        <div>
          <h3 className="font-bold text-gray-900 text-lg">{title}</h3>
          {description && <p className="text-sm text-gray-600 mt-1">{description}</p>}
        </div>
      </div>
      {tips.length > 0 && (
        <ul className="space-y-2 mt-3">
          {tips.map((tip, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-700">
              <span className="text-brand-500 font-bold flex-shrink-0">{i + 1}.</span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TipCard;