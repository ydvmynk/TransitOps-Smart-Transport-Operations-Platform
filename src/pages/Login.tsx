import { Truck, ArrowRight, Activity, MapPin } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import Filter from '../imports/Filter';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/app');
  };

  return (
    <div className="min-h-screen flex w-full font-sans bg-white">
      {/* Left Panel - Branding & Illustration */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-slate-950 overflow-hidden items-center justify-center p-12">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1506577523015-5126b2a9b692?w=1200&h=1600&fit=crop&auto=format")' }}
        />
        
        {/* Filter from Figma Import */}
        <div className="absolute inset-0 z-0">
          <Filter />
        </div>

        {/* Glowing Background Orbs */}
        <div className="absolute z-0 top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/30 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute z-0 bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/20 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Route lines decoration */}
        <svg className="absolute inset-0 z-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 200 C 200 100, 500 500, 1000 200" fill="none" stroke="url(#login-grad1)" strokeWidth="2" strokeDasharray="6 6" />
          <path d="M0 600 C 400 400, 600 200, 1200 400" fill="none" stroke="url(#login-grad2)" strokeWidth="2" strokeDasharray="4 8" />
          <defs>
            <linearGradient id="login-grad1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#F97316" />
            </linearGradient>
            <linearGradient id="login-grad2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>

        {/* Glassmorphism Abstract UI */}
        <div className="relative z-10 w-full max-w-lg">
          <Link to="/" className="inline-flex items-center gap-2 text-white mb-12 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 backdrop-blur-md">
              <Truck size={24} className="text-white" />
            </div>
            <span className="font-semibold text-2xl tracking-tight drop-shadow-md">TransitOps</span>
          </Link>

          <h1 className="text-4xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            The intelligent engine <br/>for your fleet.
          </h1>
          <p className="text-slate-300 text-lg mb-12 max-w-md drop-shadow-md">
            Monitor telemetry, optimize routing, and manage your entire transport operation from one unified platform.
          </p>

          {/* Floating Stats Card */}
          <div className="bg-slate-900/70 backdrop-blur-2xl border border-white/10 rounded-2xl p-6 shadow-2xl relative">
            <div className="absolute top-0 right-8 w-20 h-1 bg-gradient-to-r from-blue-500 to-orange-500 rounded-b-md"></div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Activity size={24} />
                </div>
                <div>
                  <div className="text-white font-medium">System Status</div>
                  <div className="text-sm text-emerald-400 flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    All systems operational
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5">
                <div className="text-sm text-slate-400 mb-1">Active Vehicles</div>
                <div className="text-2xl font-bold text-white">1,248</div>
              </div>
              <div className="bg-slate-950/60 rounded-xl p-4 border border-white/5">
                <div className="text-sm text-slate-400 mb-1">Current Trips</div>
                <div className="text-2xl font-bold text-white">492</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16">
        <div className="w-full max-w-md">
          {/* Mobile Logo (hidden on desktop) */}
          <div className="flex lg:hidden items-center gap-2 mb-10">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <Truck size={24} className="text-white" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-slate-900">TransitOps</span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Welcome back</h2>
            <p className="text-slate-500">Please enter your details to sign in.</p>
          </div>

          <button className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 py-3 px-4 rounded-xl font-medium transition-colors shadow-sm mb-6">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25C22.56 11.47 22.49 10.71 22.36 9.97H12V14.28H17.92C17.66 15.68 16.89 16.88 15.7 17.68V20.47H19.27C21.01 18.87 22.56 16.51 22.56 12.25Z" fill="#4285F4"/>
              <path d="M12 23C14.97 23 17.16 22.02 18.77 20.47L15.2 17.68C14.33 18.26 13.25 18.61 12 18.61C9.57 18.61 7.51 16.97 6.77 14.77H3.09V17.63C4.73 20.89 8.1 23 12 23Z" fill="#34A853"/>
              <path d="M6.77 14.77C6.58 14.2 6.47 13.61 6.47 13C6.47 12.39 6.58 11.8 6.77 11.23V8.37H3.09C2.4 9.74 2 11.33 2 13C2 14.67 2.4 16.26 3.09 17.63L6.77 14.77Z" fill="#FBBC05"/>
              <path d="M12 7.39C13.62 7.39 15.06 7.94 16.2 9.03L19.34 5.89C17.65 4.38 15.46 3.5 12 3.5C8.1 3.5 4.73 5.61 3.09 8.37L6.77 11.23C7.51 9.03 9.57 7.39 12 7.39Z" fill="#EA4335"/>
            </svg>
            Sign in with Google
          </button>

          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative bg-white px-4 text-sm text-slate-500 font-medium">
              Or continue with email
            </div>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                defaultValue="admin@transitops.com"
                className="block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all sm:text-sm"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                defaultValue="password"
                className="block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all sm:text-sm"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 transition-colors"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-slate-600">
                  Remember me
                </label>
              </div>

              <a href="#" className="text-sm font-semibold text-blue-600 hover:text-blue-500 transition-colors">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="w-full flex justify-center items-center gap-2 rounded-xl bg-blue-600 py-3.5 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-600/30 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all mt-4"
            >
              Sign in
              <ArrowRight size={16} />
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{' '}
            <a href="#" className="font-semibold text-blue-600 hover:text-blue-500 transition-colors">
              Request access
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}