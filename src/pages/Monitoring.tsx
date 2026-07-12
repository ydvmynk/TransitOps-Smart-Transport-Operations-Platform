import { useState, useEffect } from 'react';
import { 
  Navigation, 
  MapPin, 
  Activity, 
  AlertTriangle, 
  CloudRain, 
  Thermometer, 
  Wind,
  Wifi,
  Battery,
  Zap
} from 'lucide-react';
import { cn } from '../components/Layout';

const LIVE_EVENTS = [
  { id: 1, time: 'Just now', event: 'Truck 104 entered Geo-fence: Chicago Hub', type: 'info' },
  { id: 2, time: '2m ago', event: 'Driver Jane S. started required break', type: 'warning' },
  { id: 3, time: '5m ago', event: 'Route optimized for Truck 202 due to traffic', type: 'success' },
  { id: 4, time: '12m ago', event: 'Fuel anomaly detected on Truck 089', type: 'error' },
  { id: 5, time: '15m ago', event: 'Delivery completed: Order #8892', type: 'success' },
];

const TRUCKS = [
  { id: '104', x: 30, y: 40, status: 'moving', driver: 'Alex R.', dest: 'Chicago' },
  { id: '202', x: 60, y: 35, status: 'stopped', driver: 'Jane S.', dest: 'Detroit' },
  { id: '089', x: 45, y: 70, status: 'moving', driver: 'Mike T.', dest: 'St. Louis' },
  { id: '311', x: 75, y: 60, status: 'warning', driver: 'Sarah K.', dest: 'Indianapolis' },
];

