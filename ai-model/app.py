"""
Flask API for AI symptom prediction
This serves the AI model as a web API for the telemedicine web app
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import pandas as pd
import os
import re
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for web app integration

# Load the trained model
def load_model():
    model_path = os.path.join('models', 'symptom_model.pkl')
    if not os.path.exists(model_path):
        return None
    with open(model_path, 'rb') as f:
        return pickle.load(f)

model = load_model()

# Symptom mapping for text input
SYMPTOM_KEYWORDS = {
    'fever': ['fever', 'temperature', 'hot', 'burning', 'बुखार'],
    'cough': ['cough', 'coughing', 'खांसी', 'खांसना'],
    'headache': ['headache', 'head pain', 'migraine', 'सिरदर्द', 'सिर में दर्द'],
    'nausea': ['nausea', 'vomiting', 'sick', 'उल्टी', 'मतली'],
    'fatigue': ['tired', 'fatigue', 'weak', 'exhausted', 'थकान', 'कमजोरी'],
    'chest_pain': ['chest pain', 'chest ache', 'छाती में दर्द'],
    'breathing': ['breathing', 'breath', 'shortness', 'सांस', 'सांस लेने में तकलीफ'],
    'stomach': ['stomach', 'belly', 'abdominal', 'पेट', 'पेट दर्द'],
    'diarrhea': ['diarrhea', 'loose', 'पेट खराब', 'दस्त'],
    'constipation': ['constipation', 'hard stool', 'कब्ज'],
    'rash': ['rash', 'skin', 'itching', 'चकत्ते', 'खुजली'],
    'joint_pain': ['joint', 'arthritis', 'जोड़ों में दर्द'],
    'dizziness': ['dizzy', 'dizziness', 'चक्कर'],
    'sleep': ['sleep', 'insomnia', 'नींद', 'अनिद्रा'],
    'appetite': ['appetite', 'hunger', 'भूख']
}

def extract_symptoms_from_text(text):
    """
    Extract symptoms from text input and convert to binary vector
    """
    symptoms = [0] * len(SYMPTOM_KEYWORDS)
    text_lower = text.lower()
    
    for i, (symptom, keywords) in enumerate(SYMPTOM_KEYWORDS.items()):
        for keyword in keywords:
            if keyword in text_lower:
                symptoms[i] = 1
                break
    
    return symptoms

def predict_disease(symptoms_text):
    """
    Predict disease based on symptoms text
    """
    if model is None:
        return {
            'error': 'Model not available',
            'probable_condition': 'Unable to predict - Model not loaded',
            'advice': 'Please consult a healthcare professional.',
            'suggested_medicines': [],
            'confidence': 0.0
        }
    
    try:
        # Extract symptoms from text
        symptoms_vector = extract_symptoms_from_text(symptoms_text)
        
        # Convert to DataFrame (assuming 4 symptoms as in the original model)
        # Pad or truncate to match model expectations
        if len(symptoms_vector) > 4:
            symptoms_vector = symptoms_vector[:4]
        else:
            symptoms_vector.extend([0] * (4 - len(symptoms_vector)))
        
        input_data = pd.DataFrame([symptoms_vector], 
                                columns=['symptom_1', 'symptom_2', 'symptom_3', 'symptom_4'])
        
        # Make prediction
        prediction = model.predict(input_data)[0]
        
        # Get prediction probabilities if available
        confidence = 0.8  # Default confidence
        if hasattr(model, 'predict_proba'):
            probabilities = model.predict_proba(input_data)[0]
            confidence = max(probabilities)
        
        # Map prediction to human-readable condition and advice
        condition_mapping = {
            'Common Cold': {
                'condition': 'Common Cold / सामान्य सर्दी',
                'advice': 'Rest, stay hydrated, and avoid cold foods. Consult a doctor if symptoms persist for more than a week.',
                'medicines': ['Paracetamol 500mg', 'Cough Syrup', 'Vitamin C']
            },
            'Fever': {
                'condition': 'Fever / बुखार',
                'advice': 'Rest, stay hydrated, and monitor temperature. Consult a doctor if fever persists for more than 3 days.',
                'medicines': ['Paracetamol 500mg', 'ORS', 'Ibuprofen']
            },
            'Headache': {
                'condition': 'Headache / सिरदर्द',
                'advice': 'Rest in a quiet, dark room. Apply cold compress. Consult a doctor if headache is severe or persistent.',
                'medicines': ['Paracetamol 500mg', 'Ibuprofen']
            },
            'Stomach Ache': {
                'condition': 'Stomach Ache / पेट दर्द',
                'advice': 'Avoid spicy foods, eat light meals. Consult a doctor if pain is severe or persistent.',
                'medicines': ['ORS', 'Antacid', 'Probiotics']
            },
            'Fatigue': {
                'condition': 'General Fatigue / सामान्य थकान',
                'advice': 'Rest, stay hydrated, and monitor symptoms. Consult a doctor if symptoms persist or worsen.',
                'medicines': ['ORS', 'Multivitamin', 'Iron supplement']
            }
        }
        
        # Get condition details
        condition_details = condition_mapping.get(prediction, {
            'condition': f'{prediction} / {prediction}',
            'advice': 'Rest, stay hydrated, and monitor symptoms. Consult a doctor if symptoms persist or worsen.',
            'medicines': ['Paracetamol 500mg', 'ORS']
        })
        
        return {
            'probable_condition': condition_details['condition'],
            'advice': condition_details['advice'],
            'suggested_medicines': condition_details['medicines'],
            'confidence': round(confidence, 2),
            'symptoms_detected': [symptom for i, symptom in enumerate(SYMPTOM_KEYWORDS.keys()) if symptoms_vector[i] == 1],
            'timestamp': datetime.now().isoformat()
        }
        
    except Exception as e:
        return {
            'error': str(e),
            'probable_condition': 'Unable to predict',
            'advice': 'Please consult a healthcare professional.',
            'suggested_medicines': [],
            'confidence': 0.0
        }

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'timestamp': datetime.now().isoformat()
    })

@app.route('/predict', methods=['POST'])
def predict():
    """
    Predict disease based on symptoms
    """
    try:
        data = request.get_json()
        
        if not data or 'symptoms' not in data:
            return jsonify({
                'error': 'Symptoms text is required',
                'probable_condition': 'Invalid input',
                'advice': 'Please provide symptoms description.',
                'suggested_medicines': [],
                'confidence': 0.0
            }), 400
        
        symptoms_text = data['symptoms']
        
        if not symptoms_text or not symptoms_text.strip():
            return jsonify({
                'error': 'Symptoms text cannot be empty',
                'probable_condition': 'No symptoms provided',
                'advice': 'Please describe your symptoms.',
                'suggested_medicines': [],
                'confidence': 0.0
            }), 400
        
        # Make prediction
        result = predict_disease(symptoms_text)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({
            'error': str(e),
            'probable_condition': 'Prediction failed',
            'advice': 'Please try again or consult a healthcare professional.',
            'suggested_medicines': [],
            'confidence': 0.0
        }), 500

@app.route('/symptoms', methods=['GET'])
def get_symptoms():
    """
    Get list of supported symptoms
    """
    return jsonify({
        'symptoms': list(SYMPTOM_KEYWORDS.keys()),
        'symptom_keywords': SYMPTOM_KEYWORDS
    })

@app.route('/model-info', methods=['GET'])
def model_info():
    """
    Get information about the loaded model
    """
    return jsonify({
        'model_loaded': model is not None,
        'model_type': type(model).__name__ if model else None,
        'features': ['symptom_1', 'symptom_2', 'symptom_3', 'symptom_4'] if model else [],
        'supported_symptoms': list(SYMPTOM_KEYWORDS.keys())
    })

if __name__ == '__main__':
    # Check if model exists
    if model is None:
        print("Warning: Model file not found. Please run train_model.py first.")
        print("The API will still work but with limited functionality.")
    
    # Run the Flask app
    app.run(host='0.0.0.0', port=5000, debug=True)
