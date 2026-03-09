from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import os
import requests
from models.dummy_predictor import get_prediction, get_comparison

app = Flask(__name__, static_folder='../frontend', static_url_path='')
CORS(app)

@app.route('/')
def index():
    return send_from_directory('../frontend', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('../frontend', path)

# ===== LIVE RATES =====
@app.route('/api/live-rates', methods=['GET'])
def live_rates():
    try:
        # frankfurter.app — European Central Bank data (most accurate, closest to Google)
        pairs = {'INR/USD': 'USD', 'INR/EUR': 'EUR', 'INR/GBP': 'GBP'}
        rates = {}
        date  = 'N/A'

        for pair_name, currency in pairs.items():
            r    = requests.get(
                f'https://api.frankfurter.app/latest?from={currency}&to=INR',
                timeout=5
            )
            data = r.json()
            rates[pair_name] = round(data['rates']['INR'], 4)
            date = data.get('date', 'N/A')

        return jsonify({
            'success': True,
            'rates': rates,
            'last_updated': date,
            'source': 'European Central Bank'
        })

    except Exception as e:
        print(f'Live rates error: {e}')
        return jsonify({
            'success': False,
            'rates': {'INR/USD': 83.52, 'INR/EUR': 90.18, 'INR/GBP': 105.74},
            'last_updated': 'Unavailable',
            'source': 'Fallback'
        })

@app.route('/api/predict', methods=['GET'])
def predict():
    currency = request.args.get('currency', 'INR/USD')
    model = request.args.get('model', 'LSTM')
    days = int(request.args.get('days', 30))
    result = get_prediction(currency, model, days)
    return jsonify(result)

@app.route('/api/compare', methods=['GET'])
def compare():
    currency = request.args.get('currency', 'INR/USD')
    result = get_comparison(currency)
    return jsonify(result)

@app.route('/api/currencies', methods=['GET'])
def currencies():
    return jsonify(['INR/USD', 'INR/EUR', 'INR/GBP'])

@app.route('/api/models', methods=['GET'])
def models():
    return jsonify(['ARIMA', 'LSTM', 'Hybrid'])

if __name__ == '__main__':
    app.run(debug=True, port=5000)
