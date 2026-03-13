import { useLocation } from 'react-router-dom';

const titleMap: Record<string, string> = {
  '/dashboard': 'Real‑Time Environmental Overview',
  '/risk-monitoring': 'Risk Monitoring & Early Warning',
  '/analytics': 'Historical Analytics',
  '/alerts': 'Alert History',
  '/system-status': 'System Status & Connectivity',
};

export const Topbar = () => {
  const location = useLocation();
  const title = titleMap[location.pathname] ?? 'Environmental Monitoring';

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex items-center justify-between px-6 py-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-emerald-400/80">
            IoT Environmental Command Center
          </p>
          <h1 className="mt-1 text-lg font-semibold text-slate-50">{title}</h1>
        </div>

        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.45)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Live LoRa uplink
          </div>

          <div className="hidden sm:flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs text-slate-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>ESP32 Node Cluster</span>
            <span className="text-[10px] text-slate-500">GRID‑NORTH‑A1</span>
          </div>
        </div>
      </div>
    </header>
  );
};

