import { useState } from 'react';
import { 
  Bell, 
  Search, 
  Filter, 
  AlertTriangle, 
  AlertOctagon, 
  Info, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  X,
  Fuel,
  Wrench,
  UserX,
  MapPin
} from 'lucide-react';
import { notificationCenterData } from '../data/mockData';
import { cn } from '../components/Layout';

export function Notifications() {
  const [filter, setFilter] = useState<'all' | 'critical' | 'warning' | 'info' | 'success'>('all');
  const [search, setSearch] = useState('');

  const filteredData = notificationCenterData.filter(n => {
    if (filter !== 'all' && n.priority !== filter) return false;
    if (search && !n.title.toLowerCase().includes(search.toLowerCase()) && !n.description.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const getPriorityIcon = (priority: string, type: string) => {
    if (type === 'fuel') return <Fuel size={20} />;
    if (type === 'vehicle' && priority === 'critical') return <Wrench size={20} />;
    if (type === 'driver') return <UserX size={20} />;
    if (type === 'trip') return <MapPin size={20} />;
    
    switch(priority) {
      case 'critical': return <AlertOctagon size={20} />;
      case 'warning': return <AlertTriangle size={20} />;
      case 'success': return <CheckCircle2 size={20} />;
      default: return <Info size={20} />;
    }
  };

  const getPriorityColors = (priority: string) => {
    switch(priority) {
      case 'critical': return 'bg-red-500/10 text-red-600 border-red-500/20';
      case 'warning': return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
      case 'success': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      default: return 'bg-blue-500/10 text-blue-600 border-blue-500/20';
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            Notifications Center 
            <span className="bg-blue-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-full relative -top-1">
              {notificationCenterData.filter(n => !n.read).length} New
            </span>
          </h1>
          <p className="text-slate-500 mt-1">Manage all your fleet alerts, maintenance warnings, and dispatch updates.</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search alerts..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
            />
          </div>
          <button className="bg-white border border-slate-200 text-slate-700 p-2.5 rounded-xl hover:bg-slate-50 transition-colors shadow-sm shrink-0">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 hide-scrollbar relative z-10">
        {['all', 'critical', 'warning', 'info', 'success'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-bold capitalize whitespace-nowrap transition-all shadow-sm border",
              filter === f 
                ? "bg-slate-900 text-white border-slate-900" 
                : "bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            )}
          >
            {f}
          </button>
        ))}
        <div className="ml-auto">
           <button className="text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2 rounded-xl transition-colors">
            Mark all as read
           </button>
        </div>
      </div>

      {/* Glassmorphism Background Decoration */}
      <div className="fixed top-1/4 right-0 w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <div className="fixed bottom-0 left-1/4 w-[600px] h-[400px] bg-purple-400/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* Notifications Grid/List */}
      <div className="grid grid-cols-1 gap-4 relative z-10">
        {filteredData.length > 0 ? filteredData.map(notification => (
          <div 
            key={notification.id} 
            className={cn(
              "relative bg-white/60 backdrop-blur-xl border border-white/50 p-5 sm:p-6 rounded-3xl shadow-xl transition-all duration-300 group hover:bg-white/80",
              !notification.read ? "shadow-blue-900/5" : "shadow-slate-200/50 opacity-75"
            )}
          >
            {/* Unread Indicator */}
            {!notification.read && (
              <div className="absolute top-6 left-0 w-1.5 h-12 bg-blue-500 rounded-r-md"></div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
              
              {/* Icon */}
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-inner backdrop-blur-md",
                getPriorityColors(notification.priority)
              )}>
                {getPriorityIcon(notification.priority, notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-1">
                  <h3 className={cn("text-lg font-bold truncate", !notification.read ? "text-slate-900" : "text-slate-700")}>
                    {notification.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 shrink-0 bg-slate-100/50 px-2.5 py-1 rounded-md border border-slate-200/50">
                    <Clock size={12} /> {notification.time}
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-500 leading-relaxed max-w-3xl">
                  {notification.description}
                </p>
                
                {/* Actions */}
                <div className="flex items-center gap-3 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-xs font-bold bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-colors shadow-md">
                    View Details
                  </button>
                  <button className="text-xs font-bold bg-white text-slate-700 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                    Dismiss
                  </button>
                </div>
              </div>

              {/* Options */}
              <button className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 p-1 bg-white/50 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                <X size={16} />
              </button>
              
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-white/50 backdrop-blur-md rounded-3xl border border-white/50 shadow-sm">
            <Bell size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-900">No notifications found</h3>
            <p className="text-slate-500 font-medium">You're all caught up! Try adjusting your filters.</p>
          </div>
        )}
      </div>

    </div>
  );
}
