import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  HiOutlineChartBar, HiOutlineLightBulb, HiOutlineShieldCheck,
  HiOutlineUserGroup, HiArrowRight, HiCheckCircle
} from 'react-icons/hi';
import {
  FaAppleAlt, FaRunning, FaTint, FaBed
} from 'react-icons/fa';
import FeatureCard from '../components/FeatureCard';
import VideoEmbed from '../components/VideoEmbed';
import SectionHeader from '../components/SectionHeader';
import logo from '../assets/logo.png';

const slides = [
  {
    title: 'Know Your Health Risk',
    subtitle: 'Quick obesity level prediction from a few key details',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=1600&q=80',
    overlay: 'from-teal-900/85 via-teal-800/80 to-emerald-900/75',
  },
  {
    title: 'Personalized Guidance',
    subtitle: 'Food tips and lifestyle advice matched to your result',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1600&q=80',
    overlay: 'from-emerald-900/85 via-teal-800/80 to-cyan-900/75',
  },
  {
    title: 'Track Your Progress',
    subtitle: 'Log weight, BMI and activity privately in your browser',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=80',
    overlay: 'from-slate-900/85 via-teal-900/80 to-emerald-900/75',
  },
];

const features = [
  {
    icon: <HiOutlineChartBar />,
    title: 'Smart Prediction',
    description: 'Model trained on the UCI obesity dataset using the strongest lifestyle factors.',
    accent: 'brand',
  },
  {
    icon: <HiOutlineLightBulb />,
    title: 'Personalized Tips',
    description: 'Practical health advice and food ideas tailored to your predicted category.',
    accent: 'orange',
  },
  {
    icon: <HiOutlineShieldCheck />,
    title: 'Privacy First',
    description: 'Predictions run in real time. Your answers are not stored on our servers.',
    accent: 'green',
  },
  {
    icon: <HiOutlineUserGroup />,
    title: 'Simple Inputs',
    description: 'Gender, age, height, weight, vegetable intake and alcohol - the factors that matter most.',
    accent: 'purple',
  },
];

const levels = [
  { name: 'Insufficient Weight', color: 'bg-sky-500' },
  { name: 'Normal Weight', color: 'bg-emerald-500' },
  { name: 'Overweight I', color: 'bg-amber-400' },
  { name: 'Overweight II', color: 'bg-orange-500' },
  { name: 'Obesity Type I', color: 'bg-rose-400' },
  { name: 'Obesity Type II', color: 'bg-red-600' },
  { name: 'Obesity Type III', color: 'bg-violet-600' },
];

const quickTips = [
  { icon: <FaAppleAlt className="text-emerald-600" />, title: 'Eat Whole Foods', text: 'Fill half your plate with vegetables and fruits every meal.' },
  { icon: <FaRunning className="text-teal-600" />, title: 'Move Daily', text: 'Aim for at least 30 minutes of moderate activity most days.' },
  { icon: <FaTint className="text-sky-600" />, title: 'Stay Hydrated', text: 'Drink 2 to 3 liters of water daily and limit sugary drinks.' },
  { icon: <FaBed className="text-violet-600" />, title: 'Sleep Well', text: '7 to 9 hours of quality sleep supports healthy weight.' },
];

