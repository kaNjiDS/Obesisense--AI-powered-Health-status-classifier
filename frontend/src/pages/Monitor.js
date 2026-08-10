import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight, HiTrash, HiPlus, HiChartBar, HiScale,
  HiClock, HiCollection
} from 'react-icons/hi';
import {
  FaWalking, FaTint, FaWeight, FaRulerVertical, FaCalendarAlt,
  FaStickyNote, FaChartLine
} from 'react-icons/fa';
import VideoEmbed from '../components/VideoEmbed';

const STORAGE_KEY = 'obesisense_logs';

function calcBMI(weight, height) {
  if (!weight || !height || height <= 0) return null;
  return (weight / (height * height)).toFixed(1);
}

function bmiCategory(bmi) {
  if (bmi == null) return { label: '-', color: 'text-slate-400', bg: 'bg-slate-100' };
  const v = parseFloat(bmi);
  if (v < 18.5) return { label: 'Underweight', color: 'text-sky-700', bg: 'bg-sky-50' };
  if (v < 25) return { label: 'Normal', color: 'text-emerald-700', bg: 'bg-emerald-50' };
  if (v < 30) return { label: 'Overweight', color: 'text-amber-700', bg: 'bg-amber-50' };
  if (v < 35) return { label: 'Obesity I', color: 'text-orange-700', bg: 'bg-orange-50' };
  if (v < 40) return { label: 'Obesity II', color: 'text-rose-700', bg: 'bg-rose-50' };
  return { label: 'Obesity III', color: 'text-violet-700', bg: 'bg-violet-50' };
}

