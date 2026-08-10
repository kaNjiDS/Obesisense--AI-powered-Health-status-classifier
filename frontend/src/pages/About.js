import React from 'react';
import { Link } from 'react-router-dom';
import {
  HiArrowRight, HiOutlineLightBulb, HiOutlineChartBar,
  HiOutlineShieldCheck, HiOutlineHeart, HiOutlineUserGroup,
  HiOutlineAcademicCap, HiOutlineGlobe
} from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaLeaf, FaRunning, FaAppleAlt } from 'react-icons/fa';
import VideoEmbed from '../components/VideoEmbed';
import logo from '../assets/logo.png';

import kanjiImg from '../assets/kanji.png';
import lihiniImg from '../assets/lihini.png';
import sandushiImg from '../assets/sandushi.png';

const team = [
  {
    name: 'Kavindu Anjana',
    role: 'Data Science, University of Colombo',
    bio: '4th year undergraduate in the Faculty of Science, Department of Statistics. Focused on data science and machine learning pipelines.',
    img: kanjiImg,
    border: 'border-teal-400',
  },
  {
    name: 'Sandushi Devanji',
    role: 'Statistics, University of Colombo',
    bio: '4th year undergraduate in the Faculty of Science, Department of Statistics. Interested in statistical modelling and health data.',
    img: sandushiImg,
    border: 'border-emerald-400',
  },
  {
    name: 'Lihini Maleesha',
    role: 'Statistics, University of Colombo',
    bio: '4th year undergraduate in the Faculty of Science, Department of Statistics. Works on applied statistics and practical health tools.',
    img: lihiniImg,
    border: 'border-cyan-400',
  },
];

const pillars = [
  {
    icon: <HiOutlineChartBar className="text-2xl" />,
    title: 'Predict',
    text: 'Answer six questions and see an estimated obesity level with confidence bars and BMI.',
    color: 'bg-teal-50 text-teal-600',
  },
  {
    icon: <HiOutlineLightBulb className="text-2xl" />,
    title: 'Health Tips',
    text: 'Browse practical notes on food, movement, sleep and mindset, with short videos.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: <HiOutlineShieldCheck className="text-2xl" />,
    title: 'Monitor',
    text: 'Log weight and activity in your browser only. No account and no server storage.',
    color: 'bg-emerald-50 text-emerald-600',
  },
];

