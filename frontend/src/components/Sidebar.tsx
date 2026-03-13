import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/risk-monitoring', label: 'Risk Monitoring' },
  { to: '/analytics', label: 'Analytics' },
  { to: '/alerts', label: 'Alert History' },
  { to: '/system-status', label: 'System Status' },
];

export const Sidebar = () => {
  return (
    <aside className="hidden md:flex w-64 flex-col border-r border-slate-800 bg-slate-950/80 backdrop-blur-xl">
      <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
        <div className="h-9 w-9 rounded-xl bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(45,212,191,0.8)]" />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-slate-100">
            AegisSense
          </p>
          <p className="text-xs text-slate-400">IoT Enviro Monitoring</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              [
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                'hover:bg-slate-800/60 hover:text-slate-50',
                isActive
                  ? 'bg-slate-800/80 text-emerald-300 border border-emerald-500/30 shadow-[0_0_18px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 border border-transparent',
              ].join(' ')
            }
          >
            <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-slate-800 px-4 py-4 text-xs text-slate-500">
        <p>LoRa • ESP32 • DHT11 • MPU6050</p>
        <p className="mt-1 text-[10px] uppercase tracking-[0.13em]">
          Smart City Environmental Grid
        </p>
      </div>
    </aside>
  );
};

