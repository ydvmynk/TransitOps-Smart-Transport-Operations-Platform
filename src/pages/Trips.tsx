import { useState } from 'react';
import { 
  Map as MapIcon,
  Navigation,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  X,
  Search,
  Filter,
  Truck,
  MapPin,
  ArrowRight,
  Package,
  Calendar,
  CloudSun,
  Wind,
  Navigation2
} from 'lucide-react';
import { recentTrips, weatherData, drivers, vehicles } from '../data/mockData';
import { cn } from '../components/Layout';

export function Trips() {
  const [selectedTrip, setSelectedTrip] = useState<any>(recentTrips[0]);
  const [isDispatchModalOpen, setIsDispatchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Stats
  const activeTrips = recentTrips.filter(t => t.status === 'In Transit').length;
  const completedToday = recentTrips.filter(t => t.status === 'Completed').length;
  const delayedTrips = 1; // mock
  const totalDistance = "4,250 mi";

  const timelineSteps = ['Draft', 'Assigned', 'Dispatched', 'In Transit', 'Completed'];

  return (
    <div className="relative h-[calc(100vh-4rem)] -m-6 md:-m-8 overflow-hidden bg-[#e5e9f0]">
      {/* Background Map Container */}
      <div className="absolute inset-0 z-0 bg-[#e2e8f0]">
        <div className="w-full h-full relative overflow-hidden opacity-60" style={{
          backgroundImage: 'url(/map-bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}>
          {/* Subtle grid overlay to maintain the technical SaaS look */}
          <div className="absolute inset-0 mix-blend-overlay opacity-30" style={{
            backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)',
            backgroundSize: '40px 40px'
          }}></div>
          {/* SVG Map Lines & Pins */}
          <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
            {recentTrips.map(trip => {
              if (!trip.coordinates) return null;
              const isActive = trip.status === 'In Transit';
              const isSelected = selectedTrip?.id === trip.id;
              return (
                <g key={trip.id} onClick={() => setSelectedTrip(trip)} className="cursor-pointer transition-all">
                  {/* Route Line */}
                  <line 
                    x1={`${trip.coordinates.start.x}%`} 
                    y1={`${trip.coordinates.start.y}%`} 
                    x2={`${trip.coordinates.end.x}%`} 
                    y2={`${trip.coordinates.end.y}%`} 
                    stroke={isActive ? (isSelected ? "#3b82f6" : "#94a3b8") : "#cbd5e1"} 
                    strokeWidth={isSelected ? 4 : 2}
                    strokeDasharray={isActive ? "none" : "8 8"}
                    className={isActive ? "animate-pulse" : ""}
                  />
                  {/* Start Point */}
                  <circle cx={`${trip.coordinates.start.x}%`} cy={`${trip.coordinates.start.y}%`} r="6" fill="#fff" stroke={isSelected ? "#3b82f6" : "#64748b"} strokeWidth="3" />
                  {/* End Point */}
                  <circle cx={`${trip.coordinates.end.x}%`} cy={`${trip.coordinates.end.y}%`} r="6" fill={isSelected ? "#3b82f6" : "#fff"} stroke={isSelected ? "#fff" : "#64748b"} strokeWidth="3" />
                  
                  {/* Current Location (if Active) */}
                  {isActive && (
                    <g transform={`translate(calc(${trip.coordinates.current.x}% - 12px), calc(${trip.coordinates.current.y}% - 12px))`}>
                      <circle cx="12" cy="12" r="16" fill="#3b82f6" className="animate-ping opacity-20" />
                      <div className="w-6 h-6 rounded-full bg-blue-600 border-2 border-white shadow-lg flex items-center justify-center relative">
                        <Navigation2 size={12} className="text-white" />
                      </div>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Floating Header Stats */}
      <div className="absolute top-6 left-6 right-6 z-10 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between pointer-events-none">
        <div className="flex items-center gap-4 pointer-events-auto overflow-x-auto max-w-full pb-2 md:pb-0 hide-scrollbar">
          <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg rounded-2xl p-4 flex items-center gap-4 min-w-[160px]">
            <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white"><Navigation size={20} /></div>
            <div>
              <div className="text-xl font-bold text-slate-900">{activeTrips}</div>
              <div className="text-xs font-semibold text-slate-500">Active Trips</div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg rounded-2xl p-4 flex items-center gap-4 min-w-[160px]">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center text-white"><CheckCircle2 size={20} /></div>
            <div>
              <div className="text-xl font-bold text-slate-900">{completedToday}</div>
              <div className="text-xs font-semibold text-slate-500">Completed Today</div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg rounded-2xl p-4 flex items-center gap-4 min-w-[160px]">
            <div className="w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center text-white"><AlertTriangle size={20} /></div>
            <div>
              <div className="text-xl font-bold text-slate-900">{delayedTrips}</div>
              <div className="text-xs font-semibold text-slate-500">Delayed Trips</div>
            </div>
          </div>
          <div className="bg-white/80 backdrop-blur-xl border border-white/40 shadow-lg rounded-2xl p-4 flex items-center gap-4 min-w-[160px]">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-white"><MapIcon size={20} /></div>
            <div>
              <div className="text-xl font-bold text-slate-900">{totalDistance}</div>
              <div className="text-xs font-semibold text-slate-500">Total Distance</div>
            </div>
          </div>
        </div>

        <button 
          onClick={() => setIsDispatchModalOpen(true)}
          className="pointer-events-auto bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-2xl text-sm font-bold shadow-xl shadow-slate-900/20 flex items-center gap-2 transition-all transform hover:scale-105"
        >
          <Plus size={18} />
          Create New Trip
        </button>
      </div>

      {/* Floating Panels Container */}
      <div className="absolute top-32 bottom-6 left-6 right-6 z-10 flex gap-6 pointer-events-none">
        
        {/* Left Side: Trip List & Details */}
        <div className="w-full md:w-[400px] flex flex-col gap-6 pointer-events-auto overflow-y-auto pb-6" style={{ scrollbarWidth: 'none' }}>
          
          {/* Selected Trip Details */}
          {selectedTrip && (
            <div className="bg-white/90 backdrop-blur-2xl border border-white/50 shadow-2xl rounded-3xl p-6 animate-in fade-in slide-in-from-left-4 duration-500 shrink-0">
              <div className="flex items-center justify-between mb-4">
                <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-lg border border-slate-200">{selectedTrip.id}</span>
                <span className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold border",
                  selectedTrip.status === 'In Transit' ? "bg-blue-50 text-blue-700 border-blue-200" :
                  selectedTrip.status === 'Completed' ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                  "bg-slate-50 text-slate-600 border-slate-200"
                )}>
                  {selectedTrip.status}
                </span>
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full border-2 border-slate-300 bg-white z-10"></div>
                  <div className="w-0.5 h-8 bg-slate-200"></div>
                  <div className="w-3 h-3 rounded-full bg-blue-500 z-10 shadow-sm shadow-blue-500/50"></div>
                </div>
                <div className="flex-1 space-y-4 py-1">
                  <div>
                    <div className="text-xs font-semibold text-slate-500">ORIGIN</div>
                    <div className="font-bold text-slate-900">{selectedTrip.origin}</div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-500">DESTINATION</div>
                    <div className="font-bold text-slate-900">{selectedTrip.destination}</div>
                  </div>
                </div>
              </div>

              {/* Assignment Panel */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Driver</div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
                      {selectedTrip.driver === 'Unassigned' ? '?' : selectedTrip.driver.split(' ').map((n: string) => n[0]).join('')}
                    </div>
                    <span className="text-sm font-semibold text-slate-700 truncate">{selectedTrip.driver}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Vehicle</div>
                  <div className="flex items-center gap-2">
                    <Truck size={14} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700 truncate">{selectedTrip.vehicle}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Cargo</div>
                  <div className="flex items-center gap-2">
                    <Package size={14} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700">{selectedTrip.cargoWeight}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">ETA</div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} className="text-slate-500" />
                    <span className="text-sm font-semibold text-slate-700">{selectedTrip.eta}</span>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">Trip Progress</div>
                <div className="flex justify-between relative">
                  <div className="absolute top-2 left-0 right-0 h-0.5 bg-slate-100 -z-10"></div>
                  {timelineSteps.map((step, idx) => {
                    const currentIdx = timelineSteps.indexOf(selectedTrip.timelineStatus);
                    const isCompleted = idx <= currentIdx;
                    const isCurrent = idx === currentIdx;
                    return (
                      <div key={step} className="flex flex-col items-center gap-2">
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 bg-white transition-colors",
                          isCompleted ? "border-blue-500" : "border-slate-200",
                          isCurrent && "bg-blue-500 ring-4 ring-blue-500/20"
                        )}></div>
                        <span className={cn(
                          "text-[10px] font-bold text-center",
                          isCurrent ? "text-blue-600" : "text-slate-400"
                        )}>{step}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Recent Trips List */}
          <div className="bg-white/90 backdrop-blur-2xl border border-white/50 shadow-2xl rounded-3xl flex flex-col shrink-0">
            <div className="p-4 border-b border-slate-100/50 bg-white/50 rounded-t-3xl">
              <h3 className="font-bold text-slate-900">Recent Dispatches</h3>
            </div>
            <div className="p-2">
              <div className="space-y-1">
                {recentTrips.map(trip => (
                  <div 
                    key={trip.id}
                    onClick={() => setSelectedTrip(trip)}
                    className={cn(
                      "p-3 rounded-2xl cursor-pointer transition-colors border border-transparent",
                      selectedTrip?.id === trip.id ? "bg-blue-50 border-blue-100" : "hover:bg-slate-50"
                    )}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-bold text-sm text-slate-900">{trip.id}</span>
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-0.5 rounded-md border",
                        trip.status === 'In Transit' ? "bg-blue-100 text-blue-700 border-blue-200" :
                        trip.status === 'Completed' ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
                        "bg-slate-100 text-slate-600 border-slate-200"
                      )}>{trip.status}</span>
                    </div>
                    <div className="text-xs text-slate-500 font-medium truncate">
                      {trip.origin} <ArrowRight size={10} className="inline mx-1"/> {trip.destination}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Weather & Tools */}
        <div className="hidden lg:flex flex-col gap-6 w-[320px] ml-auto pointer-events-auto">
          {/* Weather Widget */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl border border-slate-700 shadow-2xl p-6 text-white relative overflow-hidden shrink-0">
            <div className="absolute -top-6 -right-6 opacity-20">
              <CloudSun size={120} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <MapPin size={16} className="text-slate-400" />
                <span className="text-sm font-medium text-slate-300">{weatherData.location}</span>
              </div>
              <div className="flex items-end gap-4 my-4">
                <span className="text-5xl font-bold tracking-tighter">{weatherData.temp}°</span>
                <div className="mb-1">
                  <div className="font-semibold">{weatherData.condition}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1"><Wind size={12} /> {weatherData.wind}</div>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed pt-2">
                Good conditions across major midwest routes. No delays expected.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Dispatch Modal */}
      {isDispatchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-md" onClick={() => setIsDispatchModalOpen(false)}></div>
          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Create New Trip</h2>
                <p className="text-sm font-medium text-slate-500">Configure route and assign resources.</p>
              </div>
              <button onClick={() => setIsDispatchModalOpen(false)} className="p-2 bg-slate-50 hover:bg-slate-100 text-slate-500 rounded-full transition-colors"><X size={20}/></button>
            </div>
            
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Origin</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" placeholder="e.g. Chicago, IL" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Destination</label>
                    <div className="relative">
                      <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" placeholder="e.g. Dallas, TX" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Cargo Weight</label>
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="text" placeholder="e.g. 42,000 lbs" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Assign Driver</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Select Driver</option>
                      {drivers.filter(d => d.status !== 'Suspended').map(d => (
                        <option key={d.id}>{d.name} ({d.experienceYears} yrs exp)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Assign Vehicle</label>
                    <select className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Select Vehicle</option>
                      {vehicles.filter(v => v.status === 'Available').map(v => (
                        <option key={v.id}>{v.id} - {v.type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Scheduled Departure</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                      <input type="datetime-local" className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="px-8 py-5 border-t border-slate-100 bg-slate-50 flex justify-end gap-3">
              <button onClick={() => setIsDispatchModalOpen(false)} className="px-6 py-2.5 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors">Cancel</button>
              <button onClick={() => setIsDispatchModalOpen(false)} className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-lg shadow-slate-900/20 transition-all">Dispatch Trip</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
