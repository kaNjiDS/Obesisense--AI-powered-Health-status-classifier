from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import pandas as pd
import numpy as np

app = Flask(__name__)
CORS(app)

# Load model bundle
with open('best_model.pkl', 'rb') as f:
    bundle = pickle.load(f)

model = bundle['model']
label_encoder = bundle['label_encoder']
feature_names = bundle['feature_names']
classes = bundle['classes']

# Health tips per obesity level
HEALTH_TIPS = {
    'Insufficient_Weight': {
        'emoji': '⚠️',
        'severity': 'warning',
        'color': '#3498db',
        'title': 'Insufficient Weight',
        'description': 'Your predicted weight category suggests you may be underweight. Building a balanced nutrition plan can help you reach a healthier range.',
        'tips': [
            'Increase calorie intake with nutrient-dense foods like nuts, avocados, and whole grains',
            'Eat 5-6 smaller meals throughout the day instead of 3 large ones',
            'Include protein-rich foods at every meal to support muscle growth',
            'Consider strength training exercises to build lean muscle mass',
            'Track your daily calorie intake to ensure you are meeting your nutritional needs',
            'Consult a nutritionist for a personalized meal plan',
        ],
        'foods': ['Nuts & nut butters', 'Whole grain bread', 'Avocados', 'Lean meats', 'Eggs', 'Smoothies with protein'],
    },
    'Normal_Weight': {
        'emoji': '✅',
        'severity': 'healthy',
        'color': '#2ecc71',
        'title': 'Normal Weight',
        'description': 'Great news! Your predicted weight category falls within the healthy range. Maintaining your current lifestyle habits will help you stay here.',
        'tips': [
            'Continue your balanced diet and regular physical activity',
            'Aim for at least 150 minutes of moderate exercise per week',
            'Stay hydrated with 2-3 liters of water daily',
            'Get 7-9 hours of quality sleep each night',
            'Monitor your weight periodically to catch changes early',
            'Include a variety of fruits and vegetables in every meal',
        ],
        'foods': ['Fresh fruits', 'Leafy greens', 'Lean protein', 'Whole grains', 'Low-fat dairy', 'Legumes'],
    },
    'Overweight_Level_I': {
        'emoji': '📊',
        'severity': 'caution',
        'color': '#f1c40f',
        'title': 'Overweight Level I',
        'description': 'Your predicted category indicates you are slightly above the normal weight range. Small lifestyle adjustments can make a meaningful difference.',
        'tips': [
            'Reduce portion sizes gradually rather than skipping meals',
            'Replace sugary drinks with water or herbal teas',
            'Walk for at least 30 minutes daily',
            'Limit processed and fast food consumption',
            'Keep a food diary to identify high-calorie habits',
            'Choose stairs over elevators whenever possible',
        ],
        'foods': ['Grilled chicken', 'Brown rice', 'Steamed vegetables', 'Greek yogurt', 'Berries', 'Green tea'],
    },
    'Overweight_Level_II': {
        'emoji': '📊',
        'severity': 'caution',
        'color': '#e67e22',
        'title': 'Overweight Level II',
        'description': 'Your predicted category suggests you are moderately above the normal weight range. A structured approach to diet and exercise is recommended.',
        'tips': [
            'Set a realistic goal of losing 0.5-1 kg per week',
            'Include at least 45 minutes of exercise 5 days a week',
            'Reduce refined carbohydrates and increase fiber intake',
            'Practice mindful eating and avoid distractions during meals',
            'Plan your meals ahead to avoid impulsive food choices',
            'Consider working with a healthcare professional for guidance',
        ],
        'foods': ['Quinoa', 'Fish (salmon, tuna)', 'Broccoli & spinach', 'Lentils', 'Oatmeal', 'Almonds'],
    },
    'Obesity_Type_I': {
        'emoji': '🔴',
        'severity': 'alert',
        'color': '#e74c3c',
        'title': 'Obesity Type I',
        'description': 'Your predicted category falls in the obesity range. Taking proactive steps toward a healthier lifestyle is strongly recommended.',
        'tips': [
            'Consult a healthcare provider for a comprehensive health assessment',
            'Start with low-impact exercises like swimming or cycling',
            'Reduce daily calorie intake by 500 calories for gradual weight loss',
            'Eliminate sugary snacks and replace with fruits or nuts',
            'Increase vegetable intake to fill half your plate at each meal',
            'Set small, achievable milestones rather than one large goal',
        ],
        'foods': ['Vegetable soups', 'Grilled fish', 'Mixed salads', 'Sweet potatoes', 'Chickpeas', 'Fresh fruit'],
    },
    'Obesity_Type_II': {
        'emoji': '🔴',
        'severity': 'alert',
        'color': '#c0392b',
        'title': 'Obesity Type II',
        'description': 'Your predicted category indicates a significant health concern. Professional medical guidance alongside lifestyle changes is highly recommended.',
        'tips': [
            'Seek medical advice before starting any new exercise program',
            'Focus on whole, unprocessed foods and home-cooked meals',
            'Gradually increase physical activity starting with 15-20 minute walks',
            'Monitor blood pressure, blood sugar, and cholesterol regularly',
            'Join a support group or work with a dietitian for accountability',
            'Avoid crash diets and focus on sustainable lifestyle changes',
        ],
        'foods': ['Lean proteins', 'Non-starchy vegetables', 'Whole grains', 'Water-rich fruits', 'Legumes', 'Herbs & spices'],
    },
    'Obesity_Type_III': {
        'emoji': '🚨',
        'severity': 'critical',
        'color': '#8e44ad',
        'title': 'Obesity Type III',
        'description': 'Your predicted category suggests severe obesity. Immediate consultation with healthcare professionals is strongly advised for a comprehensive treatment plan.',
        'tips': [
            'Schedule an appointment with your doctor as soon as possible',
            'A multidisciplinary approach (doctor, dietitian, psychologist) works best',
            'Begin with very gentle movement and gradually increase duration',
            'Focus on eating whole foods and eliminating processed items',
            'Address emotional eating patterns with professional support',
            'Remember that every small step toward better health matters',
        ],
        'foods': ['Steamed vegetables', 'Lean poultry', 'Whole grain porridge', 'Clear soups', 'Fresh salads', 'Herbal infusions'],
    },
}


