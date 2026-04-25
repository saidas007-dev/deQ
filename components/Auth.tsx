import React, { useState } from 'react';
import { api } from '../services/api';
import { Button } from './Button';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
  onBack?: () => void;
  initialView?: 'login' | 'register';
}

export const Auth: React.FC<AuthProps> = ({ onLogin, onBack, initialView = 'login' }) => {
  const [isLogin, setIsLogin] = useState(initialView === 'login');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // State for Waitlist UI
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [waitlistedUser, setWaitlistedUser] = useState<User | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      let user;
      if (isLogin) {
        user = await api.auth.login(formData.email, formData.password);
        onLogin(user);
      } else {
        if (!formData.firstName || !formData.lastName) {
          throw new Error('Please fill in your name');
        }
        if (formData.password.length < 6) {
           throw new Error('Password must be at least 6 characters');
        }
        user = await api.auth.register(formData);
        
        // CHECK WAITLIST STATUS
        if (user.isWaitlisted) {
          setWaitlistedUser(user);
          setShowWaitlist(true);
        } else {
          onLogin(user);
        }
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEnterDemo = () => {
    if (waitlistedUser) {
      onLogin(waitlistedUser);
    }
  };

  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (!pass) return { score: 0, label: '', color: 'bg-gray-200 dark:bg-gray-700' };
    
    // Logic for strength score
    if (pass.length >= 6) score++;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass) || /[^A-Za-z0-9]/.test(pass)) score++;

    if (score <= 1) return { score, label: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score, label: 'Fair', color: 'bg-yellow-500' };
    if (score === 3) return { score, label: 'Good', color: 'bg-blue-500' };
    return { score, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getPasswordStrength(formData.password);

  // WAITLIST UI
  if (showWaitlist) {
     return (
       <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans">
          <div className="glass w-full max-w-md p-10 rounded-3xl border border-white/20 dark:border-white/10 relative z-10 shadow-2xl transition-all duration-300 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl text-center">
             <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-yellow-500/10 rounded-full flex items-center justify-center border border-yellow-500/20">
                    <svg className="w-10 h-10 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
             </div>
             
             <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">You're on the list!</h2>
             <p className="text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
               Due to high demand, our primary database is at capacity. We have reserved your spot and secured your account credentials.
             </p>
             
             <div className="bg-gray-50 dark:bg-white/5 p-6 rounded-2xl border border-gray-200 dark:border-white/10 mb-8">
                 <p className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-1">Your Status</p>
                 <p className="text-2xl font-bold text-gray-900 dark:text-white">Waitlist #31+</p>
                 <p className="text-xs text-gray-400 mt-2">Account Created • Spot Secured</p>
             </div>
             
             <Button onClick={handleEnterDemo} className="w-full !text-lg !py-4 font-bold">
                Enter Demo Mode
             </Button>
             <p className="text-xs text-gray-400 mt-4">
                You can still access the dashboard and simulate investments. Your activity will be stored locally in this browser.
             </p>
          </div>
       </div>
     );
  }

  // STANDARD AUTH UI
  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background Blobs - These are now global in App.tsx but kept here for auth isolation context if needed */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] animate-pulse-fast"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px]"></div>

      <div className="glass w-full max-w-md p-10 rounded-3xl border border-white/20 dark:border-white/10 relative z-10 shadow-2xl transition-all duration-300 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-xl">
        
        {onBack && (
           <button 
             onClick={onBack}
             className="absolute top-6 left-6 text-gray-400 hover:text-emerald-500 transition-colors"
             aria-label="Back to Home"
           >
             <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
             </svg>
           </button>
        )}

        <div className="text-center mb-10 flex flex-col items-center">
          <h1 className="text-6xl font-extrabold tracking-tighter mb-2">
            <span className="text-gray-900 dark:text-white">de</span>
            <span className="text-[#00E68E]">Q</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-300 font-medium tracking-wide text-sm uppercase">
            {isLogin ? 'Smart Investing Made Simple' : 'Start Building Wealth'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div className="flex gap-4">
              <div className="w-1/2">
                <label className="block text-xs font-bold uppercase mb-1 text-gray-600 dark:text-gray-400">First Name</label>
                <input 
                  name="firstName"
                  type="text" 
                  required={!isLogin}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all font-medium text-gray-900 dark:text-white"
                  placeholder="John"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>
              <div className="w-1/2">
                <label className="block text-xs font-bold uppercase mb-1 text-gray-600 dark:text-gray-400">Last Name</label>
                <input 
                  name="lastName"
                  type="text" 
                  required={!isLogin}
                  className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all font-medium text-gray-900 dark:text-white"
                  placeholder="Doe"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase mb-1 text-gray-600 dark:text-gray-400">Email Address</label>
            <input 
              name="email"
              type="email" 
              required
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all font-medium text-gray-900 dark:text-white"
              placeholder="investor@deq.com"
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase mb-1 text-gray-600 dark:text-gray-400">Password</label>
            <input 
              name="password"
              type="password" 
              required
              className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all font-medium text-gray-900 dark:text-white"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
            />
            
            {/* Password Strength Indicator */}
            {!isLogin && formData.password && (
              <div className="mt-2 transition-all duration-300">
                <div className="flex gap-1 h-1.5 mb-1">
                  {[1, 2, 3, 4].map((level) => (
                    <div 
                      key={level}
                      className={`flex-1 rounded-full transition-all duration-300 ${
                        level <= strength.score ? strength.color : 'bg-gray-200 dark:bg-white/10'
                      }`}
                    ></div>
                  ))}
                </div>
                <div className="flex justify-between items-center text-xs">
                   <span className="text-gray-500 dark:text-gray-400">Security</span>
                   <span className={`font-medium transition-colors duration-300 ${strength.color.replace('bg-', 'text-')}`}>
                     {strength.label}
                   </span>
                </div>
              </div>
            )}
          </div>
          
          {error && (
             <div className="text-red-500 text-xs font-bold text-center bg-red-500/10 py-3 rounded-xl border border-red-500/20">
               {error}
             </div>
          )}

          <Button type="submit" className="w-full mt-4 !py-4 !text-lg !text-black font-bold" isLoading={loading}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </Button>
          
          {/* Disclaimer */}
          {!isLogin && (
            <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
               <p className="text-[10px] text-center text-blue-400 leading-tight">
                 <strong>Prototype Notice:</strong> No real money is processed. You will receive a simulated balance of <strong>৳30,000</strong> to explore the platform features safely.
               </p>
            </div>
          )}
        </form>
        
        <div className="mt-8 text-center text-sm">
          <p className="text-gray-500 dark:text-gray-400">
            {isLogin ? "New to deQ? " : "Existing User? "}
            <button 
              onClick={() => {
                setIsLogin(!isLogin); 
                setError('');
                setFormData({firstName: '', lastName: '', email: '', password: ''});
              }}
              className="text-emerald-500 font-bold hover:underline transition-all"
            >
              {isLogin ? 'Create Profile' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};