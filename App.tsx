import React, { useState, useEffect } from 'react';
import { api } from './services/api';
import { AppState, User } from './types';
import { ThemeToggle } from './components/ThemeToggle';
import { Auth } from './components/Auth';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { LandingPage } from './components/LandingPage';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>({
    user: null,
    theme: 'dark',
    portfolio: [],
    isLoading: true,
    notifications: []
  });
  
  const [view, setView] = useState<'landing' | 'auth'>('landing');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    // Check session asynchronously
    const checkSession = async () => {
      try {
        const user = await api.auth.getSession();
        setAppState(prev => ({ ...prev, user, isLoading: false }));
        // If user exists, view logic is handled in render (shows dashboard)
      } catch (e) {
        console.error("Session check failed", e);
        setAppState(prev => ({ ...prev, user: null, isLoading: false }));
      }
    };
    checkSession();

    // Apply theme
    if (appState.theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [appState.theme]);

  const toggleTheme = () => {
    setAppState(prev => ({ 
      ...prev, 
      theme: prev.theme === 'dark' ? 'light' : 'dark' 
    }));
  };

  const handleLogin = (user: User) => {
    setAppState(prev => ({ ...prev, user }));
  };

  const handleLogout = async () => {
    await api.auth.signOut();
    setAppState(prev => ({ ...prev, user: null, portfolio: [] }));
    setView('landing'); // Go back to landing page on logout
  };

  const handleOnboardingComplete = (user: User) => {
    setAppState(prev => ({ ...prev, user }));
  };

  if (appState.isLoading) {
    return <div className="min-h-screen bg-black flex items-center justify-center text-emerald-500 font-bold text-xl tracking-wider">Loading deQ...</div>;
  }

  // Render Logic
  // 1. If user is logged in -> Dashboard (or Onboarding)
  // 2. If user is NOT logged in:
  //    a. If view is 'landing' -> LandingPage
  //    b. If view is 'auth' -> Auth Screen

  if (appState.user) {
    return (
      <div className="min-h-screen relative transition-colors duration-300 overflow-x-hidden">
        {/* Global Background Blobs for Dashboard */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {appState.theme === 'dark' ? (
            <div className="absolute top-0 left-0 w-full h-full bg-[#0a0a0a]">
               <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse-fast"></div>
               <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]"></div>
               <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[100px] animate-spin-slow" style={{animationDuration: '20s'}}></div>
            </div>
          ) : (
            <div className="absolute top-0 left-0 w-full h-full bg-gray-50">
               <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse-fast opacity-60"></div>
               <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-200/40 rounded-full blur-[120px]"></div>
            </div>
          )}
        </div>

        <div className="relative z-10">
          <div className="absolute top-4 right-4 z-50">
            <ThemeToggle theme={appState.theme} toggleTheme={toggleTheme} />
          </div>

          {!appState.user.onboardingComplete ? (
            <Onboarding onComplete={handleOnboardingComplete} />
          ) : (
            <Dashboard user={appState.user} onLogout={handleLogout} />
          )}
        </div>
      </div>
    );
  }

  // Not Logged In
  if (view === 'landing') {
    return <LandingPage onJoin={(mode) => {
        setAuthMode(mode || 'register');
        setView('auth');
    }} />;
  }

  // Auth View
  return (
    <div className="min-h-screen relative transition-colors duration-300 overflow-x-hidden">
        {/* Reuse dashboard background for consistency in Auth */}
         <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {appState.theme === 'dark' ? (
            <div className="absolute top-0 left-0 w-full h-full bg-[#0a0a0a]">
               <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse-fast"></div>
               <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]"></div>
            </div>
          ) : (
            <div className="absolute top-0 left-0 w-full h-full bg-gray-50">
               <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] animate-pulse-fast opacity-60"></div>
            </div>
          )}
        </div>

        <div className="relative z-10">
           <Auth onLogin={handleLogin} onBack={() => setView('landing')} initialView={authMode} />
        </div>
    </div>
  );
};

export default App;