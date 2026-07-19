/**
 * =========================================
 * MOUNTAINEER SAFETY DASHBOARD - JAVASCRIPT
 * =========================================
 */

// ==========================================
// CONFIGURATION
// ==========================================

const CONFIG = {
    sensors: {
        heartRate: {
            min: 40,
            max: 150,
            normalMin: 60,
            normalMax: 100,
            unit: 'BPM',
            thresholds: {
                low: 60,
                high: 100
            }
        },
        temperature: {
            min: -10,
            max: 45,
            normalMin: 10,
            normalMax: 25,
            unit: '°C',
            thresholds: {
                low: 10,
                high: 25
            }
        },
        pressure: {
            min: 700,
            max: 1100,
            normalMin: 800,
            normalMax: 1050,
            unit: 'hPa',
            thresholds: {
                low: 800,
                high: 1050
            }
        },
        gas: {
            min: 0,
            max: 200,
            normalMin: 20,
            normalMax: 50,
            unit: 'ppm',
            thresholds: {
                low: 20,
                high: 100
            }
        }
    },
    updateInterval: 2000,
    chartDataPoints: 20
};

// ==========================================
// STATE MANAGEMENT
// ==========================================

const STATE = {
    measurements: 0,
    alerts: 0,
    sensorData: {
        heartRate: { current: 0, history: [] },
        temperature: { current: 0, history: [] },
        pressure: { current: 0, history: [] },
        gas: { current: 0, history: [] }
    },
    charts: {
        heartRate: null,
        pressure: null,
        gas: null
    }
};

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Dashboard initializing...');
    
    // Initialize charts
    initializeCharts();
    
    // Start sensor simulation
    startSensorSimulation();
    
    // Update time
    updateTime();
    setInterval(updateTime, 1000);
    
    console.log('Dashboard ready!');
});

// ==========================================
// CHART INITIALIZATION
// ==========================================

function initializeCharts() {
    // Chart.js configuration
    const chartDefaults = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: 'rgba(224, 230, 255, 0.7)',
                    font: { size: 10 }
                },
                grid: {
                    color: 'rgba(139, 92, 246, 0.1)',
                    drawBorder: false
                }
            },
            x: {
                ticks: {
                    color: 'rgba(224, 230, 255, 0.7)',
                    font: { size: 10 }
                },
                grid: {
                    color: 'rgba(139, 92, 246, 0.1)',
                    drawBorder: false
                }
            }
        }
    };

    // Heart Rate Chart (Line Chart)
    const heartCtx = document.getElementById('heartRateChart').getContext('2d');
    STATE.charts.heartRate = new Chart(heartCtx, {
        type: 'line',
        data: {
            labels: Array(CONFIG.chartDataPoints).fill(''),
            datasets: [{
                label: 'Heart Rate (BPM)',
                data: Array(CONFIG.chartDataPoints).fill(0),
                borderColor: '#06b6d4',
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
                pointBackgroundColor: '#06b6d4'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    min: 40,
                    max: 150
                }
            }
        }
    });

    // Pressure Chart (Line Chart)
    const pressureCtx = document.getElementById('pressureChart').getContext('2d');
    STATE.charts.pressure = new Chart(pressureCtx, {
        type: 'line',
        data: {
            labels: Array(CONFIG.chartDataPoints).fill(''),
            datasets: [{
                label: 'Pressure (hPa)',
                data: Array(CONFIG.chartDataPoints).fill(0),
                borderColor: '#a78bfa',
                backgroundColor: 'rgba(167, 139, 250, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHoverRadius: 4,
                pointBackgroundColor: '#a78bfa'
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    min: 700,
                    max: 1100
                }
            }
        }
    });

    // Gas Chart (Bar Chart)
    const gasCtx = document.getElementById('gasChart').getContext('2d');
    STATE.charts.gas = new Chart(gasCtx, {
        type: 'bar',
        data: {
            labels: Array(CONFIG.chartDataPoints).fill(''),
            datasets: [{
                label: 'Gas Level (ppm)',
                data: Array(CONFIG.chartDataPoints).fill(0),
                backgroundColor: 'rgba(16, 185, 129, 0.6)',
                borderColor: '#10b981',
                borderWidth: 1,
                borderRadius: 4
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                ...chartDefaults.scales,
                y: {
                    ...chartDefaults.scales.y,
                    min: 0,
                    max: 200
                }
            }
        }
    });
}

