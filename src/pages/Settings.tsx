import { useState } from 'react';
import { 
  User, 
  Building2, 
  Bell, 
  Settings as SettingsIcon, 
  ShieldCheck, 
  Globe, 
  Users,
  Camera,
  Save,
  Trash2
} from 'lucide-react';
import { cn } from '../components/Layout';

// Custom Toggle Switch Component
function Toggle({ enabled, onChange }: { enabled: boolean, onChange: () => void }) {
  return (
    <button 
      type="button"
      onClick={onChange}
      className={cn(
        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        enabled ? "bg-blue-600" : "bg-slate-200"
      )}
    >
      <span 
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          enabled ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

export function Settings() {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'organization', label: 'Organization', icon: Building2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'fleet', label: 'Fleet Preferences', icon: SettingsIcon },
    { id: 'security', label: 'Security', icon: ShieldCheck },
    { id: 'language', label: 'Language & Region', icon: Globe },
    { id: 'roles', label: 'Role Management', icon: Users },
  ];

  // Dummy states for toggles
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    emailAlerts: true,
    smsAlerts: false,
    pushAlerts: true,
    marketing: false,
    twoFactor: true
  });

  const handleToggle = (key: string) => {
    setToggles(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [roles, setRoles] = useState([
    { id: 1, name: 'Devvrat Patel', initials: 'DP', email: 'devvrat@transitops.com', role: 'Admin', colorClass: 'bg-blue-100 text-blue-600', roleClass: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
    { id: 2, name: 'Jane Smith', initials: 'JS', email: 'jane@transitops.com', role: 'Dispatcher', colorClass: 'bg-emerald-100 text-emerald-600', roleClass: 'bg-blue-50 text-blue-600 border-blue-100' }
  ]);

  const handleInvite = () => {
    setRoles([...roles, {
      id: Date.now(),
      name: 'New Member',
      initials: 'NM',
      email: 'new.member@transitops.com',
      role: 'Viewer',
      colorClass: 'bg-purple-100 text-purple-600',
      roleClass: 'bg-slate-50 text-slate-600 border-slate-200'
    }]);
  };

  const handleRemoveRole = (id: number) => {
    setRoles(roles.filter(r => r.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your account, organization, and fleet preferences.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Sidebar Navigation */}
        <div className="w-full lg:w-64 shrink-0 bg-white border border-slate-200/60 rounded-3xl p-3 shadow-sm sticky top-24 z-10">
          <nav className="flex flex-col space-y-1">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all w-full text-left",
                    isActive 
                      ? "bg-slate-900 text-white shadow-md" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <tab.icon size={18} className={cn(isActive ? "text-white" : "text-slate-400")} />
                  {tab.label}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 w-full space-y-6">
          
          {/* PROFILE SETTINGS */}
          {activeTab === 'profile' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Profile Details</h2>
                  <p className="text-sm text-slate-500 mt-1">Update your personal information and avatar.</p>
                </div>
                <div className="p-6 space-y-8">
                  {/* Avatar Section */}
                  <div className="flex items-center gap-6">
                    <div className="relative group">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-3xl font-bold text-white shadow-lg ring-4 ring-white">
                        DP
                      </div>
                      <button className="absolute bottom-0 right-0 p-2 bg-slate-900 text-white rounded-full shadow-lg border-2 border-white hover:bg-blue-600 transition-colors opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-200">
                        <Camera size={16} />
                      </button>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg">Devvrat Patel</h3>
                      <p className="text-sm text-slate-500">System Administrator</p>
                      <button className="text-sm font-semibold text-blue-600 hover:text-blue-700 mt-2">Change Avatar</button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">First Name</label>
                      <input type="text" defaultValue="Devvrat" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Last Name</label>
                      <input type="text" defaultValue="Patel" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Email Address</label>
                      <input type="email" defaultValue="devvrat@transitops.com" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Phone Number</label>
                      <input type="text" defaultValue="+1 (555) 123-4567" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                  </div>
                </div>
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                    <Save size={18} /> Save Changes
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ORGANIZATION SETTINGS */}
          {activeTab === 'organization' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Organization Details</h2>
                  <p className="text-sm text-slate-500 mt-1">Manage your company information and billing details.</p>
                </div>
                <div className="p-6 space-y-6">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Company Name</label>
                      <input type="text" defaultValue="TransitOps Logistics LLC" className="w-full max-w-md px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Tax ID / EIN</label>
                      <input type="text" defaultValue="84-9923812" className="w-full max-w-md px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Headquarters Address</label>
                      <textarea rows={3} defaultValue="1200 Logistics Blvd&#10;Chicago, IL 60601&#10;United States" className="w-full max-w-md px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium resize-none" />
                    </div>
                </div>
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                    <Save size={18} /> Update Organization
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* NOTIFICATION PREFERENCES */}
          {activeTab === 'notifications' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Notification Preferences</h2>
                  <p className="text-sm text-slate-500 mt-1">Control how and when you receive fleet alerts.</p>
                </div>
                <div className="p-6 space-y-6">
                  
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div>
                      <h4 className="font-bold text-slate-900">Email Alerts</h4>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">Receive daily summaries and critical alerts via email.</p>
                    </div>
                    <Toggle enabled={toggles.emailAlerts} onChange={() => handleToggle('emailAlerts')} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div>
                      <h4 className="font-bold text-slate-900">SMS Notifications</h4>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">Get instant text messages for critical maintenance and delays.</p>
                    </div>
                    <Toggle enabled={toggles.smsAlerts} onChange={() => handleToggle('smsAlerts')} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div>
                      <h4 className="font-bold text-slate-900">In-App Push Alerts</h4>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">Show native browser notifications while the dashboard is open.</p>
                    </div>
                    <Toggle enabled={toggles.pushAlerts} onChange={() => handleToggle('pushAlerts')} />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <div>
                      <h4 className="font-bold text-slate-900">Product Updates</h4>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">Receive emails about new TransitOps features and news.</p>
                    </div>
                    <Toggle enabled={toggles.marketing} onChange={() => handleToggle('marketing')} />
                  </div>

                </div>
              </div>
            </div>
          )}

          {/* SECURITY */}
          {activeTab === 'security' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Security & Authentication</h2>
                  <p className="text-sm text-slate-500 mt-1">Keep your account secure with 2FA and password management.</p>
                </div>
                
                <div className="p-6 space-y-8">
                  <div className="flex items-center justify-between p-4 rounded-2xl border border-indigo-100 bg-indigo-50/50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <ShieldCheck size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900">Two-Factor Authentication (2FA)</h4>
                        <p className="text-xs font-medium text-slate-500 mt-0.5">Adds an extra layer of security to your account.</p>
                      </div>
                    </div>
                    <Toggle enabled={toggles.twoFactor} onChange={() => handleToggle('twoFactor')} />
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Change Password</h3>
                    <div className="space-y-4 max-w-md">
                      <input type="password" placeholder="Current Password" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                      <input type="password" placeholder="New Password" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                      <input type="password" placeholder="Confirm New Password" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                      <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20">
                        Update Password
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* LANGUAGE */}
          {activeTab === 'language' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Language & Region</h2>
                  <p className="text-sm text-slate-500 mt-1">Configure your regional settings.</p>
                </div>
                <div className="p-6 space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-bold text-slate-900">Language & Region</h3>
                    <div className="max-w-md space-y-4">
                      <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700">
                        <option>English (United States)</option>
                        <option>Spanish (Latin America)</option>
                        <option>French (Canada)</option>
                      </select>
                      <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700">
                        <option>Timezone: Central Time (US & Canada)</option>
                        <option>Timezone: Eastern Time (US & Canada)</option>
                        <option>Timezone: Pacific Time (US & Canada)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* FLEET PREFERENCES */}
          {activeTab === 'fleet' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                  <h2 className="text-xl font-bold text-slate-900">Fleet Preferences</h2>
                  <p className="text-sm text-slate-500 mt-1">Configure global units and maintenance thresholds.</p>
                </div>
                <div className="p-6 space-y-6 max-w-md">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Distance Unit</label>
                      <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700">
                        <option>Miles (mi)</option>
                        <option>Kilometers (km)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Volume Unit</label>
                      <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 font-bold text-slate-700">
                        <option>Gallons (gal)</option>
                        <option>Liters (L)</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-slate-700">Maintenance Alert Threshold (%)</label>
                      <input type="number" defaultValue="20" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white transition-all font-medium" />
                      <p className="text-xs text-slate-500 font-medium">Alerts will trigger when component life drops below this percentage.</p>
                    </div>
                </div>
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-slate-900/20 flex items-center gap-2">
                    <Save size={18} /> Save Fleet Settings
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ROLE MANAGEMENT */}
          {activeTab === 'roles' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-white rounded-3xl border border-slate-200/60 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Role Management</h2>
                    <p className="text-sm text-slate-500 mt-1">Manage team members and access levels.</p>
                  </div>
                  <button onClick={handleInvite} className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                    Invite Member
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                      <tr>
                        <th className="px-6 py-4">User</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100/80">
                      {roles.map(role => (
                        <tr key={role.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                             <div className="flex items-center gap-3">
                               <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs", role.colorClass)}>{role.initials}</div>
                               <span className="font-bold text-slate-900">{role.name}</span>
                             </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600">{role.email}</td>
                          <td className="px-6 py-4">
                            <span className={cn("border px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider", role.roleClass)}>
                              {role.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button onClick={() => handleRemoveRole(role.id)} className="text-red-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50 transition-colors"><Trash2 size={16}/></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
