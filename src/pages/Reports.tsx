import { useState } from 'react';
import { 
  Download, 
  FileText, 
  Filter, 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Activity, 
  DollarSign,
  Calendar,
  MapPin,
  Truck
} from 'lucide-react';
import { 
  revenueVsCost, 
  driverPerformanceMetrics, 
  vehicleROI,
  expenseCategories
} from '../data/mockData';
import { cn } from '../components/Layout';

export function Reports() {
  const totalRev = revenueVsCost.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalCost = revenueVsCost.reduce((acc, curr) => acc + curr.cost, 0);
  const netMargin = ((totalRev - totalCost) / totalRev) * 100;
  
  const maxRevenue = Math.max(...revenueVsCost.map(d => d.revenue));

  // Dummy heatmap data (days x hours)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = ['6a', '9a', '12p', '3p', '6p', '9p'];
  
  const generateIntensity = () => Math.floor(Math.random() * 100);

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header & Global Filters */}
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Analytics & Reports</h1>
          <p className="text-slate-500 mt-1">High-level business intelligence and fleet performance.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Filters */}
          <div className="flex bg-white border border-slate-200 rounded-xl shadow-sm p-1">
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
              <Calendar size={16} /> Last 12 Months
            </button>
            <div className="w-px bg-slate-200 mx-1"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
              <MapPin size={16} /> All Regions
            </button>
            <div className="w-px bg-slate-200 mx-1"></div>
            <button className="flex items-center gap-2 px-3 py-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 rounded-lg transition-colors">
              <Truck size={16} /> All Vehicles
            </button>
          </div>
          
          {/* Export Actions */}
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <FileText size={18} /> Export CSV
          </button>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
            <Download size={18} /> Export PDF
          </button>
        </div>
      </div>

      {/* Executive KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        
        {/* Total Revenue */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-5 group-hover:scale-110 transition-transform text-blue-600">
            <DollarSign size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-slate-500 font-semibold text-sm">Total Revenue (YTD)</h3>
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600"><DollarSign size={16}/></div>
            </div>
            <div className="text-3xl font-bold text-slate-900">${(totalRev / 1000000).toFixed(2)}M</div>
            <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-md">
              <TrendingUp size={14} /> +12.5% YoY
            </div>
          </div>
        </div>

        {/* Net Margin */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-3xl p-6 border border-slate-700 shadow-xl shadow-slate-900/20 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform text-white">
            <PieChart size={120} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-slate-300 font-semibold text-sm">Net Profit Margin</h3>
              <div className="w-8 h-8 rounded-lg bg-slate-700/50 flex items-center justify-center text-slate-200"><Activity size={16}/></div>
            </div>
            <div className="text-3xl font-bold text-white">{netMargin.toFixed(1)}%</div>
            <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-400/10 w-fit px-2 py-1 rounded-md border border-emerald-400/20">
              <TrendingUp size={14} /> +2.1% YoY
            </div>
          </div>
        </div>

        {/* Fleet Utilization */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-slate-500 font-semibold text-sm">Avg Fleet Utilization</h3>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600"><BarChart3 size={16}/></div>
            </div>
            <div className="text-3xl font-bold text-slate-900">84%</div>
            <div className="mt-4 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: '84%' }}></div>
            </div>
          </div>
        </div>

        {/* Cost Per Mile */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-slate-500 font-semibold text-sm">Avg Cost Per Mile</h3>
              <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600"><Activity size={16}/></div>
            </div>
            <div className="text-3xl font-bold text-slate-900">$1.42</div>
            <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-600 bg-red-50 w-fit px-2 py-1 rounded-md">
              <TrendingUp size={14} /> +$0.05 vs target
            </div>
          </div>
        </div>

      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Revenue vs Operational Cost (Line/Area Chart) */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Revenue vs. Cost</h2>
              <p className="text-xs text-slate-500 font-medium mt-1">7 Month Financial Trend</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Revenue</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-slate-800"></div> Cost</div>
            </div>
          </div>
          
          <div className="flex-1 relative min-h-[250px] flex items-end justify-between px-4 pb-6 border-b border-slate-100">
            {/* Y-Axis lines (background) */}
            <div className="absolute inset-0 flex flex-col justify-between pb-6 pointer-events-none">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="w-full border-t border-slate-100 border-dashed"></div>
              ))}
            </div>

            {/* Custom SVG Line Chart */}
            <svg className="absolute inset-0 w-full h-[calc(100%-24px)] overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              
              {/* Build paths programmatically */}
              {(() => {
                const w = 100 / (revenueVsCost.length - 1);
                const getCoords = (data: any[], key: string) => {
                  return data.map((d, i) => {
                    const x = i * w;
                    const y = 100 - (d[key] / maxRevenue) * 100;
                    return `${x}%,${y}%`;
                  }).join(' L ');
                };

                const revPath = `M 0%,${100 - (revenueVsCost[0].revenue/maxRevenue)*100}% L ` + getCoords(revenueVsCost, 'revenue');
                const revArea = revPath + ` L 100%,100% L 0%,100% Z`;
                
                const costPath = `M 0%,${100 - (revenueVsCost[0].cost/maxRevenue)*100}% L ` + getCoords(revenueVsCost, 'cost');

                return (
                  <>
                    <path d={revArea} fill="url(#revGrad)" />
                    <path d={revPath} fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d={costPath} fill="none" stroke="#1e293b" strokeWidth="3" strokeDasharray="6,6" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Data Points */}
                    {revenueVsCost.map((d, i) => (
                      <g key={i}>
                        <circle cx={`${i * w}%`} cy={`${100 - (d.revenue/maxRevenue)*100}%`} r="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
                        <circle cx={`${i * w}%`} cy={`${100 - (d.cost/maxRevenue)*100}%`} r="4" fill="#ffffff" stroke="#1e293b" strokeWidth="2" />
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>
          </div>
          <div className="flex justify-between px-4 mt-4 text-xs font-bold text-slate-400 uppercase tracking-wider">
            {revenueVsCost.map(d => <span key={d.month}>{d.month}</span>)}
          </div>
        </div>

        {/* Fleet Utilization Heatmap */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-1">Fleet Utilization Heatmap</h2>
          <p className="text-xs text-slate-500 font-medium mb-6">Active vehicles by hour & day</p>
          
          <div className="flex">
            {/* Y-axis Labels */}
            <div className="flex flex-col justify-between text-[10px] font-bold text-slate-400 uppercase pr-3 py-1">
              {days.map(d => <div key={d} className="h-6 flex items-center">{d}</div>)}
            </div>
            
            {/* Heatmap Grid */}
            <div className="flex-1 flex flex-col gap-1">
              {days.map((day, i) => (
                <div key={day} className="flex gap-1 h-6">
                  {hours.map((hour, j) => {
                    // Generate stable but somewhat random looking intensity based on indices
                    const intensity = ((i * 13 + j * 7) % 100);
                    let colorClass = "bg-blue-50";
                    if (intensity > 80) colorClass = "bg-blue-600";
                    else if (intensity > 50) colorClass = "bg-blue-400";
                    else if (intensity > 25) colorClass = "bg-blue-200";
                    
                    return (
                      <div key={hour} className={cn("flex-1 rounded-sm transition-opacity hover:opacity-75 cursor-pointer", colorClass)} title={`${day} ${hour}: ${intensity}% active`}></div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
          {/* X-axis Labels */}
          <div className="flex ml-7 mt-2 gap-1 text-[10px] font-bold text-slate-400">
            {hours.map(h => <div key={h} className="flex-1 text-center">{h}</div>)}
          </div>

          <div className="mt-8">
             <h2 className="text-lg font-bold text-slate-900 mb-4">Expense Breakdown</h2>
             <div className="flex items-center gap-6">
               <div className="w-24 h-24 relative shrink-0">
                 <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                    <circle cx="50" cy="50" r="40" stroke="#f1f5f9" strokeWidth="16" fill="transparent" />
                    {/* Simplified manual donut slices for illustration */}
                    <circle cx="50" cy="50" r="40" stroke="#3b82f6" strokeWidth="16" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.65)} />
                    <circle cx="50" cy="50" r="40" stroke="#10b981" strokeWidth="16" fill="transparent" strokeDasharray="251.2" strokeDashoffset={251.2 * (1 - 0.20)} transform="rotate(234 50 50)" />
                 </svg>
               </div>
               <div className="flex-1 space-y-2">
                 {expenseCategories.slice(0,3).map(cat => (
                   <div key={cat.name} className="flex justify-between items-center text-xs font-bold">
                     <span className="text-slate-600 flex items-center gap-1.5">
                       <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }}></span>
                       {cat.name}
                     </span>
                     <span className="text-slate-900">{cat.percentage}%</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>

        </div>
      </div>

      {/* Bottom Data Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Vehicle ROI Leaderboard */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Vehicle ROI Analysis</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Top performing assets</p>
            </div>
            <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="p-6 space-y-6">
            {vehicleROI.map(veh => {
              const roi = ((veh.revenueGenerated - veh.purchaseCost - veh.maintenanceCost) / veh.purchaseCost) * 100;
              return (
                <div key={veh.id}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-slate-900">{veh.id}</span>
                    <span className="text-emerald-600">+{roi.toFixed(1)}% ROI</span>
                  </div>
                  <div className="flex gap-1 h-3 rounded-full overflow-hidden bg-slate-100">
                    <div className="bg-slate-800" style={{ width: `${(veh.purchaseCost / veh.revenueGenerated)*100}%` }} title="Purchase Cost"></div>
                    <div className="bg-red-500" style={{ width: `${(veh.maintenanceCost / veh.revenueGenerated)*100}%` }} title="Maintenance"></div>
                    <div className="bg-emerald-500 flex-1" title="Profit Margin"></div>
                  </div>
                  <div className="flex justify-between mt-1 text-[10px] font-bold text-slate-400 uppercase">
                    <span>Costs</span>
                    <span>Revenue: ${(veh.revenueGenerated / 1000).toFixed(0)}k</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Driver Performance Matrix */}
        <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
           <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Driver Performance</h2>
              <p className="text-xs text-slate-500 font-medium mt-0.5">Safety & Efficiency Metrics</p>
            </div>
            <button className="text-xs font-bold text-blue-600 hover:text-blue-700">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100">
                <tr>
                  <th className="px-6 py-3">Driver</th>
                  <th className="px-6 py-3">Safety Score</th>
                  <th className="px-6 py-3">On-Time Rate</th>
                  <th className="px-6 py-3">Incidents</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {driverPerformanceMetrics.slice(0, 4).map(d => (
                  <tr key={d.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-900">{d.name}</div>
                      <div className="text-xs font-semibold text-slate-500">{d.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className={cn("font-bold", d.safetyScore > 90 ? "text-emerald-600" : "text-amber-600")}>{d.safetyScore}</div>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full", d.safetyScore > 90 ? "bg-emerald-500" : "bg-amber-500")} style={{width: `${d.safetyScore}%`}}></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-700">{d.onTimeRate}%</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2.5 py-1 rounded-md text-[10px] font-bold",
                        d.incidents === 0 ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                      )}>
                        {d.incidents} {d.incidents === 1 ? 'Incident' : 'Incidents'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