// ==========================================
// SENSOR DATA SIMULATION
// ==========================================

function startSensorSimulation() {
    // Initial data
    generateSensorData();
    
    // Update sensors periodically
    setInterval(() => {
        generateSensorData();
        updateDashboard();
    }, CONFIG.updateInterval);
}

function generateSensorData() {
    STATE.measurements++;
    
    // Generate Heart Rate with natural variation
    STATE.sensorData.heartRate.current = generateHeartRate();
    
    // Generate Temperature with variation
    STATE.sensorData.temperature.current = generateTemperature();
    
    // Generate Pressure with variation
    STATE.sensorData.pressure.current = generatePressure();
    
    // Generate Gas level with variation
    STATE.sensorData.gas.current = generateGasLevel();
}

function generateHeartRate() {
    const lastValue = STATE.sensorData.heartRate.current || 72;
    const change = (Math.random() - 0.5) * 10;
    const newValue = Math.max(40, Math.min(150, lastValue + change));
    
    // Add some occasional spikes (stress response)
    if (Math.random() < 0.1) {
        return Math.max(40, Math.min(150, lastValue + (Math.random() - 0.5) * 30));
    }
    
    return Math.round(newValue);
}

function generateTemperature() {
    const lastValue = STATE.sensorData.temperature.current || 18;
    const change = (Math.random() - 0.5) * 0.5;
    return parseFloat((Math.max(-10, Math.min(45, lastValue + change))).toFixed(1));
}

function generatePressure() {
    const lastValue = STATE.sensorData.pressure.current || 1013;
    const change = (Math.random() - 0.5) * 3;
    return parseFloat((Math.max(700, Math.min(1100, lastValue + change))).toFixed(1));
}

function generateGasLevel() {
    const lastValue = STATE.sensorData.gas.current || 30;
    const change = (Math.random() - 0.5) * 5;
    const newValue = Math.max(0, Math.min(200, lastValue + change));
    
    // Occasional gas spike
    if (Math.random() < 0.05) {
        return Math.max(0, Math.min(200, lastValue + (Math.random() - 0.5) * 80));
    }
    
    return Math.round(newValue);
}

// ==========================================
// DASHBOARD UPDATE
// ==========================================

function updateDashboard() {
    updateHeartRate();
    updateTemperature();
    updatePressure();
    updateGasLevel();
    updateCharts();
    updateFooterStats();
}

function updateHeartRate() {
    const value = STATE.sensorData.heartRate.current;
    const card = document.getElementById('heartRateCard');
    const statusEl = card.querySelector('#heartRateStatus');
    
    // Update value display
    document.getElementById('heartRateValue').textContent = value;
    
    // Update history
    STATE.sensorData.heartRate.history.push(value);
    if (STATE.sensorData.heartRate.history.length > CONFIG.chartDataPoints) {
        STATE.sensorData.heartRate.history.shift();
    }
    
    // Update status and animations
    const status = getHeartRateStatus(value);
    updateCardStatus(card, statusEl, status);
    updateHeartAnimation(value);
    
    // Check alert
    if (status.level !== 'normal') {
        triggerAlert(`ชีพจรหัวใจผิดปกติ: ${value} BPM - ${status.text}`, status.level);
    }
}

function updateTemperature() {
    const value = STATE.sensorData.temperature.current;
    const card = document.getElementById('temperatureCard');
    const statusEl = card.querySelector('#temperatureStatus');
    
    // Update value display
    document.getElementById('temperatureValue').textContent = value;
    
    // Update history
    STATE.sensorData.temperature.history.push(value);
    if (STATE.sensorData.temperature.history.length > CONFIG.chartDataPoints) {
        STATE.sensorData.temperature.history.shift();
    }
    
    // Update temperature scale marker
    const markerPercent = ((value - CONFIG.sensors.temperature.min) / (CONFIG.sensors.temperature.max - CONFIG.sensors.temperature.min)) * 100;
    document.getElementById('temperatureMarker').style.left = markerPercent + '%';
    
    // Update status
    const status = getTemperatureStatus(value);
    updateCardStatus(card, statusEl, status);
    
    // Check alert
    if (status.level !== 'normal') {
        triggerAlert(`อุณหภูมิผิดปกติ: ${value}°C - ${status.text}`, status.level);
    }
}

