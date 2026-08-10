# ObesiSense

**Smarter Insights for a Healthier You**

ObesiSense is a full-stack web application that estimates obesity level from a small set of lifestyle inputs using a trained machine learning model. Users also get BMI, confidence scores, personalised tips, educational content, and a private browser-based health monitor.


---

## Features

- **Obesity level prediction** from 6 key inputs (Gender, Age, Height, Weight, FCVC, CALC)
- **Confidence scores** for all 7 obesity categories
- **BMI** calculated from height and weight
- **Personalised tips and food ideas** per predicted category
- **Health Tips** page with filters, images, and educational videos
- **Health Monitor** – log weight, BMI, activity and water in the browser (localStorage only)
- **About** page with team, mission, and learning videos
- Responsive UI with Tailwind CSS and React Router

---

## Tech Stack

| Layer      | Technology                                      |
|------------|--------------------------------------------------|
| Frontend   | React 18, React Router 6, Tailwind CSS, React Icons |
| Backend    | Flask, Flask-CORS, pandas, NumPy, scikit-learn, XGBoost |
| Model      | XGBoost classifier (or compatible sklearn estimator) saved as pickle |
| Data       | UCI ML Repository – Estimation of Obesity Levels Based on Eating Habits and Physical Condition |

---

## Project Structure

```
obesity-predict/
├── backend/
│   ├── app.py                 # Flask API (/api/predict, /api/health)
│   ├── requirements.txt
│   └── best_model.pkl         # Place your trained model here
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── assets/
│   │   │   ├── logo.png       # ObesiSense logo
│   │   │   ├── kanji.png      # Team photo
│   │   │   ├── lihini.png
│   │   │   └── sandushi.png
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── Footer.js
│   │   │   ├── FeatureCard.js
│   │   │   ├── StatCard.js
│   │   │   ├── TipCard.js
│   │   │   ├── VideoEmbed.js
│   │   │   ├── ProgressRing.js
│   │   │   └── SectionHeader.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Predict.js
│   │   │   ├── Tips.js
│   │   │   ├── Monitor.js
│   │   │   └── About.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── README.md
```

---

## Pages

| Route       | Page           | Description |
|-------------|----------------|-------------|
| `/`         | Home           | Hero slideshow, features, habits, 3-step process, video, monitor CTA |
| `/predict`  | Predict        | 6-field form → result, confidence bars, tips, food ideas |
| `/tips`     | Health Tips    | Filterable tip cards with images + 2 YouTube videos |
| `/monitor`  | Health Monitor | Weight/BMI/activity/water logger (localStorage) + trend chart + video |
| `/about`    | About Us       | Mission, features, team (4th year), educational videos |

---

## Prediction Inputs

The UI collects only the strongest features from feature-importance analysis:

| Field   | Description                         | Type        |
|---------|-------------------------------------|-------------|
| Gender  | Female / Male                       | Select      |
| Age     | Years (14–80)                       | Number      |
| Height  | Metres (1.0–2.2)                    | Number      |
| Weight  | Kilograms (30–200)                  | Number      |
| FCVC    | Vegetable consumption (1–3)         | Slider      |
| CALC    | Alcohol: no / Sometimes / Frequently / Always | Select |

Other features required by a full 16-feature training pipeline are filled with **safe defaults** on the backend so an existing full model still runs.

### Predicted classes

1. Insufficient_Weight  
2. Normal_Weight  
3. Overweight_Level_I  
4. Overweight_Level_II  
5. Obesity_Type_I  
6. Obesity_Type_II  
7. Obesity_Type_III  

---

## Setup

### 1. Backend

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate

pip install -r requirements.txt
```

Place your trained model file next to `app.py`:

```
backend/best_model.pkl
```

Start the API:

```bash
python app.py
```

- API base: `http://localhost:5000`  
- Health check: `GET http://localhost:5000/api/health`  
- Predict: `POST http://localhost:5000/api/predict`  

If `best_model.pkl` is missing, the API falls back to a simple **BMI-based demo** so the UI still works.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

App opens at `http://localhost:3000`.

Optional environment variable:

```bash
# frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## Team

4th year undergraduates – University of Colombo, Faculty of Science, Department of Statistics:

- **Kavindu Anjana** – Data Science  
- **Sandushi Devanji** – Statistics  
- **Lihini Maleesha** – Statistics  

---


## Disclaimer

ObesiSense is an **educational tool**. Predictions are based on a public dataset and a machine learning model. They are **not** a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider for health-related decisions.

---

## License

Academic / educational project. Dataset: UCI Machine Learning Repository.