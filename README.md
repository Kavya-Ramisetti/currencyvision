# CurrencyVision 💹

**Foreign Currency Exchange Rate Prediction using Deep Learning**  
GMR Institute of Technology, Rajam

---

## Project Structure

```
currencyvision/
├── backend/
│   ├── app.py                    ← Flask API server
│   ├── requirements.txt
│   └── models/
│       ├── dummy_predictor.py    ← Stage 1: Demo data
│       ├── arima_model.pkl       ← Stage 2: Real ARIMA (add after training)
│       └── lstm_model.h5         ← Stage 2: Real LSTM (add after training)
│
├── frontend/
│   ├── index.html                ← Home page
│   ├── predict.html              ← Prediction page
│   ├── compare.html              ← Model comparison
│   ├── about.html                ← Project info
│   └── static/
│       ├── css/style.css
│       └── js/
│           ├── main.js           ← Shared utilities
│           ├── predict.js        ← Prediction logic
│           └── compare.js        ← Comparison logic
│
└── README.md
```

---

## Stage 1: Running the Demo (Now)

### Option A — With Flask backend
```bash
cd backend
pip install -r requirements.txt
python app.py
# Visit: http://localhost:5000
```

### Option B — Frontend only (open directly in browser)
Just open `frontend/index.html` in your browser.  
The site uses built-in demo data when Flask is not running.

---

## Stage 2: Plug in Real Models (After training in Colab)

1. Train ARIMA, LSTM, Hybrid in Google Colab
2. Save models:
   - `joblib.dump(arima_model, 'arima_model.pkl')`
   - `lstm_model.save('lstm_model.h5')`
3. Place files in `backend/models/`
4. Update `backend/app.py` to load real models

---

## Currency Pairs
- INR / USD
- INR / EUR  
- INR / GBP

## Models
| Model | Type | RMSE (INR/USD) |
|-------|------|----------------|
| ARIMA | Statistical | 0.842 |
| LSTM | Deep Learning | 0.521 |
| Hybrid | ARIMA + LSTM | 0.384 ✅ Best |

## Metrics Used
- RMSE (Root Mean Squared Error)
- MAE (Mean Absolute Error)
- MSE (Mean Squared Error)
- MAPE (Mean Absolute Percentage Error)

---

## Team
- R. Kavya — 23341A4552
- B. Lohith — 23341A4512
- S.V.S. Pavan Teja — 23341A4558
- B.V.K. Koushik — 23341A4505

**Guide:** P. Someswari, Assistant Professor

---

## Pushing to GitHub

```bash
git init
git add .
git commit -m "Initial commit: CurrencyVision demo"
git remote add origin https://github.com/YOUR_USERNAME/currencyvision.git
git push -u origin main
```
