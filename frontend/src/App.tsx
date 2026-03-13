import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { RiskMonitoringPage } from './pages/RiskMonitoringPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { AlertHistoryPage } from './pages/AlertHistoryPage';
import { SystemStatusPage } from './pages/SystemStatusPage';
import { AppLayout } from './layout/AppLayout';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-100">
        <AppLayout>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/risk-monitoring" element={<RiskMonitoringPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/alerts" element={<AlertHistoryPage />} />
            <Route path="/system-status" element={<SystemStatusPage />} />
          </Routes>
        </AppLayout>
      </div>
    </BrowserRouter>
  );
}

export default App;
