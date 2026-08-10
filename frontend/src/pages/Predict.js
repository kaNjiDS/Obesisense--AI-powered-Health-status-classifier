import React, { useState } from 'react';
import { FaSpinner } from 'react-icons/fa';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/* Top-importance features only: Weight, Height, FCVC, Gender, Age, CALC */
const FIELDS = [
  { name: 'Gender', label: 'Gender', type: 'select', options: ['Female', 'Male'] },
  { name: 'Age', label: 'Age (years)', type: 'number', min: 14, max: 80, step: 1, placeholder: 'e.g. 25' },
  { name: 'Height', label: 'Height (meters)', type: 'number', min: 1.0, max: 2.2, step: 0.01, placeholder: 'e.g. 1.70' },
  { name: 'Weight', label: 'Weight (kg)', type: 'number', min: 30, max: 200, step: 0.1, placeholder: 'e.g. 72.5' },
  {
    name: 'FCVC',
    label: 'Vegetable consumption (1–3)',
    type: 'slider',
    min: 1,
    max: 3,
    step: 0.1,
    labels: ['Rarely', 'Sometimes', 'Always'],
  },
  {
    name: 'CALC',
    label: 'Alcohol consumption',
    type: 'select',
    options: ['no', 'Sometimes', 'Frequently', 'Always'],
  },
];

const SEVERITY_STYLES = {
  healthy: { bg: 'bg-emerald-50', border: 'border-emerald-400', text: 'text-emerald-800', badge: 'bg-emerald-600' },
  warning: { bg: 'bg-sky-50', border: 'border-sky-400', text: 'text-sky-800', badge: 'bg-sky-600' },
  caution: { bg: 'bg-amber-50', border: 'border-amber-400', text: 'text-amber-900', badge: 'bg-amber-500' },
  alert: { bg: 'bg-rose-50', border: 'border-rose-400', text: 'text-rose-800', badge: 'bg-rose-500' },
  critical: { bg: 'bg-violet-50', border: 'border-violet-400', text: 'text-violet-800', badge: 'bg-violet-600' },
};

const INITIAL_FORM = {
  Gender: 'Female',
  Age: '',
  Height: '',
  Weight: '',
  FCVC: 2,
  CALC: 'no',
};

function ConfidenceBar({ label, value, isMax }) {
  return (
    <div className={`${isMax ? 'bg-teal-50 border border-teal-200 rounded-xl p-2.5' : 'px-1 py-1.5'}`}>
      <div className="flex justify-between text-[13px] mb-1">
        <span className={isMax ? 'font-bold text-teal-800' : 'text-slate-600'}>
          {label.replace(/_/g, ' ')}
          {isMax ? ' ✓' : ''}
        </span>
        <span className={`font-semibold tabular-nums ${isMax ? 'text-teal-800' : 'text-slate-500'}`}>
          {value}%
        </span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div
          className="h-2 rounded-full transition-all duration-700"
          style={{ width: `${Math.min(value, 100)}%`, backgroundColor: isMax ? '#0f766e' : '#94a3b8' }}
        />
      </div>
    </div>
  );
}