function updatePressure() {
    const value = STATE.sensorData.pressure.current;
    const card = document.getElementById('pressureCard');
    const statusEl = card.querySelector('#pressureStatus');
    
    // Update value display
    document.getElementById('pressureValue').textContent = value;
    
    // Update history
    STATE.sensorData.pressure.history.push(value);
    if (STATE.sensorData.pressure.history.length > CONFIG.chartDataPoints) {
        STATE.sensorData.pressure.history.shift();
    }
    
    // Update status
    const status = getPressureStatus(value);
    updateCardStatus(card, statusEl, status);
    
    // Check alert
    if (status.level !== 'normal') {
        triggerAlert(`ความดันอากาศผิดปกติ: ${value} hPa - ${status.text}`, status.level);
    }
}

function updateGasLevel() {
    const value = STATE.sensorData.gas.current;
    const card = document.getElementById('gasCard');
    const statusEl = card.querySelector('#gasStatus');
    
    // Update value display
    document.getElementById('gasValue').textContent = value;
    
    // Update gas bar
    const percentage = (value / CONFIG.sensors.gas.max) * 100;
    document.getElementById('gasBar').style.width = percentage + '%';
    
    // Update bar color based on level
    const gasBar = document.getElementById('gasBar');
    if (value <= CONFIG.sensors.gas.normalMax) {
        gasBar.style.background = 'linear-gradient(90deg, #10b981, #10b981)';
    } else if (value <= CONFIG.sensors.gas.thresholds.high) {
        gasBar.style.background = 'linear-gradient(90deg, #f59e0b, #f59e0b)';
    } else {
        gasBar.style.background = 'linear-gradient(90deg, #ef4444, #ef4444)';
    }
    
    // Update history
    STATE.sensorData.gas.history.push(value);
    if (STATE.sensorData.gas.history.length > CONFIG.chartDataPoints) {
        STATE.sensorData.gas.history.shift();
    }
    
    // Update status
    const status = getGasStatus(value);
    updateCardStatus(card, statusEl, status);
    
    // Check alert
    if (status.level !== 'normal') {
        triggerAlert(`ระดับก๊าซผิดปกติ: ${value} ppm - ${status.text}`, status.level);
    }
}

// ==========================================
// STATUS DETERMINATION
// ==========================================

function getHeartRateStatus(value) {
    const { normalMin, normalMax } = CONFIG.sensors.heartRate.thresholds;
    
    if (value < normalMin) {
        return { level: 'warning', text: 'ชีพจรต่ำ', badge: 'ชีพจรต่ำ' };
    } else if (value > normalMax) {
        return { level: 'danger', text: 'ชีพจรสูง', badge: 'ชีพจรสูง' };
    } else {
        return { level: 'normal', text: 'ปกติ', badge: 'ปกติ' };
    }
}

function getTemperatureStatus(value) {
    const { normalMin, normalMax } = CONFIG.sensors.temperature.thresholds;
    
    if (value < normalMin) {
        return { level: 'warning', text: 'ต่ำเกินไป', badge: 'ต่ำเกินไป' };
    } else if (value > normalMax) {
        return { level: 'danger', text: 'สูงเกินไป', badge: 'สูงเกินไป' };
    } else {
        return { level: 'normal', text: 'ปกติ', badge: 'ปกติ' };
    }
}

function getPressureStatus(value) {
    const { normalMin, normalMax } = CONFIG.sensors.pressure.thresholds;
    
    if (value < normalMin) {
        return { level: 'warning', text: 'ความดันต่ำ', badge: 'ความดันต่ำ' };
    } else if (value > normalMax) {
        return { level: 'danger', text: 'ความดันสูง', badge: 'ความดันสูง' };
    } else {
        return { level: 'normal', text: 'ปกติ', badge: 'ปกติ' };
    }
}

