# currencyvision
# CurrencyVision: Currency Exchange Rate Forecasting using ARIMA, LSTM & Hybrid ARIMA-LSTM

## Overview

CurrencyVision is a machine learning and time-series forecasting project that predicts future exchange rates of the Indian Rupee (INR) against major foreign currencies:

- USD (United States Dollar)
- EUR (Euro)
- GBP (British Pound Sterling)

The project compares the performance of three forecasting models:

- ARIMA (Auto-Regressive Integrated Moving Average)
- LSTM (Long Short-Term Memory)
- Hybrid ARIMA-LSTM

The hybrid model combines statistical time-series forecasting with deep learning to improve prediction accuracy.

---

## Problem Statement

Foreign exchange rates are highly dynamic and influenced by economic, political, and global events. Accurate forecasting helps investors, businesses, and policymakers make informed financial decisions while reducing risk.

---

## Objectives

- Predict future INR exchange rates.
- Compare ARIMA, LSTM, and Hybrid ARIMA-LSTM models.
- Evaluate model performance using standard error metrics.
- Identify the most accurate forecasting approach.

---

## Dataset

- Source: Yahoo Finance (yfinance)
- Currency Pairs:
  - INR/USD
  - INR/EUR
  - INR/GBP
- Historical daily exchange rate data
- Time-series data preprocessing with normalization and sliding windows.

---

## Models Used

### ARIMA
- Statistical time-series forecasting model.
- Captures linear patterns.

### LSTM
- Deep learning model.
- Learns long-term dependencies and non-linear relationships.

### Hybrid ARIMA-LSTM
- Combines ARIMA predictions with LSTM residual learning.
- Captures both linear and non-linear trends.

---

## Performance Metrics

- RMSE (Root Mean Square Error)
- MAE (Mean Absolute Error)
- MAPE (Mean Absolute Percentage Error)
- MSE (Mean Squared Error)
- R² Score

---

## Technologies Used

- Python
- Pandas
- NumPy
- Matplotlib
- Scikit-learn
- TensorFlow/Keras
- Statsmodels
- yfinance

---

## Workflow

1. Collect exchange rate data.
2. Preprocess the dataset.
3. Train ARIMA model.
4. Train LSTM model.
5. Build Hybrid ARIMA-LSTM model.
6. Compare predictions.
7. Evaluate model performance.
8. Visualize actual vs predicted exchange rates.

---

## Results

The Hybrid ARIMA-LSTM model provides better forecasting performance by combining the strengths of traditional statistical methods and deep learning, resulting in more reliable exchange rate predictions.

---

## Future Improvements

- Real-time exchange rate forecasting
- Multi-currency forecasting
- Transformer-based forecasting models
- Deployment using Streamlit or Flask
- API integration for live data updates

---

## Author

**Kavya Ramisetti**

B.Tech – Artificial Intelligence & Data Science

GMR Institute of Technology
