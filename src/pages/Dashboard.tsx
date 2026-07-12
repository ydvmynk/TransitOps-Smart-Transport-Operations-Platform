import { 
  Truck, 
  CheckCircle2, 
  Wrench, 
  MapPin, 
  Users,
  ArrowRight,
  Activity,
  Droplets,
  CloudSun,
  Wind,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart,
  Bar,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '../components/Layout';
import { 
  fleetStatus, 
  utilizationData, 
  recentTrips, 
  fuelAnalyticsData, 
  maintenanceAlerts, 
  liveAlerts, 
  activityTimeline,
  weatherData,
  vehicles,
  drivers
} from '../data/mockData';
import { Link } from 'react-router-dom';

function MetricCard({ title, value, icon: Icon, trend, trendValue, colorClass }: any) {
  return (
    <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
        <Icon size={120} />
      </div>
      <div className="flex items-center justify-between mb-4 relative z-10">
        <h3 className="text-sm font-semibold text-slate-500">{title}</h3>
        <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm", colorClass)}>
          <Icon size={24} />
        </div>
      </div>
      <div className="flex items-baseline gap-3 relative z-10 mt-2">
        <span className="text-4xl font-bold text-slate-900 tracking-tight">{value}</span>
        {trend && (
          <span className={cn("text-sm font-semibold px-2 py-1 rounded-full", trend === 'up' ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700")}>
            {trend === 'up' ? '↑' : '↓'} {trendValue}
          </span>
        )}
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Fleet Overview</h1>
          <p className="text-slate-500 mt-1">Real-time telemetry and operational insights.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200/80 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all hover:bg-slate-50">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-blue-600/20">
            Download Report
          </button>
        </div>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Active Vehicles" 
          value={fleetStatus.active} 
          icon={Truck} 
          trend="up" 
          trendValue="12%"
          colorClass="bg-blue-500 text-white"
        />
        <MetricCard 
          title="Available Vehicles" 
          value={fleetStatus.available} 
          icon={CheckCircle2} 
          colorClass="bg-emerald-500 text-white"
        />
        <MetricCard 
          title="In Maintenance" 
          value={fleetStatus.maintenance} 
          icon={Wrench} 
          trend="down" 
          trendValue="2"
          colorClass="bg-amber-500 text-white"
        />
        <MetricCard 
          title="Drivers On Duty" 
          value={drivers.filter(d => d.status === 'On Duty').length} 
          icon={Users} 
          trend="up" 
          trendValue="4%"
          colorClass="bg-indigo-500 text-white"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Main Content: Left Column (Map & Charts) */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Live Fleet Map Placeholder */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden p-6 relative">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-slate-900">Live Fleet Map</h2>
              <div className="flex gap-2">
                <span className="flex items-center gap-2 text-xs font-semibold bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Active</span>
                <span className="flex items-center gap-2 text-xs font-semibold bg-amber-50 text-amber-700 px-3 py-1 rounded-full"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Idle</span>
              </div>
            </div>
            
            <div className="h-[400px] w-full bg-[#E2E8F0]/40 rounded-2xl relative overflow-hidden flex items-center justify-center">
              {/* Fake Map Grid Background */}
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94A3B8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
              
              {/* Map UI Details */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                <div className="text-slate-400 font-medium text-sm">North America</div>
              </div>
              
              {/* Simulated Vehicles */}
              <div className="absolute top-[30%] left-[40%] animate-bounce">
                <div className="relative group cursor-pointer pointer-events-auto">
                  <MapPin className="text-blue-600 fill-blue-100 drop-shadow-md" size={32} />
                  <div className="absolute -top-10 -left-8 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-xl">
                    V-001 (In Transit)
                  </div>
                </div>
              </div>
              <div className="absolute top-[50%] left-[60%]">
                <div className="relative group cursor-pointer pointer-events-auto">
                  <MapPin className="text-emerald-600 fill-emerald-100 drop-shadow-md" size={28} />
                  <div className="absolute -top-10 -left-8 bg-slate-900 text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 shadow-xl">
                    V-005 (Available)
                  </div>
                </div>
              </div>
              <div className="absolute top-[20%] left-[70%]">
                <div className="relative group cursor-pointer pointer-events-auto">
                  <MapPin className="text-amber-600 fill-amber-100 drop-shadow-md" size={28} />
                </div>
              </div>
              <div className="absolute top-[60%] left-[30%]">
                <div className="relative group cursor-pointer pointer-events-auto">
                  <MapPin className="text-blue-600 fill-blue-100 drop-shadow-md" size={32} />
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute bottom-4 right-4 flex flex-col gap-2 pointer-events-auto">
                <button className="bg-white p-2 rounded-xl shadow-md text-slate-700 hover:text-blue-600 transition-colors"><span className="text-lg font-bold leading-none">+</span></button>
                <button className="bg-white p-2 rounded-xl shadow-md text-slate-700 hover:text-blue-600 transition-colors"><span className="text-lg font-bold leading-none">-</span></button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Utilization Chart */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Fleet Utilization</h2>
                </div>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={utilizationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="active" stroke="#3B82F6" strokeWidth={3} fillOpacity={1} fill="url(#colorActive)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Fuel Analytics */}
            <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Fuel Consumption</h2>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Droplets size={20} /></div>
              </div>
              <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fuelAnalyticsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94A3B8', fontSize: 12 }} />
                    <Tooltip cursor={{fill: '#F8FAFC'}} contentStyle={{ borderRadius: '16px', border: '1px solid #E2E8F0' }} />
                    <Bar dataKey="consumption" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Trips */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Recent Trips</h2>
              <Link to="/app/trips" className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                View all <ArrowRight size={16} />
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/50 text-slate-500 font-semibold">
                  <tr>
                    <th className="px-6 py-4">Trip ID</th>
                    <th className="px-6 py-4">Driver</th>
                    <th className="px-6 py-4">Route</th>
                    <th className="px-6 py-4">Progress</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/80">
                  {recentTrips.map((trip) => (
                    <tr key={trip.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-900">{trip.id}</td>
                      <td className="px-6 py-4 text-slate-600 font-medium">{trip.driver}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-slate-600 font-medium">
                          <span className="truncate max-w-[100px]">{trip.origin}</span>
                          <ArrowRight size={14} className="text-slate-400 shrink-0" />
                          <span className="truncate max-w-[100px]">{trip.destination}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-32 flex items-center gap-3">
                          <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className={cn("h-full rounded-full transition-all duration-1000", trip.progress === 100 ? "bg-emerald-500" : "bg-blue-600")}
                              style={{ width: `${trip.progress}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-slate-500">{trip.progress}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1.5 rounded-full text-xs font-bold tracking-wide",
                          trip.status === 'Completed' 
                            ? "bg-emerald-50 text-emerald-700" 
                            : "bg-blue-50 text-blue-700"
                        )}>
                          {trip.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Side Column (Alerts, Weather, Timeline) */}
        <div className="space-y-6">
          
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-blue-900 to-indigo-900 rounded-3xl border border-blue-800 shadow-lg p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <CloudSun size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={16} className="text-blue-300" />
                <span className="text-sm font-medium text-blue-200">{weatherData.location}</span>
              </div>
              <div className="flex items-end gap-4 my-4">
                <span className="text-5xl font-bold tracking-tighter">{weatherData.temp}°</span>
                <div className="mb-1">
                  <div className="font-semibold">{weatherData.condition}</div>
                  <div className="text-xs text-blue-300 flex items-center gap-1"><Wind size={12} /> {weatherData.wind}</div>
                </div>
              </div>
              <p className="text-sm text-blue-200/80 leading-relaxed border-t border-blue-800/50 pt-4 mt-2">
                {weatherData.forecast}
              </p>
            </div>
          </div>

          {/* Live Alerts */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-500" />
              Live Alerts
            </h2>
            <div className="space-y-4">
              {liveAlerts.map(alert => (
                <div key={alert.id} className="flex gap-4 items-start p-3 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                  <div className={cn("w-2 h-2 mt-2 rounded-full shrink-0", alert.severity === 'warning' ? 'bg-red-500' : 'bg-amber-500')} />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{alert.type}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">{alert.message}</p>
                    <span className="text-xs font-semibold text-slate-400 mt-1 block">{alert.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance Reminders */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Wrench size={20} className="text-slate-600" />
              Maintenance Due
            </h2>
            <div className="space-y-3">
              {maintenanceAlerts.map(alert => (
                <div key={alert.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white shadow-sm border border-slate-100 flex items-center justify-center font-bold text-sm text-slate-700">
                      {alert.vehicle.split('-')[1]}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{alert.issue}</div>
                      <div className="text-xs font-medium text-slate-500">{alert.date}</div>
                    </div>
                  </div>
                  <span className={cn("text-xs font-bold px-2 py-1 rounded-md", 
                    alert.priority === 'High' ? "bg-red-100 text-red-700" : 
                    alert.priority === 'Medium' ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-700"
                  )}>
                    {alert.priority}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Clock size={20} className="text-slate-600" />
              Activity Timeline
            </h2>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-slate-200 before:to-transparent">
              {activityTimeline.map((item, index) => (
                <div key={item.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                  <div className={cn(
                    "flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10",
                    item.type === 'success' ? 'bg-emerald-500' :
                    item.type === 'warning' ? 'bg-amber-500' :
                    item.type === 'info' ? 'bg-blue-500' : 'bg-slate-400'
                  )}>
                    <CheckCircle2 size={16} className="text-white opacity-90" />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                      <time className="text-xs font-semibold text-slate-400">{item.time}</time>
                    </div>
                    <p className="text-sm text-slate-500">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}