function About() {
  return (
    <div className="bg-slate-50">
      {/* Hero with clear logo */}
      <section className="bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-700 text-white py-14 md:py-18">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-white shadow-lg mb-5 p-2">
            <img src={logo} alt="ObesiSense logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3">About ObesiSense</h1>
          <p className="text-teal-100 text-lg leading-relaxed max-w-2xl mx-auto">
            Smarter insights for a healthier you. A clear obesity-level prediction from a few
            lifestyle answers, with practical tips you can use right away.
          </p>
        </div>
      </section>

      {/* Mission strip with icons */}
      <section className="max-w-5xl mx-auto px-4 -mt-6 relative z-10">
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { icon: <FaLeaf />, label: 'Science-based', desc: 'UCI dataset + ML model' },
            { icon: <HiOutlineHeart />, label: 'Privacy first', desc: 'No data stored on servers' },
            { icon: <HiOutlineGlobe />, label: 'Free to use', desc: 'Core tools open to everyone' },
          ].map((item) => (
            <div key={item.label} className="bg-white rounded-2xl shadow-md border border-slate-100 p-4 flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <p className="font-bold text-slate-800 text-[15px]">{item.label}</p>
                <p className="text-sm text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What this project is */}
      <section className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
            <HiOutlineAcademicCap className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">What ObesiSense does</h2>
        </div>
        <div className="space-y-4 text-[16px] text-slate-600 leading-relaxed">
          <p>
            ObesiSense is a health awareness web app. You enter gender, age, height, weight,
            vegetable intake and alcohol use. A trained model estimates which of seven obesity
            categories best matches that profile.
          </p>
          <p>
            You also get BMI, confidence scores and short tips. This is for education and
            awareness only. It is not a medical diagnosis and does not replace advice from a
            doctor or dietitian.
          </p>
        </div>
      </section>

      {/* What you can do - visual cards */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">What you can do here</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {pillars.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-150 p-6 hover:shadow-md transition-shadow bg-slate-50">
                <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-lg mb-2">{item.title}</h3>
                <p className="text-[15px] text-slate-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focus areas visual row */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Built around everyday habits</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <FaAppleAlt className="text-emerald-500" />, title: 'Nutrition', text: 'Vegetables, water, balanced plates' },
            { icon: <FaRunning className="text-teal-500" />, title: 'Activity', text: 'Walking, strength, daily movement' },
            { icon: <HiOutlineHeart className="text-rose-500 text-2xl" />, title: 'Lifestyle', text: 'Sleep, screen time, routines' },
            { icon: <HiOutlineLightBulb className="text-amber-500 text-2xl" />, title: 'Mindset', text: 'Steady goals, mindful eating' },
          ].map((item) => (
            <div key={item.title} className="bg-white rounded-2xl border border-slate-200 p-5 text-center shadow-sm">
              <div className="text-3xl flex justify-center mb-2">{item.icon}</div>
              <p className="font-bold text-slate-800">{item.title}</p>
              <p className="text-sm text-slate-500 mt-1">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <HiOutlineLightBulb className="text-xl" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Why we built it</h2>
        </div>
        <p className="text-[16px] text-slate-600 leading-relaxed">
          Many health tools feel complicated or locked behind paywalls. We wanted something
          transparent, free for core use, and grounded in a real public dataset so anyone can
          explore their profile and next steps with confidence.
        </p>
      </section>

      {/* Team */}
      <section className="bg-teal-50/70 py-12">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <HiOutlineUserGroup className="text-teal-600 text-2xl" />
            <h2 className="text-2xl font-bold text-slate-800">Our team</h2>
          </div>
          <p className="text-center text-slate-500 mb-8 max-w-xl mx-auto">
            University of Colombo, Faculty of Science, Department of Statistics
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 text-center hover:shadow-md transition-shadow">
                <img
                  src={member.img}
                  alt={member.name}
                  className={`w-28 h-28 mx-auto rounded-full object-cover border-4 ${member.border} shadow mb-4`}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <h3 className="text-lg font-bold text-slate-800">{member.name}</h3>
                <p className="text-sm text-teal-700 font-medium mb-2">{member.role}</p>
                <p className="text-[14px] text-slate-500 leading-relaxed mb-4">{member.bio}</p>
                <div className="flex justify-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-teal-600 hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedin />
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-teal-600 hover:text-white transition-colors"
                    aria-label="GitHub"
                  >
                    <FaGithub />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos */}
      <section className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="text-2xl font-bold text-slate-800 mb-2 text-center">Learn more</h2>
        <p className="text-center text-slate-500 mb-8">
          Educational videos on obesity, risk factors and everyday wellness
        </p>
        <div className="grid md:grid-cols-2 gap-8">
          <VideoEmbed
            videoId="zyn8rGboNfU"
            title="Approach to obesity and weight gain"
            caption="Causes, risk factors, BMI, complications and treatment"
          />
          <VideoEmbed
            videoId="_nuDp-fded8"
            title="How to improve your overall health"
            caption="Prevention is Medicine, Wellness 101"
          />
        </div>
      </section>

      <section className="text-center pb-14 px-4">
        <h3 className="text-xl font-bold text-slate-800 mb-4">Ready to try the assessment?</h3>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/predict"
            className="inline-flex items-center gap-2 bg-teal-600 text-white px-7 py-3 rounded-full text-base font-semibold hover:bg-teal-700 transition-all"
          >
            Start Assessment <HiArrowRight />
          </Link>
          <Link
            to="/tips"
            className="inline-flex items-center gap-2 border-2 border-teal-600 text-teal-700 px-7 py-3 rounded-full text-base font-semibold hover:bg-teal-50 transition-all"
          >
            Health Tips
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;