import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { Lock, Mail, User as UserIcon, ShieldAlert, ArrowRight, ArrowLeft } from 'lucide-react';

export const Auth: React.FC = () => {
  const { login, register, authLoading, authError, setActiveTab } = useStore();

  const [isLoginView, setIsLoginView] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoginView) {
      if (!email || !password) {
        alert("Please input both email and password credentials.");
        return;
      }
      const success = await login(email, password);
      if (success) {
        setActiveTab('catalog');
      }
    } else {
      if (!name || !email || !password) {
        alert("Please fill in all mandatory registration fields.");
        return;
      }
      const success = await register(name, email, password, isAdmin);
      if (success) {
        setActiveTab('catalog');
      }
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="w-full max-w-md space-y-8 bg-[#121214] border border-[#222226] p-8 sm:p-12 rounded-2xl shadow-2xl relative">
        
        <button
          onClick={() => setActiveTab('home')}
          className="absolute top-6 left-6 text-zinc-500 hover:text-white transition-colors cursor-pointer p-1"
          title="Return home"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Brand Header */}
        <div className="text-center space-y-4 pt-4">
          <img src="/logo.svg" alt="GoShop Logo" className="h-14 w-auto mx-auto object-contain" />
          <div>
            <h2 className="text-2xl font-black text-white tracking-tight uppercase">
              {isLoginView ? 'Client Portal' : 'Create Account'}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              {isLoginView ? 'Sign in to access private capsule releases' : 'Register for Zara Studio exclusive concierge'}
            </p>
          </div>
        </div>

        {/* Error notification */}
        {authError && (
          <div className="bg-red-950/80 border border-red-800 text-red-200 text-xs p-3 rounded text-center">
            {authError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLoginView && (
            <div className="space-y-1.5">
              <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Full Name</label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alexander Wright"
                  className="w-full bg-[#1b1b1f] text-xs text-white pl-10 pr-3 py-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@goshopstudio.com"
                className="w-full bg-[#1b1b1f] text-xs text-white pl-10 pr-3 py-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>
            {isLoginView && (
              <p className="text-[10px] text-zinc-500">Tip: Use <strong className="text-[#a3e6b5]">admin@goshop.com</strong> for simulated admin privileges.</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label className="text-xs text-zinc-400 font-semibold uppercase tracking-wider block">Security Key</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 w-4 h-4" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#1b1b1f] text-xs text-white pl-10 pr-3 py-3 rounded border border-[#2e2e34] focus:outline-none focus:border-[#a3e6b5]"
              />
            </div>
          </div>

          {!isLoginView && (
            <div className="pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isAdmin}
                  onChange={(e) => setIsAdmin(e.target.checked)}
                  className="rounded border-[#2e2e34] bg-[#1b1b1f] text-[#3e6b4e] focus:ring-0"
                />
                <span className="text-xs text-zinc-400 font-medium flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#d4a373]" />
                  <span>Request Atelier Administrator Status</span>
                </span>
              </label>
            </div>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="w-full bg-[#a3e6b5] hover:bg-[#8fd5a1] disabled:bg-zinc-700 text-[#0e0e10] py-4 rounded font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xl mt-4"
          >
            <span>{authLoading ? 'Verifying Credentials...' : isLoginView ? 'Authenticate Credentials' : 'Register Membership'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="pt-6 border-t border-[#222226] text-center">
          <button
            type="button"
            onClick={() => {
              setIsLoginView(!isLoginView);
              authError && useStore.setState({ authError: null });
            }}
            className="text-xs text-[#d4a373] hover:text-white transition-colors cursor-pointer font-semibold"
          >
            {isLoginView ? "Don't have an account? Register Atelier Membership" : "Already an Atelier Member? Sign In"}
          </button>
        </div>

      </div>
    </div>
  );
};