function ResultsPanel({ result, onReset }) {
  const info = result.health_info;
  const sev = SEVERITY_STYLES[info.severity] || SEVERITY_STYLES.healthy;

  return (
    <div className="space-y-6">
      <div className={`${sev.bg} ${sev.border} border-2 rounded-2xl p-6 md:p-8 text-center`}>
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-2">Your result</p>
        <h2 className={`text-2xl md:text-3xl font-bold ${sev.text} mb-3`}>{info.title}</h2>
        <p className="text-slate-600 text-[15px] max-w-xl mx-auto mb-5 leading-relaxed">{info.description}</p>
        <div className="flex justify-center gap-3 flex-wrap">
          <span className={`${sev.badge} text-white px-4 py-1.5 rounded-full text-sm font-semibold`}>
            Confidence: {result.confidence}%
          </span>
          <span className="bg-slate-700 text-white px-4 py-1.5 rounded-full text-sm font-semibold">
            BMI: {result.bmi}
          </span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-lg font-bold text-slate-800 mb-3">Prediction confidence</h3>
          <div className="space-y-1">
            {Object.entries(result.probabilities)
              .sort(([, a], [, b]) => b - a)
              .map(([cls, prob]) => (
                <ConfidenceBar key={cls} label={cls} value={prob} isMax={cls === result.prediction} />
              ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
          <h3 className="text-lg font-bold text-slate-800 mb-3">What you can do</h3>
          <ol className="space-y-2.5 list-decimal list-inside">
            {info.tips.map((tip, i) => (
              <li key={i} className="text-[15px] text-slate-700 leading-relaxed pl-1">
                {tip}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
        <h3 className="text-lg font-bold text-slate-800 mb-3">Food ideas for this category</h3>
        <div className="flex flex-wrap gap-2">
          {info.foods.map((food) => (
            <span
              key={food}
              className="bg-teal-50 text-teal-800 border border-teal-100 rounded-full px-3.5 py-1.5 text-sm font-medium"
            >
              {food}
            </span>
          ))}
        </div>
      </div>

      

      <div className="text-center pb-4">
        <button
          onClick={onReset}
          className="bg-teal-600 text-white px-8 py-3 rounded-full text-base font-semibold shadow-md hover:bg-teal-700 transition-all"
        >
          New assessment
        </button>
      </div>
    </div>
  );
}

function Predict() {
  const [formData, setFormData] = useState({ ...INITIAL_FORM });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async () => {
    if (!formData.Age || !formData.Height || !formData.Weight) {
      setError('Please fill in Age, Height, and Weight.');
      return;
    }
    const age = Number(formData.Age);
    const height = Number(formData.Height);
    const weight = Number(formData.Weight);
    if (age < 14 || age > 80) {
      setError('Age must be between 14 and 80.');
      return;
    }
    if (height < 1.0 || height > 2.2) {
      setError('Height must be between 1.0 and 2.2 meters.');
      return;
    }
    if (weight < 30 || weight > 200) {
      setError('Weight must be between 30 and 200 kg.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setResult(data);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setError(data.error || 'Prediction failed. Please try again.');
      }
    } catch (err) {
      setError('Cannot connect to the server. Make sure the Flask backend is running on port 5000.');
    }
    setLoading(false);
  };

  const handleReset = () => {
    setResult(null);
    setFormData({ ...INITIAL_FORM });
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      {!result && (
        <section className="bg-teal-800 text-white py-10">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Health assessment</h1>
            <p className="text-teal-100 text-lg">
              We use six key personal and lifestyle factors to assess your obesity level.
            </p>
          </div>
        </section>
      )}

      <div className={`mx-auto px-4 sm:px-6 py-10 ${result ? 'max-w-4xl' : 'max-w-xl'}`}>
        {result ? (
          <ResultsPanel result={result} onReset={handleReset} />
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <p className="text-slate-500 text-[15px] mb-6 text-center">
              Based on the strongest factors in our model. Takes under a minute.
            </p>

            <div className="space-y-5">
              {FIELDS.map((field) => (
                <div key={field.name}>
                  {field.type === 'select' ? (
                    <div>
                      <label className="block text-[15px] font-medium text-slate-700 mb-1.5">
                        {field.label}
                      </label>
                      <select
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-3.5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-white text-slate-800 text-[15px]"
                      >
                        {field.options.map((o) => (
                          <option key={o} value={o}>
                            {o.replace(/_/g, ' ')}
                          </option>
                        ))}
                      </select>
                    </div>
                  ) : field.type === 'slider' ? (
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="text-[15px] font-medium text-slate-700">{field.label}</label>
                        <span className="text-[15px] font-bold text-teal-700 tabular-nums bg-teal-50 px-2 py-0.5 rounded-md">
                          {Number(formData[field.name]).toFixed(1)}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, parseFloat(e.target.value))}
                        className="w-full h-2.5 bg-slate-200 rounded-full appearance-none cursor-pointer accent-teal-600"
                      />
                      <div className="flex justify-between text-xs text-slate-400 mt-1.5">
                        {field.labels.map((l) => (
                          <span key={l}>{l}</span>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-[15px] font-medium text-slate-700 mb-1.5">
                        {field.label}
                      </label>
                      <input
                        type="number"
                        min={field.min}
                        max={field.max}
                        step={field.step}
                        placeholder={field.placeholder}
                        value={formData[field.name]}
                        onChange={(e) => handleChange(field.name, e.target.value)}
                        className="w-full px-3.5 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent text-slate-800 text-[15px]"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {error && (
              <div className="mt-5 bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 rounded-xl text-[15px] text-center">
                {error}
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full text-lg font-bold shadow-md transition-all
                ${
                  loading
                    ? 'bg-slate-400 cursor-not-allowed text-white'
                    : 'bg-teal-600 text-white hover:bg-teal-700 hover:shadow-lg'
                }`}
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin" /> Analyzing…
                </>
              ) : (
                'Get my result'
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Predict;