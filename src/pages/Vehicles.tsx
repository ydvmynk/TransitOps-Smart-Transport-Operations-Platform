import { useState, useMemo } from 'react';
import { 
  Truck, 
  Plus, 
  Filter, 
  MoreVertical, 
  Search,
  X,
  ShieldAlert,
  Wrench,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { vehicles } from '../data/mockData';
import { cn } from '../components/Layout';

export function Vehicles() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Stats calculation
  const totalVehicles = vehicles.length;
  const activeVehicles = vehicles.filter(v => v.status === 'Active').length;
  const maintenanceVehicles = vehicles.filter(v => v.status === 'Maintenance').length;
  const availableVehicles = vehicles.filter(v => v.status === 'Available').length;

  // Filtering
  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.registrationNumber?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || v.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-8 relative">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Vehicles</h1>
          <p className="text-slate-500 mt-1">Manage, track, and maintain your fleet assets.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
            Export CSV
          </button>
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm shadow-blue-600/20 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Vehicle
          </button>
        </div>
      </div>

      {/* Fleet Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600"><Truck size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{totalVehicles}</div>
            <div className="text-sm font-medium text-slate-500">Total Assets</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600"><CheckCircle2 size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{activeVehicles}</div>
            <div className="text-sm font-medium text-slate-500">Active / En Route</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600"><ShieldAlert size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{availableVehicles}</div>
            <div className="text-sm font-medium text-slate-500">Available</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600"><Wrench size={24} /></div>
          <div>
            <div className="text-2xl font-bold text-slate-900">{maintenanceVehicles}</div>
            <div className="text-sm font-medium text-slate-500">In Maintenance</div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row items-center gap-4 justify-between bg-slate-50/30">
          <div className="relative flex-1 w-full max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input 
              type="text" 
              placeholder="Search by ID, name, or registration..." 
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
                <option value="Active">Active</option>
                <option value="Available">Available</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="px-6 py-4">Vehicle Details</th>
                <th className="px-6 py-4">Status & Health</th>
                <th className="px-6 py-4">Capacity & Type</th>
                <th className="px-6 py-4">Assignment</th>
                <th className="px-6 py-4">Mileage</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/80">
              {filteredVehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-slate-50/50 transition-colors group">
                  {/* Details */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors shadow-sm">
                        <Truck size={24} />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 text-base">{vehicle.name}</div>
                        <div className="text-slate-500 font-medium mt-0.5 flex items-center gap-2">
                          <span className="bg-slate-100 px-2 py-0.5 rounded text-xs">{vehicle.id}</span>
                          <span>Reg: {vehicle.registrationNumber}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  {/* Status */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-2 items-start">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold",
                        vehicle.status === 'Active' ? "bg-blue-50 text-blue-700" :
                        vehicle.status === 'Available' ? "bg-emerald-50 text-emerald-700" :
                        "bg-amber-50 text-amber-700"
                      )}>
                        {vehicle.status}
                      </span>
                      <span className="flex items-center gap-1 text-xs font-medium text-slate-500">
                        {vehicle.maintenanceStatus === 'Critical' ? <AlertTriangle size={12} className="text-red-500" /> : <CheckCircle2 size={12} className="text-emerald-500" />}
                        Maint: <span className={vehicle.maintenanceStatus === 'Critical' ? 'text-red-600 font-bold' : ''}>{vehicle.maintenanceStatus}</span>
                      </span>
                    </div>
                  </td>
                  {/* Capacity */}
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-700">{vehicle.type}</div>
                    <div className="text-slate-500 mt-1 font-medium">{vehicle.capacity}</div>
                  </td>
                  {/* Assignment */}
                  <td className="px-6 py-4">
                    {vehicle.driverAssignment === 'Unassigned' ? (
                      <span className="text-slate-400 italic">Unassigned</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                          {vehicle.driverAssignment?.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-semibold text-slate-700">{vehicle.driverAssignment}</span>
                      </div>
                    )}
                  </td>
                  {/* Mileage & Fuel */}
                  <td className="px-6 py-4">
                    <div className="font-semibold text-slate-700">{vehicle.mileage.toLocaleString()} mi</div>
                    <div className="w-24 mt-2">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={cn("h-full rounded-full", vehicle.fuelLevel > 20 ? "bg-emerald-500" : "bg-red-500")}
                          style={{ width: `${vehicle.fuelLevel}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-slate-400 hover:text-blue-600 rounded-lg hover:bg-blue-50 transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredVehicles.length === 0 && (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 text-slate-400 mb-4">
                <Search size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No vehicles found</h3>
              <p className="text-slate-500 mt-1">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>
      </div>

      {/* Slide-over Drawer for Add/Edit Vehicle */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity"
            onClick={() => setIsDrawerOpen(false)}
          />
          
          {/* Drawer */}
          <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between bg-white">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Add New Vehicle</h2>
                <p className="text-sm text-slate-500 mt-0.5">Enter details for the new fleet asset.</p>
              </div>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Drawer Body - Form */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Vehicle Identity</label>
                  <div className="space-y-4">
                    <input type="text" placeholder="Make & Model (e.g., Ford Transit 350)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    <input type="text" placeholder="Registration Number (e.g., NY-1234)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    <input type="text" placeholder="VIN (Vehicle Identification Number)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100"></div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Specifications</label>
                  <div className="grid grid-cols-2 gap-4">
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Type (Van)</option>
                      <option>Heavy Truck</option>
                      <option>Light Truck</option>
                    </select>
                    <input type="text" placeholder="Capacity (lbs)" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                </div>

                <div className="w-full h-px bg-slate-100"></div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Assignment & Status</label>
                  <div className="space-y-4">
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Assign Driver (Optional)</option>
                      <option>James Wilson</option>
                      <option>Sarah Chen</option>
                    </select>
                    <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Initial Status: Available</option>
                      <option>Active</option>
                      <option>Maintenance</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-6 border-t border-slate-100 bg-slate-50 flex gap-3">
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="flex-1 bg-white border border-slate-200 text-slate-700 px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-slate-100 transition-colors shadow-sm"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsDrawerOpen(false)}
                className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-600/20"
              >
                Save Vehicle
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}