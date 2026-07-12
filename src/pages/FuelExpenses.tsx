import { useState } from 'react';
import { 
  Fuel, 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Plus, 
  Activity, 
  BarChart3, 
  PieChart, 
  ArrowRight,
  Filter,
  Search,
  FileText
} from 'lucide-react';
import { 
  fuelLogs, 
  expenseHistory, 
  expenseCategories, 
  vehicleFuelComparison 
} from '../data/mockData';
import { cn } from '../components/Layout';

export function FuelExpenses() {
  const [activeTab, setActiveTab] = useState<'fuel' | 'expenses'>('fuel');

  const totalFuelSpend = expenseCategories.find(c => c.name === 'Fuel')?.amount || 0;
  const totalOpCost = expenseCategories.reduce((acc, curr) => acc + curr.amount, 0);
  const avgFleetMpg = 8.4;
  const avgCostPerMile = 0.58;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Fuel & Expenses</h1>
          <p className="text-slate-500 mt-1">Financial analytics, fuel logs, and operational costs.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            <Plus size={18} />
            Add Expense
          </button>
          <button className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
            <Fuel size={18} />
            Add Fuel Log
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-3xl p-6 text-white shadow-xl shadow-indigo-900/10 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
            <DollarSign size={100} />
          </div>
          <div className="relative z-10">
            <div className="text-indigo-100 font-semibold text-sm mb-2">Total Op Cost (YTD)</div>
            <div className="text-4xl font-bold">${totalOpCost.toLocaleString()}</div>
            <div className="mt-4 flex items-center gap-2 text-xs font-semibold bg-indigo-700/30 w-fit px-2.5 py-1 rounded-lg border border-indigo-400/30">
              <TrendingDown size={14} className="text-emerald-300" /> 4.2% vs last year
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-semibold text-sm">Monthly Fuel Spend</h3>
            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
              <Fuel size={20} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">${totalFuelSpend.toLocaleString()}</div>
            <p className="text-xs font-medium text-slate-400 mt-1 flex items-center gap-1">
              <TrendingUp size={12} className="text-red-500" /> +1.5% from last month
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-semibold text-sm">Fleet Avg Efficiency</h3>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <Activity size={20} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">{avgFleetMpg} <span className="text-lg text-slate-400">MPG</span></div>
            <p className="text-xs font-medium text-slate-400 mt-1 flex items-center gap-1">
              <TrendingUp size={12} className="text-emerald-500" /> +0.2 MPG from last month
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div className="flex justify-between items-start">
            <h3 className="text-slate-500 font-semibold text-sm">Avg Cost Per Mile</h3>
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600">
              <BarChart3 size={20} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-slate-900">${avgCostPerMile}</div>
            <p className="text-xs font-medium text-slate-400 mt-1 flex items-center gap-1">
              <TrendingDown size={12} className="text-emerald-500" /> -0.02 from last month
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Analytics */}
        <div className="lg:col-span-1 space-y-8">
          
          {/* Expense Breakdown */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
              <PieChart className="text-indigo-500" size={20} /> Expense Breakdown
            </h2>
            <div className="space-y-4">
              {expenseCategories.map(cat => (
                <div key={cat.name}>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-slate-700 flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }}></div>
                      {cat.name}
                    </span>
                    <span className="text-slate-900">${cat.amount.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Efficiency Leaderboard */}
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Efficiency Leaderboard</h2>
            <div className="space-y-3">
              {vehicleFuelComparison.map((veh, index) => (
                <div key={veh.id} className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 shadow-sm">
                      #{index + 1}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{veh.id}</div>
                      <div className="text-xs font-medium text-slate-500 truncate w-24">{veh.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-emerald-600 text-sm">{veh.mpg} MPG</div>
                    <div className="text-xs font-semibold text-slate-400">${veh.costPerMile}/mi</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Data Tables */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col h-full">
            
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex bg-slate-200/50 p-1 rounded-xl">
                <button 
                  onClick={() => setActiveTab('fuel')}
                  className={cn("px-4 py-2 rounded-lg text-sm font-bold transition-all", activeTab === 'fuel' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                  Fuel Logs
                </button>
                <button 
                  onClick={() => setActiveTab('expenses')}
                  className={cn("px-4 py-2 rounded-lg text-sm font-bold transition-all", activeTab === 'expenses' ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                  Expense History
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg shadow-sm"><Search size={16} /></button>
                <button className="p-2 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg shadow-sm"><Filter size={16} /></button>
              </div>
            </div>

            <div className="overflow-x-auto flex-1">
              {activeTab === 'fuel' ? (
                <table className="w-full text-sm text-left">
                  <thead className="bg-white text-slate-500 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Vehicle & Driver</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Volume</th>
                      <th className="px-6 py-4 text-right">Total Cost</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {fuelLogs.map(log => (
                      <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-500">{log.date}</td>
                        <td className="px-6 py-4">
                          <div className="font-bold text-slate-900">{log.vehicle}</div>
                          <div className="text-xs font-semibold text-slate-500 mt-0.5">{log.driver}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 font-medium text-slate-600">
                            <Fuel size={14} className="text-slate-400"/>
                            {log.location}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-700">{log.gallons} gal</td>
                        <td className="px-6 py-4 text-right">
                          <span className="font-bold text-slate-900">${log.cost.toFixed(2)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-sm text-left">
                  <thead className="bg-white text-slate-500 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4">Category</th>
                      <th className="px-6 py-4">Description</th>
                      <th className="px-6 py-4">Entity</th>
                      <th className="px-6 py-4 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {expenseHistory.map(exp => (
                      <tr key={exp.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-500">{exp.date}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider",
                            exp.category === 'Tolls' ? "bg-amber-50 text-amber-600 border border-amber-100" :
                            exp.category === 'Maintenance' ? "bg-emerald-50 text-emerald-600 border border-emerald-100" :
                            exp.category === 'Software' ? "bg-indigo-50 text-indigo-600 border border-indigo-100" :
                            "bg-slate-50 text-slate-600 border border-slate-100"
                          )}>
                            {exp.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-700">
                          <div className="flex items-center gap-2">
                            <FileText size={14} className="text-slate-400" />
                            {exp.description}
                          </div>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900">{exp.vehicle}</td>
                        <td className="px-6 py-4 text-right">
                          <span className="font-bold text-slate-900">${exp.amount.toFixed(2)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 text-center">
              <button className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-1 w-full">
                View All Records <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
