import random
import math
from datetime import datetime, timedelta

# Realistic base rates
BASE_RATES = {
    'INR/USD': 83.5,
    'INR/EUR': 90.2,
    'INR/GBP': 105.8
}

# Model characteristics (will be replaced by real models in Stage 2)
MODEL_NOISE = {
    'ARIMA': 0.3,
    'LSTM': 0.18,
    'Hybrid': 0.12
}

MODEL_METRICS = {
    'INR/USD': {
        'ARIMA':  {'rmse': 0.842, 'mae': 0.631, 'mse': 0.709, 'mape': 1.12},
        'LSTM':   {'rmse': 0.521, 'mae': 0.398, 'mse': 0.271, 'mape': 0.67},
        'Hybrid': {'rmse': 0.384, 'mae': 0.276, 'mse': 0.147, 'mape': 0.43},
    },
    'INR/EUR': {
        'ARIMA':  {'rmse': 1.021, 'mae': 0.783, 'mse': 1.042, 'mape': 1.34},
        'LSTM':   {'rmse': 0.698, 'mae': 0.512, 'mse': 0.487, 'mape': 0.89},
        'Hybrid': {'rmse': 0.502, 'mae': 0.367, 'mse': 0.252, 'mape': 0.61},
    },
    'INR/GBP': {
        'ARIMA':  {'rmse': 1.243, 'mae': 0.921, 'mse': 1.545, 'mape': 1.56},
        'LSTM':   {'rmse': 0.834, 'mae': 0.612, 'mse': 0.695, 'mape': 0.98},
        'Hybrid': {'rmse': 0.623, 'mae': 0.445, 'mse': 0.388, 'mape': 0.72},
    }
}

def generate_series(base, days, noise_level, seed=42):
    random.seed(seed)
    values = []
    current = base
    trend = random.uniform(-0.01, 0.01)
    for i in range(days):
        trend += random.uniform(-0.002, 0.002)
        trend = max(-0.05, min(0.05, trend))
        seasonal = 0.3 * math.sin(2 * math.pi * i / 30)
        noise = random.gauss(0, noise_level)
        current = current + trend + seasonal * 0.1 + noise
        values.append(round(current, 4))
    return values

def get_prediction(currency, model, days=60):
    base = BASE_RATES.get(currency, 83.5)
    noise = MODEL_NOISE.get(model, 0.2)

    # Historical (last 60 days)
    hist_dates = [(datetime.today() - timedelta(days=60-i)).strftime('%Y-%m-%d') for i in range(60)]
    actual = generate_series(base - 2, 60, 0.25, seed=10)

    # Predicted (overlapping historical + future)
    predicted_hist = generate_series(base - 2, 60, noise, seed=20)
    future = generate_series(actual[-1], days, noise, seed=30)
    future_dates = [(datetime.today() + timedelta(days=i+1)).strftime('%Y-%m-%d') for i in range(days)]

    metrics = MODEL_METRICS[currency][model]

    return {
        'currency': currency,
        'model': model,
        'historical': {
            'dates': hist_dates,
            'actual': actual,
            'predicted': predicted_hist
        },
        'forecast': {
            'dates': future_dates,
            'values': future
        },
        'metrics': metrics,
        'current_rate': round(actual[-1], 4),
        'forecast_7d': round(future[6], 4),
        'forecast_30d': round(future[min(29, days-1)], 4),
    }

def get_comparison(currency):
    result = {}
    base = BASE_RATES.get(currency, 83.5)
    hist_dates = [(datetime.today() - timedelta(days=60-i)).strftime('%Y-%m-%d') for i in range(60)]
    actual = generate_series(base - 2, 60, 0.25, seed=10)

    for model in ['ARIMA', 'LSTM', 'Hybrid']:
        noise = MODEL_NOISE[model]
        predicted = generate_series(base - 2, 60, noise, seed=20 + list(MODEL_NOISE.keys()).index(model))
        result[model] = {
            'dates': hist_dates,
            'actual': actual,
            'predicted': predicted,
            'metrics': MODEL_METRICS[currency][model]
        }
    return {'currency': currency, 'comparison': result}
