import { useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Truck,
  Users,
  Map,
  Wrench,
  Fuel,
  Receipt,
  BarChart3,
  Settings,
  Bell,
  Search,
  Menu,
  ChevronLeft,
  ChevronRight,
  Radar
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: 'Dashboard', path: '/app', icon: LayoutDashboard },
  { name: 'Live Map', path: '/app/monitoring', icon: Radar },
  { name: 'Vehicles', path: '/app/vehicles', icon: Truck },
  { name: 'Drivers', path: '/app/drivers', icon: Users },
  { name: 'Trips', path: '/app/trips', icon: Map },
  { name: 'Maintenance', path: '/app/maintenance', icon: Wrench },
  { name: 'Fuel', path: '/app/fuel', icon: Fuel },
  { name: 'Expenses', path: '/app/expenses', icon: Receipt },
  { name: 'Reports', path: '/app/reports', icon: BarChart3 },
  { name: 'Settings', path: '/app/settings', icon: Settings },
];

export function Layout() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';
  const isMonitoring = location.pathname === '/app/monitoring';
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (isLoginPage) {
    return <Outlet />;
  }

  return (
    <div className="flex h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      <aside
        className={cn(
          "bg-[#0F172A] text-slate-300 flex flex-col flex-shrink-0 transition-all duration-300 ease-in-out relative shadow-xl z-20",
          sidebarOpen ? "w-64" : "w-20"
        )}
      >
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-6 bg-white text-slate-800 p-1 rounded-full shadow-md border border-slate-200 hover:bg-slate-50 transition-colors z-30"
        >
          {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        <div className="h-16 flex items-center justify-center px-4 border-b border-slate-800/80">
          <Link to="/" className="flex items-center gap-3 text-white overflow-hidden w-full px-2 hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 min-w-[2rem] bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/50 relative overflow-hidden group">
              <Map className="text-white absolute -right-1.5 -bottom-1.5 opacity-20" size={20} />
              <Truck size={18} className="text-white relative z-10" />
            </div>
            {sidebarOpen && (
              <span className="font-extrabold text-lg tracking-tight whitespace-nowrap animate-in fade-in duration-300 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">TransitOPS</span>
            )}
          </Link>
        </div>

        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === '/app'}
              className={({ isActive }) => cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group relative",
                isActive
                  ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                  : "hover:bg-slate-800/60 hover:text-white text-slate-400"
              )}
            >
              <item.icon size={20} className={cn("min-w-[20px] transition-colors")} />
              {sidebarOpen && (
                <span className="whitespace-nowrap animate-in fade-in duration-300">
                  {item.name}
                </span>
              )}
              {!sidebarOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50">
                  {item.name}
                </div>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800/80">
          <div className={cn("flex items-center gap-3 rounded-xl transition-colors", sidebarOpen ? "px-3 py-2 hover:bg-slate-800/50 cursor-pointer" : "justify-center")}>
            <div className="w-9 h-9 min-w-[2.25rem] rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-sm font-medium text-white shadow-sm ring-2 ring-slate-800">
              DP
            </div>
            {sidebarOpen && (
              <div className="flex flex-col overflow-hidden whitespace-nowrap animate-in fade-in duration-300">
                <span className="text-sm font-medium text-white truncate">Devvrat Patel</span>
                <span className="text-xs text-slate-400 truncate">Admin</span>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative z-10">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-slate-200/80 flex items-center justify-between px-8 flex-shrink-0 sticky top-0 z-10">
          <div className="flex-1 flex items-center gap-4">
            {!sidebarOpen && (
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors hidden md:block"
              >
                <Menu size={20} />
              </button>
            )}
            <div className="relative w-96 group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
              <input
                type="text"
                placeholder="Search vehicles, drivers, or trips (Press '/')"
                className="w-full pl-10 pr-4 py-2 bg-slate-100/50 hover:bg-slate-100 border border-transparent rounded-xl text-sm focus:outline-none focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/app/notifications" className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </Link>
            <div className="h-6 w-px bg-slate-200"></div>
            <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
              Help & Support
            </button>
          </div>
        </header>

        <div className={cn("flex-1 overflow-y-auto bg-[#F8FAFC]", isMonitoring ? "p-0 bg-slate-950" : "p-6 md:p-8")}>
          <div className={cn("mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500", isMonitoring ? "max-w-none h-full" : "max-w-[1600px]")}>
            <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
}