export function Monitoring() {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => !p);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[calc(100vh-4rem)] bg-slate-950 overflow-hidden font-sans">
      
      {/* Map Background */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-60 mix-blend-screen"
        style={{ backgroundImage: 'url(/images/dark_map.png)' }}
      />

      {/* Grid Overlay for High-Tech Feel */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* SVG Routes & Paths */}
      <svg className="absolute inset-0 w-full h-full z-10 pointer-events-none">
        <path 
          d="M 30% 40% Q 45% 30% 60% 35%" 
          fill="none" 
          stroke="rgba(56, 189, 248, 0.4)" 
          strokeWidth="2"
          strokeDasharray="4 4"
          className="animate-[dash_20s_linear_infinite]"
        />
        <path 
          d="M 45% 70% Q 60% 65% 75% 60%" 
          fill="none" 
          stroke="rgba(16, 185, 129, 0.4)" 
          strokeWidth="2"
          strokeDasharray="4 4"
          className="animate-[dash_20s_linear_infinite]"
        />
      </svg>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -100;
          }
        }
      `}</style>

      {/* Live Map Markers */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        {TRUCKS.map((truck) => (
          <div 
            key={truck.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 group pointer-events-auto cursor-pointer"
            style={{ left: `${truck.x}%`, top: `${truck.y}%` }}
          >
            {/* Ping animation */}
            <div className={cn(
              "absolute inset-0 rounded-full animate-ping opacity-75",
              truck.status === 'moving' ? 'bg-sky-400' :
              truck.status === 'warning' ? 'bg-amber-400' : 'bg-slate-400'
            )} style={{ animationDuration: '3s' }} />
            
            {/* Inner Dot */}
            <div className={cn(
              "relative w-4 h-4 rounded-full border-2 border-slate-900 shadow-[0_0_15px_rgba(56,189,248,0.5)]",
              truck.status === 'moving' ? 'bg-sky-400' :
              truck.status === 'warning' ? 'bg-amber-400' : 'bg-slate-400'
            )} />

            {/* Hover Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-48 bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-xl p-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-white">TRUCK {truck.id}</span>
                <span className={cn("text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full", 
                  truck.status === 'moving' ? "bg-sky-500/20 text-sky-400" :
                  truck.status === 'warning' ? "bg-amber-500/20 text-amber-400" : "bg-slate-500/20 text-slate-300"
                )}>
                  {truck.status}
                </span>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <User size={12} /> {truck.driver}
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-300">
                  <Navigation size={12} /> To: {truck.dest}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LEFT PANEL - Fleet Health & Weather */}
      <div className="absolute top-6 left-6 bottom-6 w-80 flex flex-col gap-6 z-30 pointer-events-none">
        
        {/* Main Status Card */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl pointer-events-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="text-sky-400" size={20} />
              Fleet Health
            </h2>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-bold text-emerald-400 tracking-wider">LIVE</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30">
              <div className="text-3xl font-black text-white">42</div>
              <div className="text-xs font-medium text-slate-400 mt-1">Active Trucks</div>
            </div>
            <div className="bg-slate-800/50 rounded-2xl p-4 border border-slate-700/30">
              <div className="text-3xl font-black text-sky-400">98%</div>
              <div className="text-xs font-medium text-slate-400 mt-1">Efficiency</div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400 flex items-center gap-2"><Wifi size={14}/> Connectivity</span>
              <span className="text-emerald-400 font-bold">Excellent</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400 flex items-center gap-2"><Zap size={14}/> Power Grid</span>
              <span className="text-white font-bold">Stable</span>
            </div>
          </div>
        </div>

        {/* Weather Overlay */}
        <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl pointer-events-auto">
           <h3 className="text-sm font-bold text-slate-300 mb-4 uppercase tracking-wider">Regional Weather</h3>
           <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-sky-500/20 rounded-2xl flex items-center justify-center">
                  <CloudRain className="text-sky-400" size={24} />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">62°F</div>
                  <div className="text-xs text-slate-400">Light Rain - Chicago</div>
                </div>
              </div>
           </div>
           <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Wind size={14} className="text-slate-500"/> 12 mph
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Thermometer size={14} className="text-slate-500"/> 88% Hum
              </div>
           </div>
        </div>
      </div>

      {/* RIGHT PANEL - Live Feed */}
      <div className="absolute top-6 right-6 bottom-6 w-96 flex flex-col z-30 pointer-events-none">
        <div className="flex-1 bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 rounded-3xl shadow-2xl flex flex-col overflow-hidden pointer-events-auto">
          <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <MapPin className="text-indigo-400" size={20} />
              Activity Feed
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            <div className="space-y-2">
              {LIVE_EVENTS.map((evt) => (
                <div key={evt.id} className="p-4 rounded-2xl hover:bg-slate-800/50 transition-colors cursor-pointer group">
                  <div className="flex justify-between items-start mb-2">
                    <span className={cn(
                      "text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full",
                      evt.type === 'info' ? "bg-sky-500/20 text-sky-400" :
                      evt.type === 'warning' ? "bg-amber-500/20 text-amber-400" :
                      evt.type === 'success' ? "bg-emerald-500/20 text-emerald-400" :
                      "bg-rose-500/20 text-rose-400"
                    )}>
                      {evt.type}
                    </span>
                    <span className="text-xs font-medium text-slate-500">{evt.time}</span>
                  </div>
                  <p className="text-sm text-slate-300 font-medium group-hover:text-white transition-colors">
                    {evt.event}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-4 border-t border-slate-700/50 bg-slate-800/30">
            <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-bold rounded-xl transition-colors">
              View All Logs
            </button>
          </div>
        </div>
      </div>

      {/* BOTTOM OVERLAY - Emergency / Global Stats */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none">
        <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-full px-8 py-3 shadow-2xl flex items-center gap-8 pointer-events-auto">
           <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
             <span className="text-sm font-bold text-white">System Nominal</span>
           </div>
           <div className="h-4 w-px bg-slate-700" />
           <div className="flex items-center gap-3">
             <AlertTriangle size={16} className="text-amber-400" />
             <span className="text-sm font-bold text-slate-300"><span className="text-white">1</span> Minor Delay</span>
           </div>
        </div>
      </div>

    </div>
  );
}

// Ensure User is imported for the tooltip
import { User } from 'lucide-react';
