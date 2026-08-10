import React from 'react';
import { Link } from 'react-router-dom';
import {
  FaDatabase, FaCogs, FaBrain, FaChartBar, FaArrowRight, FaCheck
} from 'react-icons/fa';
import VideoEmbed from '../components/VideoEmbed';
import SectionHeader from '../components/SectionHeader';

const steps = [
  {
    icon: <FaDatabase className="text-3xl" />,
    title: 'Data Source',
    desc: 'We use the publicly available “Estimation of Obesity Levels Based On Eating Habits and Physical Condition” dataset from the UCI Machine Learning Repository. It contains ~2,100 records with 16 attributes covering demographics, diet, activity and transport.',
  },
  {
    icon: <FaCogs className="text-3xl" />,
    title: 'Feature Engineering',
    desc: 'Binary variables (Gender, family history, FAVC, SMOKE, SCC) are mapped to 0/1. Ordinal features (CAEC, CALC) are ordered. Transportation mode is one-hot encoded. Continuous values (Age, Height, Weight, FCVC, NCP, CH2O, FAF, TUE) are used as-is.',
  },
  {
    icon: <FaBrain className="text-3xl" />,
    title: 'XGBoost Classifier',
    desc: 'An XGBoost multi-class classifier is trained to predict one of seven obesity levels. The model typically reaches around 97% accuracy on held-out test data. The trained pipeline (model + encoders + feature list) is saved as a single pickle file.',
  },
  {
    icon: <FaChartBar className="text-3xl" />,
    title: 'Prediction & Insights',
    desc: 'When you submit the form, the backend encodes your answers exactly like the training pipeline, runs the model, and returns the predicted class, confidence, all class probabilities, calculated BMI, and curated health tips + food suggestions for that class.',
  },
];

const featuresList = [
  'Gender', 'Age', 'Height', 'Weight',
  'Family history of overweight', 'Frequent high-calorie food (FAVC)',
  'Vegetable consumption (FCVC)', 'Number of main meals (NCP)',
  'Food between meals (CAEC)', 'Smoking', 'Water intake (CH2O)',
  'Calorie monitoring (SCC)', 'Physical activity frequency (FAF)',
  'Technology use time (TUE)', 'Alcohol consumption (CALC)', 'Main transportation (MTRANS)',
];

function HowItWorks() {
  return (
    <div className="animate-fade-in">
      <section className="bg-gradient-to-r from-brand-600 to-cyan-600 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">How It Works</h1>
          <p className="text-teal-100 max-w-2xl mx-auto">
            From raw lifestyle data to a clear obesity-level prediction and personalized advice — here’s the full pipeline.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="space-y-10">
          {steps.map((s, i) => (
            <div key={s.title} className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center shadow-sm">
                {s.icon}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-sm font-bold text-brand-500">STEP {i + 1}</span>
                  <h2 className="text-xl font-bold text-gray-900">{s.title}</h2>
                </div>
                <p className="text-gray-600 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">16 Input Features</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-3">
            {featuresList.map((f) => (
              <div key={f} className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 shadow-sm border border-gray-100">
                <FaCheck className="text-brand-500 flex-shrink-0" />
                <span className="text-sm text-gray-700">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-16">
        <SectionHeader
          title="Educational Videos"
          subtitle="Learn more about obesity levels, BMI and healthy habits."
        />
        <div className="grid md:grid-cols-2 gap-8">
          <VideoEmbed
            videoId="7_zW2-0r8cE"
            title="Understanding Obesity and BMI"
            caption="Obesity classification explained"
          />
          <VideoEmbed
            videoId="R1vskiVDwl4"
            title="Tracking health metrics"
            caption="Why monitoring matters"
          />
        </div>
      </section>

      <section className="text-center pb-16">
        <Link to="/predict" className="btn-primary inline-flex items-center gap-2 text-lg">
          Run Your Prediction <FaArrowRight />
        </Link>
      </section>
    </div>
  );
}

export default HowItWorks;