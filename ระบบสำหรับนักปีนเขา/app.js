const state = {
  heartRate: 72,
  temperature: 22,
  pressure: 1013,
  gas: 18,
  measurements: 0,
  alerts: 0,
  history: {
    pressure: [],
    gas: [],
    heartRate: [],
    temperature: []
  }
};

const thresholds = {
  temperature: { low: 0, high: 35 },
  pressure: { low: 700, high: 1013 },
  gas: { high: 20 },
  heartRate: { low: 50, high: 120 }
};

function updateUI() {
  document.getElementById('heart-rate').textContent = state.heartRate;
  document.getElementById('temperature').textContent = state.temperature.toFixed(1);
  document.getElementById('pressure').textContent = state.pressure.toFixed(0);
  document.getElementById('gas').textContent = state.gas;

  document.getElementById('measurements').textContent = state.measurements;
  document.getElementById('alerts').textContent = state.alerts;
  document.getElementById('time').textContent = new Date().toLocaleTimeString('th-TH');

  updateStatus('temperature-card', 'temperature-status', state.temperature, thresholds.temperature, {
    lowText: 'ต่ำเกินไป',
    highText: 'สูงเกินไป',
    normalText: 'ปกติ'
  });

  updateStatus('pressure-card', 'pressure-status', state.pressure, thresholds.pressure, {
    lowText: 'ความดันต่ำ',
    highText: 'ความดันสูง',
    normalText: 'ปกติ'
  });

  updateStatus('gas-card', 'gas-status', state.gas, { low: 0, high: thresholds.gas.high }, {
    lowText: 'ต่ำ',
    highText: 'สูง',
    normalText: 'ปกติ'
  });

  updateStatus('heart-card', 'heart-status', state.heartRate, thresholds.heartRate, {
    lowText: 'ชีพจรต่ำ',
    highText: 'ชีพจรสูง',
    normalText: 'ปกติ'
  });

  const heart = document.getElementById('heart-icon');
  const duration = 60 / state.heartRate;
  heart.style.setProperty('--duration', `${duration.toFixed(2)}s`);
  heart.classList.remove('slow', 'normal', 'fast');

  if (state.heartRate < 50) heart.classList.add('slow');
  else if (state.heartRate > 120) heart.classList.add('fast');
  else heart.classList.add('normal');

  const tempMarker = document.getElementById('temp-marker');
  const percent = ((state.temperature + 20) / 70) * 100;
  tempMarker.style.left = `${Math.max(0, Math.min(100, percent))}%`;

  const gasBar = document.getElementById('gas-bar');
  gasBar.style.width = `${Math.min(100, state.gas * 3)}%`;

  updateChart();
}

function updateStatus(cardId, badgeId, value, threshold, labels) {
  const card = document.getElementById(cardId);
  const badge = document.getElementById(badgeId);
  let status = 'normal';
  let text = labels.normalText;

  if (value < threshold.low) {
    status = 'warning';
    text = labels.lowText;
  } else if (value > threshold.high) {
    status = 'danger';
    text = labels.highText;
  }

  card.classList.remove('normal', 'warning', 'danger');
  card.classList.add(status);
  badge.classList.remove('normal', 'warning', 'danger');
  badge.classList.add(status);
  badge.textContent = text;
}

function updateChart() {
  const pressureData = state.history.pressure.slice(-10);
  const gasData = state.history.gas.slice(-10);

  if (window.pressureChart) {
    window.pressureChart.data.labels = Array.from({ length: pressureData.length }, (_, i) => i + 1);
    window.pressureChart.data.datasets[0].data = pressureData;
    window.pressureChart.update();
  }

  if (window.gasChart) {
    window.gasChart.data.labels = Array.from({ length: gasData.length }, (_, i) => i + 1);
    window.gasChart.data.datasets[0].data = gasData;
    window.gasChart.update();
  }
}

function simulateSensors() {
  state.measurements += 1;

  state.heartRate = clamp(state.heartRate + Math.round((Math.random() - 0.5) * 12), 45, 140);
  state.temperature = clamp(state.temperature + (Math.random() - 0.5) * 1.4, -5, 45);
  state.pressure = clamp(state.pressure + (Math.random() - 0.5) * 4, 680, 1040);
  state.gas = clamp(state.gas + Math.round((Math.random() - 0.5) * 10), 0, 90);

  state.history.heartRate.push(state.heartRate);
  state.history.temperature.push(state.temperature);
  state.history.pressure.push(state.pressure);
  state.history.gas.push(state.gas);

  if (state.history.heartRate.length > 12) state.history.heartRate.shift();
  if (state.history.temperature.length > 12) state.history.temperature.shift();
  if (state.history.pressure.length > 12) state.history.pressure.shift();
  if (state.history.gas.length > 12) state.history.gas.shift();

  const alerts = [];
  if (state.temperature < thresholds.temperature.low || state.temperature > thresholds.temperature.high) alerts.push('temperature');
  if (state.pressure < thresholds.pressure.low || state.pressure > thresholds.pressure.high) alerts.push('pressure');
  if (state.gas > thresholds.gas.high) alerts.push('gas');
  if (state.heartRate < thresholds.heartRate.low || state.heartRate > thresholds.heartRate.high) alerts.push('heart');

  if (alerts.length > 0) {
    state.alerts += 1;
    showAlert(`เตือน: ${alerts.join(', ')}`);
  }

  updateUI();
}

function showAlert(message) {
  const banner = document.getElementById('alert-banner');
  const text = document.getElementById('alert-text');
  text.textContent = message;
  banner.classList.remove('warning', 'danger');
  banner.classList.add(state.gas > thresholds.gas.high || state.heartRate > thresholds.heartRate.high ? 'danger' : 'warning');
  banner.style.display = 'flex';
  setTimeout(() => { banner.style.display = 'none'; }, 3500);
}

function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }

function initCharts() {
  const pressureCtx = document.getElementById('pressure-chart').getContext('2d');
  window.pressureChart = new Chart(pressureCtx, {
    type: 'line',
    data: { labels: [], datasets: [{ data: [], borderColor: '#38bdf8', backgroundColor: 'rgba(56,189,248,0.15)', fill: true, tension: 0.35 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }
  });

  const gasCtx = document.getElementById('gas-chart').getContext('2d');
  window.gasChart = new Chart(gasCtx, {
    type: 'bar',
    data: { labels: [], datasets: [{ data: [], backgroundColor: '#f59e0b', borderRadius: 4 }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { display: false }, y: { display: false } } }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  initCharts();
  updateUI();
  setInterval(simulateSensors, 2000);
});
