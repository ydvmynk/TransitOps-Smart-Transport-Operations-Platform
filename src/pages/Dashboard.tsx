import { 
  Truck, 
  CheckCircle2, 
  Wrench, 
  MapPin, 
  Users,
  ArrowRight,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '../components/Layout';
import { fleetStatus, utilizationData, recentTrips } from '../data/mockData';
import { Link } from 'react-router-dom';

function MetricCard({ title, value, icon: Icon, trend, trendValue, colorClass }: any) {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", colorClass)}>
          <Icon size={20} />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900">{value}</span>
        {trend && (
          <span className={cn("text-sm font-medium", trend === 'up' ? "text-emerald-600" : "text-red-600")}>
            {trend === 'up' ? '+' : '-'}{trendValue}
          </span>
        )}
      </div>
    </div>
  );
}

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
        <div className="flex items-center gap-3">
          <select className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm">
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>This month</option>
          </select>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm">
            Download Report
          </button>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard 
          title="Active Vehicles" 
          value={fleetStatus.active} 
          icon={Truck} 
          trend="up" 
          trendValue="12%"
          colorClass="bg-blue-50 text-blue-600"
        />
        <MetricCard 
          title="Available Vehicles" 
          value={fleetStatus.available} 
          icon={CheckCircle2} 
          colorClass="bg-emerald-50 text-emerald-600"
        />
        <MetricCard 
          title="In Maintenance" 
          value={fleetStatus.maintenance} 
          icon={Wrench} 
          trend="down" 
          trendValue="2"
          colorClass="bg-amber-50 text-amber-600"
        />
        <MetricCard 
          title="Drivers On Duty" 
          value="34" 
          icon={Users} 
          trend="up" 
          trendValue="4%"
          colorClass="bg-purple-50 text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Fleet Utilization</h2>
              <p className="text-sm text-slate-500 mt-1">Active vs Idle vehicles over time</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-600"></span>
                <span className="text-sm font-medium text-slate-600">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-slate-200"></span>
                <span className="text-sm font-medium text-slate-600">Idle</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] min-h-[300px] w-full">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={utilizationData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748B', fontSize: 12 }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748B', fontSize: 12 }} 
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ stroke: '#94A3B8', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="active" 
                  stroke="#2563EB" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorActive)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="idle" 
                  stroke="#CBD5E1" 
                  strokeWidth={2}
                  fill="none" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Side Panel */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-semibold text-slate-900 mb-6">Active Operations</h2>
          
          <div className="space-y-6 flex-1">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">24 Active Trips</h4>
                <p className="text-sm text-slate-500 mt-1">18 on schedule, 4 delayed, 2 loading.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <Activity size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">System Status</h4>
                <p className="text-sm text-slate-500 mt-1">All telematics systems operational. GPS latency &lt; 200ms.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                <Wrench size={20} />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-900">Pending Maintenance</h4>
                <p className="text-sm text-slate-500 mt-1">3 vehicles scheduled for routine service this week.</p>
              </div>
            </div>
          </div>
          
          <button className="w-full mt-6 py-2.5 rounded-lg border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            View All Operations
          </button>
        </div>
      </div>

      {/* Recent Trips Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent Trips</h2>
          <Link to="/app/trips" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 font-medium">
              <tr>
                <th className="px-6 py-3">Trip ID</th>
                <th className="px-6 py-3">Driver</th>
                <th className="px-6 py-3">Vehicle</th>
                <th className="px-6 py-3">Route</th>
                <th className="px-6 py-3">Progress</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentTrips.map((trip) => (
                <tr key={trip.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{trip.id}</td>
                  <td className="px-6 py-4 text-slate-600">{trip.driver}</td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-2">
                      <Truck size={14} className="text-slate-400" />
                      {trip.vehicle}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-slate-600">
                      <span>{trip.origin}</span>
                      <ArrowRight size={14} className="text-slate-400" />
                      <span>{trip.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-32 flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", trip.progress === 100 ? "bg-emerald-500" : "bg-blue-600")}
                          style={{ width: `${trip.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-500">{trip.progress}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-xs font-medium",
                      trip.status === 'Completed' 
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200/60" 
                        : "bg-blue-50 text-blue-700 border border-blue-200/60"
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
  );
}