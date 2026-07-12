import { useState } from 'react';
import { 
  Wrench, 
  Settings, 
  Activity, 
  Calendar, 
  Thermometer, 
  Battery, 
  Disc3, 
  CircleDashed,
  Plus,
  AlertTriangle,
  CheckCircle2,
  TrendingDown,
  BarChart3,
  Clock
} from 'lucide-react';
import { vehicleDiagnostics, maintenanceSchedule, maintenanceCosts, serviceTimeline, vehicles } from '../data/mockData';
import { cn } from '../components/Layout';

export function Maintenance() {
  const [selectedVehicle, setSelectedVehicle] = useState(vehicleDiagnostics[0]);

  // Overall stats
  const avgHealth = Math.round(vehicleDiagnostics.reduce((acc, curr) => acc + curr.overallHealth, 0) / vehicleDiagnostics.length);
  const scheduledTasks = maintenanceSchedule.filter(t => t.status === 'Scheduled').length;
  
  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Fleet Maintenance</h1>
          <p className="text-slate-500 mt-1">Diagnostic center, service schedules, and health tracking.</p>
        </div>
        <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
          <Wrench size={18} />
          Add Maintenance Record
        </button>
      </div>

      {/* Top Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-6 text-white shadow-xl shadow-blue-900/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <Activity size={100} />
          </div>
          <div className="relative z-10">
            <h3 className="text-blue-100 font-semibold mb-2">Fleet Health Score</h3>
            <div className="flex items-end gap-3">
              <span className="text-5xl font-bold">{avgHealth}</span>
              <span className="text-blue-200 font-medium mb-1">/ 100</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-sm text-blue-100 bg-blue-500/30 w-fit px-3 py-1.5 rounded-lg border border-blue-400/30">
              <TrendingDown size={16} /> 2% from last month
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-semibold">Scheduled Services</h3>
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
              <Calendar size={20} />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900">{scheduledTasks}</div>
            <p className="text-sm font-medium text-slate-400 mt-1">Tasks scheduled for next 7 days</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-semibold">Monthly Cost (Parts & Labor)</h3>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <BarChart3 size={20} />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-slate-900">${maintenanceCosts[maintenanceCosts.length - 1].parts + maintenanceCosts[maintenanceCosts.length - 1].labor}</div>
            <p className="text-sm font-medium text-slate-400 mt-1">Total spend for {maintenanceCosts[maintenanceCosts.length - 1].month}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Vehicle Health Deep Dive */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Vehicle Diagnostics</h2>
                <p className="text-slate-500 text-sm mt-1">Select a vehicle to view real-time telemetry.</p>
              </div>
              <select 
                className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                value={selectedVehicle.id}
                onChange={(e) => setSelectedVehicle(vehicleDiagnostics.find(v => v.id === e.target.value) || vehicleDiagnostics[0])}
              >
                {vehicleDiagnostics.map(v => (
                  <option key={v.id} value={v.id}>{v.id} - {vehicles.find(veh => veh.id === v.id)?.name}</option>
                ))}
              </select>
            </div>

            {/* Diagnostic Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              
              {/* Oil Life */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center text-center">
                <Settings className="text-slate-400 mb-3" size={24} />
                <div className="relative w-16 h-16 mb-2">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" className="text-slate-200" />
                    <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="6" fill="transparent" 
                      className={selectedVehicle.oilLife > 20 ? "text-blue-500" : "text-red-500"}
                      strokeDasharray={2 * Math.PI * 28}
                      strokeDashoffset={2 * Math.PI * 28 * (1 - selectedVehicle.oilLife / 100)}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-slate-700">
                    {selectedVehicle.oilLife}%
                  </div>
                </div>
                <h4 className="text-xs font-bold text-slate-500 uppercase">Oil Life</h4>
              </div>

              {/* Brake Pad */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center text-center">
                <Disc3 className="text-slate-400 mb-3" size={24} />
                <div className="w-full flex-1 flex flex-col justify-center px-2 mb-2">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className={selectedVehicle.brakePad > 30 ? "text-emerald-600" : "text-red-600"}>{selectedVehicle.brakePad}%</span>
                  </div>
                  <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full", selectedVehicle.brakePad > 30 ? "bg-emerald-500" : "bg-red-500")} style={{ width: `${selectedVehicle.brakePad}%` }} />
                  </div>
                </div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mt-auto">Brake Pad</h4>
              </div>

              {/* Battery */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center text-center justify-between">
                <Battery className={selectedVehicle.batteryVoltage > 12.0 ? "text-emerald-500 mb-2" : "text-red-500 mb-2"} size={28} />
                <div>
                  <div className="text-2xl font-bold text-slate-900">{selectedVehicle.batteryVoltage}V</div>
                  <div className={cn("text-xs font-semibold", selectedVehicle.batteryVoltage > 12.0 ? "text-emerald-600" : "text-red-600")}>
                    {selectedVehicle.batteryVoltage > 12.0 ? "Optimal" : "Check Battery"}
                  </div>
                </div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mt-2">Battery</h4>
              </div>

              {/* Engine Temp */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 flex flex-col items-center text-center justify-between">
                <Thermometer className={selectedVehicle.engineTemp < 210 ? "text-blue-500 mb-2" : "text-red-500 mb-2"} size={28} />
                <div>
                  <div className="text-2xl font-bold text-slate-900">{selectedVehicle.engineTemp}°F</div>
                  <div className={cn("text-xs font-semibold", selectedVehicle.engineTemp < 210 ? "text-blue-600" : "text-red-600")}>
                    {selectedVehicle.engineTemp < 210 ? "Normal" : "Overheating"}
                  </div>
                </div>
                <h4 className="text-xs font-bold text-slate-500 uppercase mt-2">Engine Temp</h4>
              </div>

            </div>

            {/* Tire Tread Depth (Tesla Style) */}
            <div className="mt-6 bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-6 flex items-center gap-2">
                <CircleDashed size={18} className="text-slate-400" /> Tire Tread Depth (in 32nds)
              </h4>
              <div className="flex justify-around items-center max-w-md mx-auto">
                {/* Front Left */}
                <div className="text-center">
                  <div className={cn("text-lg font-bold mb-2", selectedVehicle.tireTread.frontLeft > 4 ? "text-emerald-600" : "text-red-600")}>{selectedVehicle.tireTread.frontLeft}</div>
                  <div className="w-12 h-20 bg-slate-200 rounded-md border-2 border-slate-300 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 right-0 bg-slate-700 opacity-20" style={{height: `${(selectedVehicle.tireTread.frontLeft / 10)*100}%`}}></div>
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-2">FL</div>
                </div>
                
                {/* Car Outline / Divider */}
                <div className="w-16 h-32 border-2 border-slate-300 rounded-3xl opacity-30"></div>

                {/* Front Right */}
                <div className="text-center">
                  <div className={cn("text-lg font-bold mb-2", selectedVehicle.tireTread.frontRight > 4 ? "text-emerald-600" : "text-red-600")}>{selectedVehicle.tireTread.frontRight}</div>
                  <div className="w-12 h-20 bg-slate-200 rounded-md border-2 border-slate-300 relative overflow-hidden">
                    <div className="absolute bottom-0 left-0 right-0 bg-slate-700 opacity-20" style={{height: `${(selectedVehicle.tireTread.frontRight / 10)*100}%`}}></div>
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-2">FR</div>
                </div>
              </div>
            </div>

          </div>

          {/* Maintenance History Table */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
             <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Fleet Service History</h2>
              <button className="text-sm font-bold text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Vehicle</th>
                    <th className="px-6 py-4">Service</th>
                    <th className="px-6 py-4">Type</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/80">
                  {serviceTimeline.map(record => (
                    <tr key={record.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-medium text-slate-700">{record.date}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">{record.vehicle}</td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-800">{record.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{record.description}</div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                          record.type === 'repair' ? "bg-red-50 text-red-600 border border-red-100" :
                          record.type === 'inspection' ? "bg-blue-50 text-blue-600 border border-blue-100" :
                          "bg-emerald-50 text-emerald-600 border border-emerald-100"
                        )}>
                          {record.type}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Schedule & Timeline */}
        <div className="space-y-8">
          
          {/* Upcoming Schedule */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <Calendar className="text-blue-500" size={20} /> Upcoming Schedule
            </h2>
            <div className="space-y-4">
              {maintenanceSchedule.map(task => (
                <div key={task.id} className="p-4 rounded-2xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/30 transition-colors group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-slate-900">{task.vehicle}</span>
                    <span className={cn(
                      "text-[10px] font-bold px-2 py-1 rounded-md border",
                      task.status === 'In Progress' ? "bg-orange-50 text-orange-600 border-orange-200" : "bg-slate-50 text-slate-600 border-slate-200"
                    )}>{task.status}</span>
                  </div>
                  <div className="text-sm font-semibold text-slate-700 mb-1">{task.task}</div>
                  <div className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Clock size={12} /> {task.date}
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-500 font-bold text-sm hover:border-slate-300 hover:text-slate-700 transition-colors">
              Schedule Service
            </button>
          </div>

          {/* Cost Analytics Chart Placeholder */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <BarChart3 className="text-emerald-500" size={20} /> Cost Analytics
            </h2>
            <div className="h-48 flex items-end gap-2 px-2 pb-2 border-b border-slate-100">
              {maintenanceCosts.map((cost, idx) => {
                const maxCost = 15000;
                const total = cost.parts + cost.labor;
                const partsHeight = (cost.parts / maxCost) * 100;
                const laborHeight = (cost.labor / maxCost) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col justify-end items-center gap-1 group">
                    <div className="w-full max-w-[24px] flex flex-col justify-end rounded-t-sm overflow-hidden opacity-80 group-hover:opacity-100 transition-opacity">
                      <div className="bg-slate-300 w-full" style={{ height: `${laborHeight}%` }}></div>
                      <div className="bg-slate-800 w-full" style={{ height: `${partsHeight}%` }}></div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center justify-between px-2 mt-3 text-xs font-bold text-slate-400">
              {maintenanceCosts.map(c => <span key={c.month}>{c.month}</span>)}
            </div>
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-slate-100 justify-center text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-slate-800"></div> Parts</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-slate-300"></div> Labor</div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