function getGasStatus(value) {
    const { normalMin, normalMax } = CONFIG.sensors.gas.thresholds;
    
    if (value < normalMin) {
        return { level: 'warning', text: 'ต่ำ', badge: 'ต่ำ' };
    } else if (value > normalMax) {
        return { level: 'danger', text: 'สูง', badge: 'สูง' };
    } else {
        return { level: 'normal', text: 'ปกติ', badge: 'ปกติ' };
    }
}

// ==========================================
// CARD STATUS UPDATE
// ==========================================

function updateCardStatus(card, statusEl, status) {
    // Update card styling
    card.classList.remove('alert', 'warning');
    if (status.level === 'danger') {
        card.classList.add('alert');
    } else if (status.level === 'warning') {
        card.classList.add('warning');
    }
    
    // Update status badge
    statusEl.textContent = status.badge;
    statusEl.classList.remove('warning', 'danger', 'info');
    if (status.level !== 'normal') {
        statusEl.classList.add(status.level);
    }
}

// ==========================================
// HEART ANIMATION
// ==========================================

function updateHeartAnimation(bpm) {
    const heartIcon = document.getElementById('heartIcon');
    
    // Remove previous animation class
    heartIcon.classList.remove('slow', 'normal', 'fast');
    
    if (bpm < 60) {
        heartIcon.classList.add('slow');
    } else if (bpm <= 100) {
        heartIcon.classList.add('normal');
    } else {
        heartIcon.classList.add('fast');
    }
}

// ==========================================
// CHART UPDATES
// ==========================================

function updateCharts() {
    // Update Heart Rate Chart
    if (STATE.charts.heartRate) {
        STATE.charts.heartRate.data.datasets[0].data = [...STATE.sensorData.heartRate.history];
        STATE.charts.heartRate.update('none');
    }
    
    // Update Pressure Chart
    if (STATE.charts.pressure) {
        STATE.charts.pressure.data.datasets[0].data = [...STATE.sensorData.pressure.history];
        STATE.charts.pressure.update('none');
    }
    
    // Update Gas Chart
    if (STATE.charts.gas) {
        STATE.charts.gas.data.datasets[0].data = [...STATE.sensorData.gas.history];
        
        // Update bar colors based on values
        const colors = STATE.sensorData.gas.history.map(value => {
            if (value <= CONFIG.sensors.gas.normalMax) {
                return 'rgba(16, 185, 129, 0.6)';
            } else if (value <= CONFIG.sensors.gas.thresholds.high) {
                return 'rgba(245, 158, 11, 0.6)';
            } else {
                return 'rgba(239, 68, 68, 0.6)';
            }
        });
        
        STATE.charts.gas.data.datasets[0].backgroundColor = colors;
        STATE.charts.gas.update('none');
    }
}

// ==========================================
// ALERT SYSTEM
// ==========================================

function triggerAlert(message, level = 'warning') {
    const banner = document.getElementById('alertBanner');
    const alertMessage = document.getElementById('alertMessage');
    
    // Only show alert if different from previous
    if (alertMessage.textContent !== message) {
        STATE.alerts++;
        alertMessage.textContent = message;
        
        // Set alert level styling
        banner.classList.remove('hidden', 'warning', 'info');
        if (level === 'danger') {
            banner.classList.add('hidden');
            setTimeout(() => {
                banner.classList.remove('hidden');
            }, 100);
        } else {
            banner.classList.add(level);
        }
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            if (!banner.classList.contains('hidden')) {
                dismissAlert();
            }
        }, 5000);
    }
}

function dismissAlert() {
    const banner = document.getElementById('alertBanner');
    banner.classList.add('hidden');
}

// ==========================================
// FOOTER UPDATES
// ==========================================

function updateFooterStats() {
    document.getElementById('measurementCount').textContent = STATE.measurements;
    document.getElementById('alertCount').textContent = STATE.alerts;
}

function updateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('th-TH', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });
    document.getElementById('currentTime').textContent = timeString;
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Make functions accessible for testing
window.DashboardAPI = {
    STATE,
    CONFIG,
    generateSensorData,
    updateDashboard,
    triggerAlert,
    dismissAlert
};

console.log('Dashboard API available as window.DashboardAPI');