function Monitor() {
  const [logs, setLogs] = useState([]);
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    weight: '',
    height: '',
    activityMin: '',
    waterL: '',
    notes: '',
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setLogs(JSON.parse(saved));
    } catch (_) {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
  }, [logs]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.weight || !form.height) return;
    const bmi = calcBMI(parseFloat(form.weight), parseFloat(form.height));
    const entry = {
      id: Date.now(),
      date: form.date,
      weight: parseFloat(form.weight),
      height: parseFloat(form.height),
      activityMin: form.activityMin ? parseInt(form.activityMin, 10) : 0,
      waterL: form.waterL ? parseFloat(form.waterL) : 0,
      notes: form.notes || '',
      bmi,
    };
    setLogs((prev) => [entry, ...prev].slice(0, 50));
    setForm({
      date: new Date().toISOString().slice(0, 10),
      weight: '',
      height: form.height,
      activityMin: '',
      waterL: '',
      notes: '',
    });
  };

  const handleDelete = (id) => {
    setLogs((prev) => prev.filter((l) => l.id !== id));
  };

  const latest = logs[0];
  const avgBMI =
    logs.length > 0
      ? (logs.reduce((s, l) => s + parseFloat(l.bmi || 0), 0) / logs.length).toFixed(1)
      : null;
  const avgActivity =
    logs.length > 0
      ? Math.round(logs.reduce((s, l) => s + (l.activityMin || 0), 0) / logs.length)
      : 0;
  const avgWater =
    logs.length > 0
      ? (logs.reduce((s, l) => s + (l.waterL || 0), 0) / logs.length).toFixed(1)
      : 0;

  const previewBmi =
    form.weight && form.height
      ? calcBMI(parseFloat(form.weight), parseFloat(form.height))
      : null;
  const previewCat = bmiCategory(previewBmi);
  const latestCat = bmiCategory(latest?.bmi);

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="bg-gradient-to-r from-teal-800 to-emerald-700 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/15 mb-4">
            <FaChartLine className="text-2xl" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Health Monitor</h1>
          <p className="text-teal-100 text-lg max-w-xl mx-auto">
            Log weight, activity and water in your browser. Private, free, no account needed.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {/* Summary cards with icons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
              <FaWeight className="text-lg" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Latest weight</p>
              <p className="text-lg font-bold text-slate-800">{latest ? `${latest.weight} kg` : '-'}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <HiScale className="text-xl" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Latest BMI</p>
              <p className="text-lg font-bold text-slate-800">
                {latest ? latest.bmi : '-'}
                {latest && (
                  <span className={`ml-1 text-xs font-semibold ${latestCat.color}`}>{latestCat.label}</span>
                )}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
              <HiChartBar className="text-xl" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Average BMI</p>
              <p className="text-lg font-bold text-slate-800">{avgBMI || '-'}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0">
              <HiCollection className="text-xl" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Entries logged</p>
              <p className="text-lg font-bold text-slate-800">{logs.length}</p>
            </div>
          </div>
        </div>

        {/* Extra activity / water averages when data exists */}
        {logs.length > 0 && (
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                <FaWalking className="text-lg" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Avg activity / entry</p>
                <p className="text-lg font-bold text-slate-800">{avgActivity} min</p>
              </div>
            </div>
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                <FaTint className="text-lg" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Avg water / entry</p>
                <p className="text-lg font-bold text-slate-800">{avgWater} L</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                  <HiPlus className="text-lg" />
                </span>
                Add entry
              </h2>

              <div>
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                  <FaCalendarAlt className="text-teal-500 text-xs" /> Date
                </label>
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                    <FaWeight className="text-teal-500 text-xs" /> Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    step="0.1"
                    min="30"
                    max="250"
                    value={form.weight}
                    onChange={handleChange}
                    placeholder="72.5"
                    required
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                    <FaRulerVertical className="text-teal-500 text-xs" /> Height (m)
                  </label>
                  <input
                    type="number"
                    name="height"
                    step="0.01"
                    min="1.0"
                    max="2.5"
                    value={form.height}
                    onChange={handleChange}
                    placeholder="1.70"
                    required
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              {previewBmi && (
                <div className={`rounded-xl px-4 py-2.5 text-sm flex items-center gap-2 ${previewCat.bg} ${previewCat.color}`}>
                  <HiScale className="text-lg flex-shrink-0" />
                  <span>
                    BMI preview: <strong>{previewBmi}</strong> ({previewCat.label})
                  </span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                    <FaWalking className="text-teal-500 text-xs" /> Activity (min)
                  </label>
                  <input
                    type="number"
                    name="activityMin"
                    min="0"
                    max="300"
                    value={form.activityMin}
                    onChange={handleChange}
                    placeholder="30"
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                    <FaTint className="text-teal-500 text-xs" /> Water (L)
                  </label>
                  <input
                    type="number"
                    name="waterL"
                    step="0.1"
                    min="0"
                    max="10"
                    value={form.waterL}
                    onChange={handleChange}
                    placeholder="2.0"
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-sm font-medium text-slate-700 mb-1">
                  <FaStickyNote className="text-teal-500 text-xs" /> Notes (optional)
                </label>
                <input
                  type="text"
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Felt good after a walk"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-[15px] focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 text-white py-3 rounded-full font-semibold hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
              >
                <HiPlus /> Save entry
              </button>
            </form>
          </div>

          {/* History */}
          <div className="lg:col-span-3">
            <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
              <HiClock className="text-teal-600" /> History ({logs.length})
            </h2>
            {logs.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-250 p-12 text-center text-slate-400">
                <FaChartLine className="text-4xl mx-auto mb-3 opacity-40" />
                <p className="text-[15px]">No entries yet. Add your first log on the left.</p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-600 text-left">
                    <tr>
                      <th className="px-4 py-3 font-medium">Date</th>
                      <th className="px-4 py-3 font-medium">Weight</th>
                      <th className="px-4 py-3 font-medium">BMI</th>
                      <th className="px-4 py-3 font-medium">Category</th>
                      <th className="px-4 py-3 font-medium">Activity</th>
                      <th className="px-4 py-3 font-medium">Water</th>
                      <th className="px-4 py-3 font-medium" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {logs.map((l) => {
                      const cat = bmiCategory(l.bmi);
                      return (
                        <tr key={l.id} className="hover:bg-slate-50">
                          <td className="px-4 py-3 whitespace-nowrap">{l.date}</td>
                          <td className="px-4 py-3">{l.weight} kg</td>
                          <td className="px-4 py-3 font-semibold">{l.bmi}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${cat.bg} ${cat.color}`}>
                              {cat.label}
                            </span>
                          </td>
                          <td className="px-4 py-3">{l.activityMin || 0} min</td>
                          <td className="px-4 py-3">{l.waterL || 0} L</td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              onClick={() => handleDelete(l.id)}
                              className="text-slate-400 hover:text-rose-500 transition-colors"
                              title="Delete"
                            >
                              <HiTrash />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {logs.length >= 2 && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mt-5">
                <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                  <HiChartBar className="text-teal-600" /> BMI trend (recent)
                </h3>
                <div className="flex items-end gap-2 h-36">
                  {[...logs].reverse().slice(-12).map((l) => {
                    const h = Math.min(Math.max((parseFloat(l.bmi) - 15) * 4, 10), 130);
                    const cat = bmiCategory(l.bmi);
                    return (
                      <div key={l.id} className="flex-1 flex flex-col items-center gap-1 group">
                        <span className="text-[10px] text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity">
                          {l.bmi}
                        </span>
                        <div
                          className="w-full rounded-t-lg bg-gradient-to-t from-teal-600 to-emerald-400 hover:from-teal-500 hover:to-emerald-300 transition-colors"
                          style={{ height: h }}
                          title={`${l.date}: BMI ${l.bmi} (${cat.label})`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="bg-white border-t border-slate-100 py-12">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">Why tracking helps</h2>
          <p className="text-center text-slate-500 mb-6 text-[15px]">
            Short video on self-monitoring for weight management
          </p>
          <VideoEmbed
            videoId="uU97UAl40T0"
            title="Mastering self-monitoring for weight loss"
            caption="Mastering Self-Monitoring for Weight Loss Success"
          />
        </div>
      </section>

      <section className="text-center py-10 px-4">
        <p className="text-slate-500 mb-3">Want an obesity level estimate from your details?</p>
        <Link
          to="/predict"
          className="inline-flex items-center gap-2 bg-teal-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-teal-700 transition-all"
        >
          Go to Prediction <HiArrowRight />
        </Link>
      </section>
    </div>
  );
}

export default Monitor;