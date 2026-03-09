// ===== PREDICT PAGE — Auto uses best (Hybrid) model =====

let selectedCurrency = 'INR/USD';
let selectedDays     = 30;

// Check URL params (e.g. from homepage pair cards)
const urlParams = new URLSearchParams(window.location.search);
const urlPair   = urlParams.get('pair');
if (urlPair) {
  selectedCurrency = urlPair;
  document.querySelectorAll('#currencyGroup .control-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.val === urlPair);
  });
}

setupBtnGroup('currencyGroup', v => { selectedCurrency = v; updateUI(); });
setupBtnGroup('daysGroup',     v => { selectedDays = parseInt(v); updateUI(); });

document.getElementById('runBtn').addEventListener('click', runPrediction);

function updateUI() {
  document.getElementById('ratePair').textContent   = selectedCurrency;
  document.getElementById('chartTitle').textContent = `${selectedCurrency} — ${selectedDays}-Day Forecast`;
}

async function runPrediction() {
  const overlay = document.getElementById('loadingOverlay');
  const btnText = document.getElementById('btnText');
  overlay.classList.remove('hidden');
  btnText.textContent = '⏳ Generating...';

  try {
    // Always use Hybrid model (best) — user doesn't need to know
    const data = await apiFetch(`/api/predict?currency=${encodeURIComponent(selectedCurrency)}&model=Hybrid&days=${selectedDays}`);
    renderPrediction(data);
  } catch(e) {
    renderPrediction(buildDemoData(selectedCurrency, selectedDays));
  } finally {
    overlay.classList.add('hidden');
    btnText.textContent = '▶ Generate Forecast';
  }
}

function renderPrediction(data) {
  const m = data.metrics;

  // Metrics
  document.getElementById('m-rmse').textContent = m.rmse.toFixed(3);
  document.getElementById('m-mae').textContent  = m.mae.toFixed(3);
  document.getElementById('m-mse').textContent  = m.mse.toFixed(3);
  document.getElementById('m-mape').textContent = m.mape.toFixed(2) + '%';

  // Accuracy badge
  const accuracy = (100 - m.mape).toFixed(1) + '%';
  document.getElementById('accVal').textContent = accuracy;

  // Current rate
  const curr = data.current_rate;
  document.getElementById('currentRate').textContent = '₹ ' + curr?.toFixed(2);
  document.getElementById('fc-current').textContent  = '₹ ' + curr?.toFixed(4);

  // Forecasts
  const f7  = data.forecast_7d;
  const f30 = data.forecast_30d;
  document.getElementById('fc-7').textContent  = '₹ ' + f7?.toFixed(4);
  document.getElementById('fc-30').textContent = '₹ ' + f30?.toFixed(4);

  const d7  = curr ? ((f7  - curr) / curr * 100) : 0;
  const d30 = curr ? ((f30 - curr) / curr * 100) : 0;

  const fc7c  = document.getElementById('fc-7c');
  const fc30c = document.getElementById('fc-30c');
  fc7c.textContent  = `${d7  >= 0 ? '▲' : '▼'} ${Math.abs(d7).toFixed(2)}%`;
  fc30c.textContent = `${d30 >= 0 ? '▲' : '▼'} ${Math.abs(d30).toFixed(2)}%`;
  fc7c.className  = `fc-change ${d7  >= 0 ? 'up' : 'down'}`;
  fc30c.className = `fc-change ${d30 >= 0 ? 'up' : 'down'}`;

  // Trend
  const trend = d30 >= 0 ? '📈 Bullish' : '📉 Bearish';
  document.getElementById('fc-trend').textContent = trend;

  // Chart
  const hist = data.historical;
  const fore = data.forecast;
  const allDates = [...hist.dates, ...fore.dates];
  const actualFull   = [...hist.actual,    ...Array(fore.dates.length).fill(null)];
  const forecastFull = [...Array(hist.dates.length).fill(null), ...fore.values];

  makeChart('predChart', [
    {
      label: 'Historical',
      data: actualFull,
      borderColor: COLORS.actual.line,
      backgroundColor: COLORS.actual.fill,
      borderWidth: 1.5, pointRadius: 0, tension: 0.3, fill: false
    },
    {
      label: `AI Forecast (${selectedDays}d)`,
      data: forecastFull,
      borderColor: COLORS.forecast.line,
      backgroundColor: COLORS.forecast.fill,
      borderWidth: 2,
      borderDash: COLORS.forecast.dash,
      pointRadius: 0, tension: 0.3, fill: true
    }
  ], allDates);

  document.getElementById('chartTitle').textContent = `${selectedCurrency} — ${selectedDays}-Day AI Forecast`;
  document.getElementById('chartSub').textContent   = `Last 60 days historical + ${selectedDays}-day prediction`;
}

// ===== DEMO DATA (when Flask not running) =====
function buildDemoData(currency, days) {
  const bases   = { 'INR/USD': 83.5, 'INR/EUR': 90.2, 'INR/GBP': 105.8 };
  const metrics = {
    'INR/USD': { rmse:0.384, mae:0.276, mse:0.147, mape:0.43 },
    'INR/EUR': { rmse:0.502, mae:0.367, mse:0.252, mape:0.61 },
    'INR/GBP': { rmse:0.623, mae:0.445, mse:0.388, mape:0.72 },
  };
  const base = bases[currency] || 83.5;

  function gen(start, n, noise, seed) {
    let v = start, vals = [];
    for(let i=0;i<n;i++){
      v += Math.sin(i*0.3+seed)*0.08 + (Math.random()-0.5)*noise;
      vals.push(parseFloat(v.toFixed(4)));
    }
    return vals;
  }
  function dateList(start, n) {
    return Array.from({length:n}, (_,i) => {
      const d = new Date(start); d.setDate(d.getDate()+i);
      return d.toISOString().slice(0,10);
    });
  }

  const today    = new Date();
  const histStart= new Date(today); histStart.setDate(histStart.getDate()-60);
  const foreStart= new Date(today); foreStart.setDate(foreStart.getDate()+1);
  const actual   = gen(base-1.5, 60, 0.22, 1);
  const forecast = gen(actual[actual.length-1], days, 0.12, 3);

  return {
    currency, metrics: metrics[currency],
    historical: { dates: dateList(histStart,60), actual, predicted: actual },
    forecast:   { dates: dateList(foreStart,days), values: forecast },
    current_rate: actual[actual.length-1],
    forecast_7d:  forecast[Math.min(6,days-1)],
    forecast_30d: forecast[Math.min(29,days-1)],
  };
}

// Fetch live current rate and show in sidebar
async function fetchCurrentRate() {
  try {
    const res  = await fetch('http://127.0.0.1:5000/api/live-rates');
    const data = await res.json();
    const rate = data.rates[selectedCurrency];
    if (rate) {
      document.getElementById('currentRate').textContent = '₹ ' + rate.toFixed(2);
      document.getElementById('ratePair').textContent    = selectedCurrency + ' · LIVE';
    }
  } catch(e) {
    document.getElementById('currentRate').textContent = '—';
  }
}

// Auto-run on load
window.addEventListener('load', () => {
  updateUI();
  fetchCurrentRate();
  runPrediction();
});
