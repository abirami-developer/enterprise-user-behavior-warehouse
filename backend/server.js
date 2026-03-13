const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Mock data generators
const getCurrentTimestamp = () => new Date().toISOString();

const mockSensors = () => ({
  temperature: {
    name: 'Temperature',
    unit: '°C',
    value: 24.3,
    status: 'normal',
    lastUpdated: getCurrentTimestamp(),
    trend: [23.5, 23.8, 24.0, 24.2, 24.3],
  },
  humidity: {
    name: 'Humidity',
    unit: '%',
    value: 61,
    status: 'warning',
    lastUpdated: getCurrentTimestamp(),
    trend: [55, 58, 60, 62, 61],
  },
  rain: {
    name: 'Rain Detection',
    unit: '',
    value: 1,
    status: 'warning',
    lastUpdated: getCurrentTimestamp(),
    trend: [0, 0, 0, 1, 1],
  },
  soilMoisture: {
    name: 'Soil Moisture',
    unit: '%',
    value: 78,
    status: 'normal',
    lastUpdated: getCurrentTimestamp(),
    trend: [65, 70, 72, 76, 78],
  },
  gas: {
    name: 'Gas Level',
    unit: 'ppm',
    value: 420,
    status: 'critical',
    lastUpdated: getCurrentTimestamp(),
    trend: [180, 220, 260, 320, 420],
  },
  light: {
    name: 'Light Intensity',
    unit: 'lux',
    value: 310,
    status: 'normal',
    lastUpdated: getCurrentTimestamp(),
    trend: [100, 180, 250, 300, 310],
  },
  vibration: {
    name: 'Vibration',
    unit: 'm/s²',
    value: 0.7,
    status: 'normal',
    lastUpdated: getCurrentTimestamp(),
    trend: [0.1, 0.2, 0.4, 0.6, 0.7],
  },
});

// Simplified history
const mockHistory = () => {
  const now = Date.now();
  const points = [];
  for (let i = 0; i < 20; i++) {
    const t = new Date(now - (20 - i) * 3 * 60 * 1000); // every 3 minutes
    points.push({
      timestamp: t.toISOString(),
      temperature: 22 + Math.random() * 4,
      humidity: 50 + Math.random() * 20,
      soilMoisture: 60 + Math.random() * 25,
      gas: 150 + Math.random() * 350,
      rain: Math.random() > 0.8 ? 1 : 0,
    });
  }
  return points;
};

const mockAlerts = [
  {
    id: 1,
    timestamp: '2026-03-13T11:42:00Z',
    sensor: 'Gas Sensor',
    type: 'Gas Leakage Risk',
    severity: 'Critical',
    description: 'Gas concentration exceeded safety threshold near gateway node.',
  },
  {
    id: 2,
    timestamp: '2026-03-13T10:15:00Z',
    sensor: 'Rain / Soil Moisture',
    type: 'Flood Risk',
    severity: 'Warning',
    description: 'Persistent rainfall with saturated soil in Zone B.',
  },
  {
    id: 3,
    timestamp: '2026-03-12T21:05:00Z',
    sensor: 'Vibration',
    type: 'Seismic Activity',
    severity: 'Warning',
    description: 'Abnormal vibration pattern detected on MPU6050 sensor array.',
  },
];

const mockSystemStatus = () => ({
  esp32Connection: 'online',
  loraSignalStrength: 82,
  gatewayStatus: 'healthy',
  networkHealth: 'stable',
  lastDataTransmission: getCurrentTimestamp(),
  batteryLevel: 76,
});

// REST API endpoints
app.get('/api/sensors', (_req, res) => {
  res.json({
    systemStatus: 'degraded',
    overallRiskLevel: 'warning',
    activeAlerts: mockAlerts.length,
    lastDataUpdate: getCurrentTimestamp(),
    sensors: mockSensors(),
  });
});

app.get('/api/history', (_req, res) => {
  res.json({
    points: mockHistory(),
  });
});

app.get('/api/alerts', (_req, res) => {
  res.json({
    alerts: mockAlerts,
  });
});

app.get('/api/system-status', (_req, res) => {
  res.json(mockSystemStatus());
});

app.listen(PORT, () => {
  console.log(`IoT monitoring backend listening on port ${PORT}`);
});

