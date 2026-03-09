// ===== SHARED UTILITIES =====
const API_BASE = 'http://127.0.0.1:5000';

if (typeof Chart !== 'undefined') {
  Chart.defaults.color = '#7a8fa6';
  Chart.defaults.borderColor = 'rgba(255,255,255,0.05)';
  Chart.defaults.font.family = "'IBM Plex Mono', monospace";
  Chart.defaults.font.size = 11;
}

const COLORS = {
  actual:   { line: '#edf2f7', fill: 'rgba(237,242,247,0.03)' },
  forecast: { line: '#00ffaa', fill: 'rgba(0,255,170,0.06)', dash: [5,4] }
};

function setupBtnGroup(groupId, callback) {
  const group = document.getElementById(groupId);
  if (!group) return;
  group.querySelectorAll('.control-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.control-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      callback(btn.dataset.val);
    });
  });
}

function getActiveVal(groupId) {
  const group = document.getElementById(groupId);
  if (!group) return null;
  const active = group.querySelector('.control-btn.active');
  return active ? active.dataset.val : null;
}

async function apiFetch(path) {
  const res = await fetch(API_BASE + path);
  return res.json();
}

function makeChart(canvasId, datasets, labels) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return null;
  const existing = Chart.getChart(canvas);
  if (existing) existing.destroy();
  return new Chart(canvas, {
    type: 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      animation: { duration: 700, easing: 'easeInOutQuart' },
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { display: true, position: 'top', labels: { boxWidth: 10, padding: 20, usePointStyle: true } },
        tooltip: {
          backgroundColor: '#131a27', borderColor: 'rgba(0,255,170,0.15)',
          borderWidth: 1, padding: 12,
          callbacks: { label: ctx => ` ${ctx.dataset.label}: ₹${ctx.parsed.y?.toFixed(4)}` }
        }
      },
      scales: {
        x: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { maxTicksLimit: 8, maxRotation: 0 } },
        y: { grid: { color: 'rgba(255,255,255,0.03)' }, ticks: { callback: v => '₹' + v.toFixed(2) } }
      }
    }
  });
}