function Home() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, []);

  const current = slides[slide];

  return (
    <div className="animate-fade-in bg-slate-50">
      {/* Hero slideshow - no stats panel */}
      <section className="relative overflow-hidden min-h-[480px] md:min-h-[520px]">
        {slides.map((s, i) => (
          <div
            key={s.image}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              i === slide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${s.image})` }}
          />
        ))}
        <div className={`absolute inset-0 bg-gradient-to-br ${current.overlay} transition-all duration-700`} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 text-white">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-5 border border-white/20">
              <img src={logo} alt="" className="h-5 w-5 object-contain" />
              <span className="font-medium">AI Health Assessment</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-extrabold leading-tight mb-4 drop-shadow-sm">
              {current.title}
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-lg leading-relaxed">
              {current.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/predict"
                className="inline-flex items-center gap-2 bg-white text-teal-800 px-7 py-3.5 rounded-full text-base font-bold shadow-lg hover:bg-teal-50 transition-all hover:-translate-y-0.5"
              >
                Start Free Assessment <HiArrowRight className="text-lg" />
              </Link>
              <Link
                to="/tips"
                className="inline-flex items-center gap-2 border-2 border-white/60 text-white px-7 py-3.5 rounded-full text-base font-semibold hover:bg-white/10 transition-all"
              >
                Health Tips
              </Link>
            </div>

            <div className="flex gap-2 mt-8">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setSlide(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === slide ? 'w-8 bg-white' : 'w-2.5 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-20">
        <SectionHeader
          title="Why ObesiSense?"
          subtitle="Clear predictions, practical advice, and privacy focused design."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      <section className="bg-teal-50/70 py-12 border-y border-teal-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-800 mb-8">
            7 Obesity Levels We Predict
          </h2>
          <div className="flex flex-wrap justify-center gap-3">
            {levels.map((l) => (
              <div
                key={l.name}
                className="flex items-center gap-2.5 bg-white rounded-full px-4 py-2.5 shadow-sm border border-slate-100"
              >
                <span className={`w-3 h-3 rounded-full ${l.color}`} />
                <span className="text-[15px] font-medium text-slate-700">{l.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          title="Everyday Healthy Habits"
          subtitle="Small changes add up. Start with these four foundations."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {quickTips.map((t) => (
            <div
              key={t.title}
              className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 flex flex-col items-start gap-3 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="text-3xl">{t.icon}</div>
              <h3 className="text-lg font-bold text-slate-800">{t.title}</h3>
              <p className="text-[15px] text-slate-500 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link
            to="/tips"
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-700 px-6 py-3 rounded-full text-[15px] font-semibold hover:bg-teal-50 transition-all"
          >
            Explore All Health Tips <HiArrowRight />
          </Link>
        </div>
      </section>

      <section className="bg-slate-100 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionHeader
            title="Simple 3-Step Process"
            subtitle="From form to personalised advice in under a minute."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '1', title: 'Fill the Form', desc: 'Enter gender, age, height, weight, vegetable intake and alcohol use.' },
              { step: '2', title: 'Get Your Result', desc: 'The model returns your obesity category with confidence scores.' },
              { step: '3', title: 'Act on Tips', desc: 'See BMI and practical food and lifestyle recommendations.' },
            ].map((s) => (
              <div key={s.step} className="bg-white rounded-2xl shadow-md border border-slate-100 p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-teal-600 text-white flex items-center justify-center text-xl font-bold">
                  {s.step}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{s.title}</h3>
                <p className="text-[15px] text-slate-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/predict"
              className="inline-flex items-center gap-2 bg-teal-600 text-white px-8 py-3.5 rounded-full text-base font-bold shadow-lg hover:bg-teal-700 transition-all"
            >
              Try It Now <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          title="Watch: Understanding Obesity"
          subtitle="Educational video on obesity and related health topics."
        />
        <VideoEmbed
          videoId="iQUJ1HV0PWc"
          title="Understanding Obesity"
          caption="ObesiSense recommended educational video"
        />
      </section>

      <section className="bg-teal-700 text-white py-14">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">Track Your Progress</h2>
          <p className="text-teal-100 text-lg mb-6 max-w-xl mx-auto">
            Log BMI, activity and habits over time. Data stays only in your browser.
          </p>
          <Link
            to="/monitor"
            className="inline-flex items-center gap-2 bg-white text-teal-800 px-7 py-3 rounded-full text-base font-bold shadow-lg hover:bg-teal-50 transition-all"
          >
            Open Monitor <HiArrowRight />
          </Link>
        </div>
      </section>

      
    </div>
  );
}

export default Home;