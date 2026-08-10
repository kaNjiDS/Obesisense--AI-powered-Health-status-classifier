import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HiArrowRight } from 'react-icons/hi';
import VideoEmbed from '../components/VideoEmbed';
import SectionHeader from '../components/SectionHeader';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'activity', label: 'Activity' },
  { id: 'lifestyle', label: 'Lifestyle' },
  { id: 'mindset', label: 'Mindset' },
];

const allTips = [
  {
    category: 'nutrition',
    title: 'Build a balanced plate',
    body: 'A simple rule that works for most people: half the plate vegetables or fruit, a quarter protein, a quarter whole grains. This keeps meals filling without overloading calories.',
    points: [
      'Prefer non-starchy vegetables (leafy greens, broccoli, peppers)',
      'Choose whole grains over refined white rice or bread when possible',
      'Keep protein portions about the size of your palm',
    ],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'nutrition',
    title: 'Drink more water, fewer sugary drinks',
    body: 'Sweet drinks add a lot of calories without making you feel full. Swapping even one soda a day for water or unsweetened tea can make a noticeable difference over months.',
    points: [
      'Aim for roughly 2–3 liters of fluid per day',
      'Start the morning with a glass of water',
      'Carry a bottle so you do not have to think about it',
    ],
    image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'nutrition',
    title: 'Smarter snacks',
    body: 'Snacking is fine if it is planned. Pairing protein or fiber with something small stops the mid-afternoon crash that leads to biscuits and chips.',
    points: [
      'Yogurt with fruit, apple with a few nuts, or whole-grain toast with egg',
      'Keep tempting packaged snacks out of easy reach at home',
      'Check if you are thirsty before you open a snack',
    ],
    image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'activity',
    title: 'Walk most days',
    body: 'You do not need a gym membership to move more. Brisk walking is one of the most realistic habits to stick with, especially if you build it into your commute or evening routine.',
    points: [
      'Target around 30 minutes on most days of the week',
      'Use stairs when it is practical',
      'Stand and stretch once an hour if you sit for work',
    ],
    image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'activity',
    title: 'Mix strength and cardio',
    body: 'Cardio helps heart health and calorie burn. Strength work helps keep muscle while you lose fat. Both matter for long-term weight management.',
    points: [
      'Two or three short strength sessions per week is enough to start',
      'About 150 minutes of moderate cardio weekly is a solid target',
      'If you have joint pain or medical conditions, ask a doctor before starting',
    ],
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'lifestyle',
    title: 'Protect your sleep',
    body: 'Short or irregular sleep is linked with higher appetite and weight gain. Fixing sleep is often easier than fighting cravings all day.',
    points: [
      'Aim for 7–9 hours most nights',
      'Keep a similar bedtime even on weekends when you can',
      'Dim screens in the last half hour before bed',
    ],
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'lifestyle',
    title: 'Cut mindless screen time',
    body: 'Long evenings on the phone or TV often come with extra snacking and less movement. Setting a soft limit helps more than people expect.',
    points: [
      'Avoid eating while scrolling or watching shows',
      'Use a focus mode during meals',
      'Replace one scroll session with a short walk',
    ],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'mindset',
    title: 'Aim for steady, not extreme',
    body: 'Crash diets tend to rebound. A realistic pace for many people is roughly 0.5–1 kg per week when weight loss is needed, with room for normal life.',
    points: [
      'Focus on habits you can keep for months, not days',
      'Track something useful - energy, clothes fit, or weekly average weight',
      'Expect plateaus; they are normal, not failure',
    ],
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'mindset',
    title: 'Eat with attention',
    body: 'Distracted eating makes it easy to finish a plate without noticing fullness. Slowing down a little is a low-effort way to reduce overeating.',
    points: [
      'Put the phone away during meals when you can',
      'Chew properly and pause between bites',
      'Stop at comfortable fullness, not stuffed',
    ],
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=800&q=80',
  },
  {
    category: 'lifestyle',
    title: 'When to get professional help',
    body: 'This site is educational. Some situations need a doctor, dietitian, or other clinician rather than self-guided tips alone.',
    points: [
      'BMI in the obesity range, or rapid unexplained weight change',
      'Symptoms such as breathlessness, chest pain, or severe fatigue',
      'History of disordered eating - do not start aggressive restriction alone',
    ],
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
  },
];

function Tips() {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? allTips : allTips.filter((t) => t.category === active);

  return (
    <div className="animate-fade-in bg-slate-50">
      <section className="bg-teal-800 text-white py-12 md:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Health Tips</h1>
          <p className="text-teal-100 text-lg max-w-2xl mx-auto">
            Practical habits for food, movement, sleep and mindset. Use these alongside your
            assessment - not as a replacement for medical advice.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-4">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`px-4 py-2 rounded-full text-[15px] font-semibold transition-all ${
                active === c.id
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-300 hover:text-teal-700'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {filtered.map((tip) => (
            <article
              key={tip.title}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="h-44 overflow-hidden">
                <img
                  src={tip.image}
                  alt=""
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs font-semibold uppercase tracking-wide text-teal-600 mb-1.5">
                  {tip.category}
                </p>
                <h2 className="text-xl font-bold text-slate-800 mb-2">{tip.title}</h2>
                <p className="text-[15px] text-slate-600 leading-relaxed mb-4">{tip.body}</p>
                <ul className="space-y-2 mt-auto">
                  {tip.points.map((p) => (
                    <li key={p} className="flex gap-2 text-[15px] text-slate-700">
                      <span className="text-teal-500 font-bold flex-shrink-0">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white border-t border-slate-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title="Watch and learn"
            subtitle="Short videos on obesity causes and everyday nutrition."
          />
          <div className="grid md:grid-cols-2 gap-8">
            <VideoEmbed
              videoId="W8FQTDjp0uE"
              title="Understanding causes of obesity"
              caption="Understanding causes of obesity"
            />
            <VideoEmbed
              videoId="c06dTj0v0sM"
              title="Nutrition for a Healthy Life"
              caption="Nutrition for a Healthy Life"
            />
          </div>
        </div>
      </section>

      <section className="text-center py-12 px-4">
        <p className="text-slate-500 mb-4 text-lg">Want a result based on your own answers?</p>
        <Link
          to="/predict"
          className="inline-flex items-center gap-2 bg-teal-600 text-white px-7 py-3 rounded-full text-base font-semibold hover:bg-teal-700 transition-all"
        >
          Start Assessment <HiArrowRight />
        </Link>
      </section>
    </div>
  );
}

export default Tips;