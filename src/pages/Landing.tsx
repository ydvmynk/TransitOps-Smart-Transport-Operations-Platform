import { Link } from 'react-router-dom';
import {
  Truck,
  ArrowRight,
  BarChart3,
  Map,
  Zap,
  ShieldCheck,
  Clock,
  Globe,
  CheckCircle2,
  Activity
} from 'lucide-react';
import { cn } from '../components/Layout';

export function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-500/30">
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-xl shadow-blue-900/20 border border-white/10 relative overflow-hidden group">
              <Map className="text-white absolute -right-2 -bottom-2 opacity-20" size={24} />
              <Truck size={22} className="text-white relative z-10 drop-shadow-md" />
            </div>
            <span className="font-extrabold text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">TransitOPS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#solutions" className="hover:text-white transition-colors">Solutions</a>
            <a href="#analytics" className="hover:text-white transition-colors">Analytics</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">
              Log in
            </Link>
            <Link to="/app" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
              Go to Dashboard
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </nav>

      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-950 text-white">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />

        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 200 C 300 100, 600 400, 1200 200" fill="none" stroke="url(#gradient1)" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M-100 400 C 400 500, 800 100, 1400 300" fill="none" stroke="url(#gradient2)" strokeWidth="2" strokeDasharray="4 8" />
          <defs>
            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Intelligent Fleet <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-orange-400">Operations</span>
              </h1>
              <p className="text-lg lg:text-xl text-slate-400 mb-8 leading-relaxed max-w-xl">
                The modern operating system for transport and logistics. Optimize routes, monitor telemetry in real-time, and cut fuel costs with AI-driven insights.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link to="/app" className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 rounded-full font-semibold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2">
                  Start Free Trial
                  <ArrowRight size={18} />
                </Link>
                <button className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 rounded-full font-semibold hover:bg-white/10 transition-colors backdrop-blur-md">
                  Book a Demo
                </button>
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px] hidden md:block">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-white/10 shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500 flex flex-col">
                <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                      <Truck size={20} />
                    </div>
                    <div>
                      <div className="font-medium">Freightliner V-001</div>
                      <div className="text-xs text-emerald-400">En Route • On Time</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">65 mph</div>
                    <div className="text-xs text-slate-400">Current Speed</div>
                  </div>
                </div>
                <div className="flex-1 bg-slate-950/50 rounded-xl border border-white/5 relative overflow-hidden">
                  <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M10,90 Q30,10 50,50 T90,10" fill="none" stroke="#2563EB" strokeWidth="2" strokeDasharray="4 4" />
                    <circle cx="10" cy="90" r="3" fill="#F97316" />
                    <circle cx="90" cy="10" r="3" fill="#2563EB" />
                  </svg>
                </div>
              </div>

              <div className="absolute left-[-20px] bottom-10 w-64 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">Fleet Efficiency</span>
                  <BarChart3 size={16} className="text-emerald-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-1">94.2%</div>
                <div className="text-xs text-emerald-400 flex items-center gap-1">
                  <ArrowRight size={12} className="-rotate-45" />
                  +12.5% this month
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm font-medium text-slate-400 mb-6 uppercase tracking-wider">Powering next-generation logistics companies</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale">
            {['Maersk', 'FedEx', 'XPO Logistics', 'DHL', 'Coyote'].map((company) => (
              <div key={company} className="text-xl md:text-2xl font-bold font-serif text-slate-800">
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Everything you need to run your fleet</h2>
            <p className="text-lg text-slate-600">
              Replace a dozen point solutions with one unified platform designed specifically for modern transport operations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Map, title: 'Intelligent Routing', desc: 'AI-powered route optimization that factors in live traffic, weather, and vehicle constraints.' },
              { icon: Zap, title: 'Real-time Telemetry', desc: 'Monitor speed, fuel consumption, and engine diagnostics with sub-second latency.' },
              { icon: Clock, title: 'Predictive Maintenance', desc: 'Machine learning algorithms predict part failures before they cause expensive downtime.' },
              { icon: ShieldCheck, title: 'Compliance & Safety', desc: 'Automated ELD logging, driver safety scoring, and instant compliance reporting.' },
              { icon: Globe, title: 'Customer Visibility', desc: 'Share branded tracking links with end-customers for Uber-like delivery visibility.' },
              { icon: BarChart3, title: 'Deep Analytics', desc: 'Board-ready reports and customizable dashboards for fleet utilization and expenses.' },
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 tracking-tight">
                Command center for your entire operation
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our dashboard gives dispatchers and fleet managers total situational awareness. Spot bottlenecks, re-route vehicles instantly, and make data-driven decisions without switching tabs.
              </p>
              <ul className="space-y-4 mb-8">
                {['Live vehicle tracking on global maps', 'Driver hours-of-service (HOS) monitoring', 'Instant messaging and dispatching'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <CheckCircle2 className="text-emerald-500" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/app" className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
                Explore the Dashboard <ArrowRight size={20} />
              </Link>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-blue-100 rounded-[2.5rem] transform rotate-3 scale-105"></div>
              <div className="relative bg-slate-900 rounded-3xl border border-slate-700 shadow-2xl p-2 flex flex-col h-[500px] overflow-hidden">
                <div className="h-12 border-b border-slate-800 flex items-center px-4 gap-4 bg-slate-900">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="w-48 h-5 bg-slate-800 rounded-md"></div>
                  </div>
                </div>
                <div className="flex flex-1 overflow-hidden bg-slate-950">
                  <div className="w-48 border-r border-slate-800 p-4 space-y-3 bg-slate-900/50">
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg bg-blue-600/20 text-blue-400"><BarChart3 size={16} /> <div className="h-2 w-16 bg-blue-400/50 rounded-full"></div></div>
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-500"><Map size={16} /> <div className="h-2 w-20 bg-slate-700 rounded-full"></div></div>
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-slate-500"><Truck size={16} /> <div className="h-2 w-12 bg-slate-700 rounded-full"></div></div>
                  </div>
                  <div className="flex-1 p-6 space-y-6">
                    <div className="flex gap-4">
                      <div className="flex-1 h-24 bg-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col justify-between">
                        <div className="text-slate-500"><Activity size={16} /></div>
                        <div><div className="text-xl font-bold text-white">92%</div><div className="h-1.5 w-full bg-slate-800 mt-2 rounded-full"><div className="h-full bg-emerald-500 w-11/12 rounded-full"></div></div></div>
                      </div>
                      <div className="flex-1 h-24 bg-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col justify-between">
                        <div className="text-slate-500"><Truck size={16} /></div>
                        <div><div className="text-xl font-bold text-white">1,402</div><div className="text-xs text-emerald-400">Active Fleet</div></div>
                      </div>
                      <div className="flex-1 h-24 bg-slate-900 rounded-xl border border-slate-800 p-4 flex flex-col justify-between">
                        <div className="text-slate-500"><Clock size={16} /></div>
                        <div><div className="text-xl font-bold text-white">4.2m</div><div className="text-xs text-amber-400">Avg. Delay</div></div>
                      </div>
                    </div>
                    <div className="h-64 bg-slate-900 rounded-xl border border-slate-800 relative overflow-hidden p-4">
                      <svg className="absolute bottom-0 left-0 w-full h-48" preserveAspectRatio="none" viewBox="0 0 100 100">
                        <path d="M0,100 Q10,80 20,90 T40,60 T60,70 T80,30 T100,40 L100,100 L0,100 Z" fill="rgba(37,99,235,0.2)" />
                        <path d="M0,100 Q10,80 20,90 T40,60 T60,70 T80,30 T100,40" fill="none" stroke="#3b82f6" strokeWidth="2" />
                      </svg>
                      <div className="text-sm font-semibold text-slate-400 relative z-10">Revenue Analytics</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analytics" className="py-24 bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-400">10k+</div>
              <div className="text-slate-400 font-medium">Vehicles Tracked</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-400">15%</div>
              <div className="text-slate-400 font-medium">Avg. Fuel Savings</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-400">99.9%</div>
              <div className="text-slate-400 font-medium">Platform Uptime</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2 text-blue-400">2.5M</div>
              <div className="text-slate-400 font-medium">Trips Optimized</div>
            </div>
          </div>
        </div>
      </section>

      <section id="customers" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">Trusted by industry leaders</h2>
            <p className="text-lg text-slate-600">
              See how modern logistics companies are transforming their operations and saving millions with TransitOPS.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative hover:shadow-md transition-shadow">
              <div className="text-blue-600 font-serif text-6xl absolute top-4 left-6 opacity-20">"</div>
              <p className="text-slate-700 font-medium mb-6 relative z-10 pt-4 text-sm leading-relaxed">
                "TransitOPS completely changed how we dispatch. We reduced idle times by 30% in the first month and our drivers love the new routing engine."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center text-blue-700 font-bold">
                  YP
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Yuval Patel</div>
                  <div className="text-xs text-slate-500">VP of Operations</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative hover:shadow-md transition-shadow">
              <div className="text-blue-600 font-serif text-6xl absolute top-4 left-6 opacity-20">"</div>
              <p className="text-slate-700 font-medium mb-6 relative z-10 pt-4 text-sm leading-relaxed">
                "The real-time telemetry and predictive maintenance alerts have saved us from countless breakdowns. It paid for itself in week two."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full flex items-center justify-center text-orange-700 font-bold">
                  MY
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Mayank Yadav</div>
                  <div className="text-xs text-slate-500">Fleet Manager</div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative hover:shadow-md transition-shadow">
              <div className="text-blue-600 font-serif text-6xl absolute top-4 left-6 opacity-20">"</div>
              <p className="text-slate-700 font-medium mb-6 relative z-10 pt-4 text-sm leading-relaxed">
                "Our customers used to call us 10 times a day asking where their freight was. Now we just send them a TransitOPS tracking link."
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-full flex items-center justify-center text-emerald-700 font-bold">
                  NJ
                </div>
                <div>
                  <div className="font-bold text-slate-900 text-sm">Nilesh Jadon</div>
                  <div className="text-xs text-slate-500">Logistics Director</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <div className="flex items-center gap-3 text-white mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-xl shadow-blue-900/20 border border-white/10 relative overflow-hidden group">
                  <Map className="text-white absolute -right-2 -bottom-2 opacity-20" size={24} />
                  <Truck size={22} className="text-white relative z-10 drop-shadow-md" />
                </div>
                <span className="font-extrabold text-2xl tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">TransitOPS</span>
              </div>
              <p className="text-slate-400 mb-6 max-w-sm">
                The modern operating system for transport, logistics, and fleet operations.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Fleet Tracking</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Routing AI</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Maintenance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Compliance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-3 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} TransitOps Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}