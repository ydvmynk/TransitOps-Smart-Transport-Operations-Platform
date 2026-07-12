import { useState, useMemo } from 'react';
import { 
  Users, 
  UserPlus, 
  Search,
  Filter,
  MoreVertical,
  X,
  AlertTriangle,
  ShieldCheck,
  CheckCircle2,
  Clock,
  CarFront,
  Phone,
  FileText,
  Activity,
  Award
} from 'lucide-react';
import { drivers } from '../data/mockData';
import { cn } from '../components/Layout';

export function Drivers() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedDriver, setSelectedDriver] = useState<any | null>(null);

  // KPIs
  const totalDrivers = drivers.length;
  const onDutyDrivers = drivers.filter(d => d.status === 'On Duty').length;
  const offDutyDrivers = drivers.filter(d => d.status === 'Off Duty').length;
  const suspendedDrivers = drivers.filter(d => d.status === 'Suspended').length;

  // Alerts
  const expiringLicenses = drivers.filter(d => {
    const expiryDate = new Date(d.licenseExpiry);
    const today = new Date('2026-07-12');
    const diffTime = Math.abs(expiryDate.getTime() - today.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays <= 45; // expiring within 45 days
  });

  // Highlight Cards (Top 3 by Safety Score)
  const topDrivers = [...drivers].sort((a, b) => b.safetyScore - a.safetyScore).slice(0, 3);

  // Filtered Table Data
  const filteredDrivers = useMemo(() => {
    return drivers.filter(d => {
      const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            d.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-8 relative pb-12">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Driver Management</h1>
          <p className="text-slate-500 mt-1">Manage personnel, track safety scores, and monitor compliance.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            Export Roster
          </button>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-blue-600/20 flex items-center gap-2">
            <UserPlus size={18} />
            Add Driver
          </button>
        </div>
      </div>

      {/* Alerts */}
      {expiringLicenses.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-4 shadow-sm animate-in fade-in duration-500">
          <div className="bg-orange-100 text-orange-600 p-2 rounded-xl shrink-0 mt-0.5">
            <AlertTriangle size={20} />
          </div>
          <div className="flex-1">
            <h3 className="text-orange-800 font-bold text-sm">Action Required: Expiring Licenses</h3>
            <p className="text-orange-700 text-sm mt-1">
              There are {expiringLicenses.length} driver(s) with licenses expiring in the next 45 days. Please ensure renewals are processed.
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              {expiringLicenses.map(d => (
                <span key={d.id} className="bg-white/60 text-orange-800 text-xs font-semibold px-2 py-1 rounded-md border border-orange-200/50">
                  {d.name} (Exp: {d.licenseExpiry})
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600"><Users size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{totalDrivers}</div>
            <div className="text-sm font-medium text-slate-500">Total Drivers</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><CheckCircle2 size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{onDutyDrivers}</div>
            <div className="text-sm font-medium text-slate-500">On Duty</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400"><Clock size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{offDutyDrivers}</div>
            <div className="text-sm font-medium text-slate-500">Off Duty</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-50 flex items-center justify-center text-red-600"><ShieldCheck size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{suspendedDrivers}</div>
            <div className="text-sm font-medium text-slate-500">Suspended</div>
          </div>
        </div>
      </div>

      {/* Highlight Cards */}
      <div>
        <h2 className="text-lg font-bold text-slate-900 mb-4">Top Performers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topDrivers.map(driver => (
            <div 
              key={driver.id} 
              onClick={() => setSelectedDriver(driver)}
              className="bg-white rounded-3xl border border-slate-200/60 shadow-sm p-6 hover:shadow-lg transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-blue-100 flex items-center justify-center shadow-sm text-blue-700 font-bold text-xl group-hover:scale-105 transition-transform shrink-0">
                    {driver.name.split(' ').map((n: string) => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-lg">{driver.name}</h3>
                    <p className="text-sm font-medium text-slate-500">{driver.licenseCategory}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2 py-1 rounded-lg border border-emerald-100 flex items-center gap-1">
                    <Award size={12} /> {driver.safetyScore}
                  </div>
                  <span className="text-xs text-slate-400 font-semibold mt-1">{driver.experienceYears} yrs exp</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600 font-medium">
                  <Phone size={16} className="text-slate-400" />
                  {driver.phone}
                </div>
                <span className={cn(
                  "px-2.5 py-1 rounded-full text-xs font-bold",
                  driver.status === 'On Duty' ? "bg-blue-50 text-blue-700" :
                  driver.status === 'Off Duty' ? "bg-slate-100 text-slate-600" : "bg-red-50 text-red-700"
                )}>
                  {driver.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center gap-4 justify-between bg-slate-50/30">
          <div className="relative flex-1 w-full max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search driver by name or license..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200/80 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-2 bg-white border border-slate-200/80 rounded-xl px-3 py-1.5 shadow-sm">
              <Filter size={16} className="text-slate-400" />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-sm font-semibold text-slate-700 focus:outline-none py-1 cursor-pointer"
              >
                <option value="All">All Statuses</option>
                <option value="On Duty">On Duty</option>
                <option value="Off Duty">Off Duty</option>
                <option value="Suspended">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Driver</th>
                <th className="px-6 py-4">License Details</th>
                <th className="px-6 py-4">Assigned Vehicle</th>
                <th className="px-6 py-4">Safety Score</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80">
              {filteredDrivers.map((driver) => {
                const isExpiring = expiringLicenses.some(d => d.id === driver.id);
                return (
                  <tr key={driver.id} className="hover:bg-slate-50/50 transition-colors group cursor-pointer" onClick={() => setSelectedDriver(driver)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shadow-sm border border-slate-200 text-slate-600 font-bold shrink-0">
                          {driver.name.split(' ').map((n: string) => n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{driver.name}</div>
                          <div className="text-slate-500 font-medium text-xs flex items-center gap-1 mt-0.5"><Phone size={12}/> {driver.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-semibold text-slate-700">{driver.licenseNumber}</div>
                      <div className="flex items-center gap-1 mt-1">
                        <span className="text-xs font-medium text-slate-500">{driver.licenseCategory}</span>
                        <span className="text-slate-300">•</span>
                        <span className={cn("text-xs font-bold", isExpiring ? "text-orange-600" : "text-slate-500")}>Exp: {driver.licenseExpiry}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {driver.vehicle === 'None' ? (
                         <span className="text-slate-400 italic">Unassigned</span>
                      ) : (
                        <div className="flex items-center gap-2 text-slate-700 font-semibold">
                          <CarFront size={16} className="text-slate-400" /> {driver.vehicle}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col gap-1 w-24">
                        <div className="flex justify-between text-xs font-bold">
                          <span className={cn(driver.safetyScore >= 90 ? "text-emerald-600" : driver.safetyScore >= 80 ? "text-amber-600" : "text-red-600")}>
                            {driver.safetyScore}/100
                          </span>
                        </div>
                        <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full", driver.safetyScore >= 90 ? "bg-emerald-500" : driver.safetyScore >= 80 ? "bg-amber-500" : "bg-red-500")}
                            style={{ width: `${driver.safetyScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-3 py-1.5 rounded-full text-xs font-bold",
                        driver.status === 'On Duty' ? "bg-blue-50 text-blue-700" :
                        driver.status === 'Off Duty' ? "bg-slate-100 text-slate-600" : "bg-red-50 text-red-700"
                      )}>
                        {driver.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                        <MoreVertical size={20} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filteredDrivers.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
                <Search size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No drivers found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your search criteria.</p>
            </div>
          )}
        </div>
      </div>

      {/* Profile Drawer */}
      {selectedDriver && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedDriver(null)}
          />
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Header with Photo */}
            <div className="relative pt-12 pb-6 px-6 bg-slate-900 border-b border-slate-800 flex flex-col items-center text-center">
              <button 
                onClick={() => setSelectedDriver(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
              <div className="w-24 h-24 rounded-3xl bg-slate-700 shadow-lg border-4 border-slate-800 mb-4 flex items-center justify-center text-white text-3xl font-bold">
                {selectedDriver.name.split(' ').map((n: string) => n[0]).join('')}
              </div>
              <h2 className="text-2xl font-bold text-white">{selectedDriver.name}</h2>
              <div className="text-slate-400 font-medium text-sm mt-1">{selectedDriver.id} • {selectedDriver.experienceYears} Years Experience</div>
              <div className="mt-4 flex gap-2">
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-bold",
                  selectedDriver.status === 'On Duty' ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" :
                  selectedDriver.status === 'Off Duty' ? "bg-slate-700 text-slate-300 border border-slate-600" : "bg-red-500/20 text-red-300 border border-red-500/30"
                )}>
                  {selectedDriver.status}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Award size={12}/> Score: {selectedDriver.safetyScore}
                </span>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto bg-slate-50 p-6 space-y-6">
              {/* Contact Info */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Phone size={16} className="text-blue-600" /> Contact Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Phone Number</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Email</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.name.toLowerCase().replace(' ', '.')}@transitops.com</span>
                  </div>
                </div>
              </div>

              {/* License Info */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <FileText size={16} className="text-indigo-600" /> License Information
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">License Number</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.licenseNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Category</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.licenseCategory}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Expiry Date</span>
                    <span className={cn("font-bold", expiringLicenses.some(d => d.id === selectedDriver.id) ? "text-orange-600" : "text-slate-900")}>
                      {selectedDriver.licenseExpiry}
                    </span>
                  </div>
                </div>
              </div>

              {/* Performance */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Activity size={16} className="text-emerald-600" /> Activity & Performance
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Total Trips Completed</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.tripHistory.completed}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Total Miles Driven</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.tripHistory.totalMiles.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between mt-2 pt-2 border-t border-slate-100">
                    <span className="text-slate-500 font-medium">Current Assignment</span>
                    <span className="font-semibold text-slate-900">{selectedDriver.vehicle}</span>
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm">
                <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <FileText size={16} className="text-amber-600" /> Documents
                </h3>
                <div className="space-y-2">
                  {selectedDriver.documents.map((doc: any, i: number) => (
                    <div key={i} className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                      <span className="text-sm font-semibold text-slate-700">{doc.name}</span>
                      <span className={cn(
                        "text-xs font-bold px-2 py-1 rounded-md",
                        doc.status === 'Valid' ? "bg-emerald-100 text-emerald-700" :
                        doc.status === 'Invalid' ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"
                      )}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