@app.route('/api/predict', methods=['POST'])
def predict():
    try:
        data = request.json

        # ── FIX: use .get() with defaults for fields the frontend doesn't send ──
        # The simplified frontend only sends: Gender, Age, Height, Weight, FCVC, CALC
        # All other fields get sensible neutral/median defaults so the model
        # still receives a complete 16-feature row.

        gender_raw     = data.get('Gender', 'Female')
        age            = float(data.get('Age', 25))
        height         = float(data.get('Height', 1.70))
        weight         = float(data.get('Weight', 70))
        fcvc           = float(data.get('FCVC', 2.0))
        calc_raw       = data.get('CALC', 'no')

        # Fields NOT on the form — use neutral/most-common defaults
        family_history = data.get('family_history', 'yes')
        favc_raw       = data.get('FAVC', 'yes')
        ncp            = float(data.get('NCP', 3.0))
        caec_raw       = data.get('CAEC', 'Sometimes')
        smoke_raw      = data.get('SMOKE', 'no')
        ch2o           = float(data.get('CH2O', 2.0))
        scc_raw        = data.get('SCC', 'no')
        faf            = float(data.get('FAF', 1.0))
        tue            = float(data.get('TUE', 0.5))
        mtrans         = data.get('MTRANS', 'Public_Transportation')

        # Build dataframe
        df = pd.DataFrame([{
            'Gender': gender_raw,
            'Age': age,
            'Height': height,
            'Weight': weight,
            'family_history_with_overweight': family_history,
            'FAVC': favc_raw,
            'FCVC': fcvc,
            'NCP': ncp,
            'CAEC': caec_raw,
            'SMOKE': smoke_raw,
            'CH2O': ch2o,
            'SCC': scc_raw,
            'FAF': faf,
            'TUE': tue,
            'CALC': calc_raw,
            'MTRANS': mtrans,
        }])

        # Encode binary categoricals
        df['Gender'] = df['Gender'].map({'Female': 0, 'Male': 1})
        df['family_history_with_overweight'] = df['family_history_with_overweight'].map({'no': 0, 'yes': 1})
        df['FAVC'] = df['FAVC'].map({'no': 0, 'yes': 1})
        df['SMOKE'] = df['SMOKE'].map({'no': 0, 'yes': 1})
        df['SCC'] = df['SCC'].map({'no': 0, 'yes': 1})

        # Encode ordinal
        df['CAEC'] = df['CAEC'].map({'no': 0, 'Sometimes': 1, 'Frequently': 2, 'Always': 3})
        df['CALC'] = df['CALC'].map({'no': 0, 'Sometimes': 1, 'Frequently': 2, 'Always': 3})

        # One-hot encode MTRANS
        df = pd.get_dummies(df, columns=['MTRANS'], drop_first=False)

        # Align columns to match training feature order
        for col in feature_names:
            if col not in df.columns:
                df[col] = 0
        df = df[feature_names]

        # Predict
        prediction = model.predict(df.values)[0]
        probabilities = model.predict_proba(df.values)[0]

        predicted_class = classes[prediction]
        tips_data = HEALTH_TIPS.get(predicted_class, HEALTH_TIPS['Normal_Weight'])

        # Build confidence for all classes
        class_probs = {}
        for i, cls in enumerate(classes):
            class_probs[cls] = round(float(probabilities[i]) * 100, 2)

        # Calculate BMI for display
        bmi = round(weight / (height ** 2), 1)

        return jsonify({
            'success': True,
            'prediction': predicted_class,
            'confidence': round(float(max(probabilities)) * 100, 1),
            'bmi': bmi,
            'probabilities': class_probs,
            'health_info': tips_data,
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400


@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'ok', 'model': 'XGBoost', 'classes': classes})


if __name__ == '__main__':
    app.run(debug=True, port=5000)