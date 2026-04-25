import React, { useEffect, useState } from 'react';
import { Button } from './Button';

interface LandingPageProps {
  onJoin: (mode: 'login' | 'register') => void;
}

const BrandLogo: React.FC<{ className?: string, light?: boolean }> = ({ className = "", light = false }) => (
  <span className={`font-bold tracking-tight ${className}`}>
    <span className={light ? "text-black" : "text-white"}>de</span>
    <span className="text-[#00E68E]">Q</span>
  </span>
);

export const LandingPage: React.FC<LandingPageProps> = ({ onJoin }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const assetClasses = [
    {
      title: "Fractional Real Estate",
      desc: "Own verified land plots with legal deeds. High appreciation.",
      partner: "Jomee Jomaa",
      yield: "18% p.a.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
      ),
      color: "bg-purple-500",
      colSpan: "md:col-span-2",
      bgImage: "radial-gradient(circle at top right, rgba(168,85,247,0.2), transparent 70%)"
    },
    {
      title: "Agri-Finance",
      desc: "Fund farmers, share the harvest profits. Seasonal & secured.",
      partner: "iFarmer",
      yield: "15% p.a.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      ),
      color: "bg-emerald-500",
      colSpan: "md:col-span-1",
      bgImage: "radial-gradient(circle at top right, rgba(16,185,129,0.2), transparent 70%)"
    },
    {
      title: "Mutual Funds",
      desc: "Expert-managed baskets of stocks & bonds. Tax rebate eligible.",
      partner: "IDLC Asset Mgmt",
      yield: "14% p.a.",
      icon: (
         <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
      ),
      color: "bg-blue-500",
      colSpan: "md:col-span-1",
      bgImage: "radial-gradient(circle at top right, rgba(59,130,246,0.2), transparent 70%)"
    },
    {
      title: "Digital Gold",
      desc: "Buy 24K Hallmark gold instantly. Inflation hedge.",
      partner: "GoldKinen",
      yield: "Market Rate",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>
      ),
      color: "bg-yellow-500",
      colSpan: "md:col-span-1",
      bgImage: "radial-gradient(circle at top right, rgba(234,179,8,0.2), transparent 70%)"
    },
    {
      title: "Islamic DPS & Bonds",
      desc: "Shariah-compliant savings and govt. backed securities.",
      partner: "UCB / Bangladesh Bank",
      yield: "9.5% p.a.",
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
      ),
      color: "bg-teal-500",
      colSpan: "md:col-span-1",
      bgImage: "radial-gradient(circle at top right, rgba(20,184,166,0.2), transparent 70%)"
    }
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-x-hidden selection:bg-emerald-500 selection:text-black">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse-fast"></div>
        <div className="absolute bottom-[-10%] right-[-20%] w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px]"></div>
        <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[100px] animate-spin-slow"></div>
        {/* Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold tracking-tighter">
              <BrandLogo />
            </h1>
          </div>
          <div className="flex items-center gap-4 md:gap-6">
            <button onClick={() => onJoin('login')} className="text-sm font-medium text-gray-400 hover:text-white transition-colors">Sign In</button>
            <Button onClick={() => onJoin('register')} className="!px-5 !py-2 !rounded-full !text-sm">Join Now</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-36 pb-16 md:pt-48 md:pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-emerald-400">Bangladesh's First Investment Aggregator</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-tight animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            All Your Investments,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">One Platform.</span>
          </h1>
          
          <p className="text-base md:text-xl text-gray-300 font-medium max-w-3xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
             Why fragment your wealth across Gold apps, Bank portals, and Real Estate paperwork? <BrandLogo className="text-lg" /> unifies every asset class from Fractional Land to Mutual Funds into a single, analytics-driven dashboard. No forms, no friction, just pure portfolio intelligence.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <Button onClick={() => onJoin('register')} className="!text-base md:!text-lg !px-8 !py-3 md:!px-10 md:!py-4 w-full md:w-auto shadow-[0_0_30px_rgba(0,230,142,0.3)]">Start Investing Now</Button>
            <button onClick={() => onJoin('register')} className="px-8 py-3 md:px-10 md:py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white font-semibold transition-all w-full md:w-auto flex items-center justify-center gap-2 group text-base md:text-lg">
              View Demo
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* Growth/Graph Section */}
      <section className="relative z-10 py-16 md:py-24 px-6 border-t border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
             <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Compound Wealth,<br/><span className="text-emerald-500">Autopilot Mode.</span></h2>
                <p className="text-gray-300 font-medium text-lg mb-8 leading-relaxed">
                   Visualizing the difference between letting your cash sit in a bank versus diversifying with <BrandLogo className="text-lg" />. Our algorithm optimizes for maximum yield while mitigating risk, creating a customized growth trajectory for your future.
                </p>
                
                <div className="flex flex-wrap gap-4">
                   <div className="px-4 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span> AI Optimization
                   </div>
                   <div className="px-4 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span> Auto-Rebalancing
                   </div>
                </div>

                <div className="mt-10">
                   <Button onClick={() => document.getElementById('assets-section')?.scrollIntoView({ behavior: 'smooth' })} variant="outline" className="text-white hover:bg-white/10 border-white/20">
                      Explore Asset Classes
                   </Button>
                </div>
             </div>

             <div className="w-full md:w-1/2">
                {/* SVG Graph */}
                <div className="relative p-8 rounded-[2rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 shadow-2xl backdrop-blur-sm group hover:border-emerald-500/30 transition-all duration-500">
                   <div className="absolute top-6 left-8 flex gap-6 text-xs font-bold z-10 pointer-events-none">
                      <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_10px_#00E68E]"></span> <BrandLogo className="text-xs" /> Algorithm</div>
                      <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-600"></span> Traditional Bank</div>
                   </div>
                   
                   <svg viewBox="0 0 400 220" className="w-full h-auto mt-12 overflow-visible relative z-20">
                      <defs>
                        <linearGradient id="grad1" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#00E68E" stopOpacity="0.3" />
                          <stop offset="100%" stopColor="#00E68E" stopOpacity="0" />
                        </linearGradient>
                        <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                            <feMerge>
                                <feMergeNode in="coloredBlur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                      </defs>

                      {/* Grid Lines */}
                      <line x1="0" y1="200" x2="400" y2="200" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4"/>
                      <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4"/>
                      <line x1="0" y1="50" x2="400" y2="50" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="4 4"/>
                      
                      {/* Bank Line (Linear/Low) */}
                      <path d="M0,200 L100,190 L200,180 L300,170 L400,160" fill="none" stroke="#666" strokeWidth="2" strokeDasharray="5 5" />
                      
                      {/* deQ Line (Exponential) */}
                      <path d="M0,200 C80,200 150,160 250,100 S350,40 400,10" fill="none" stroke="#00E68E" strokeWidth="4" filter="url(#glow)" />
                      
                      {/* Area under deQ */}
                      <path d="M0,200 C80,200 150,160 250,100 S350,40 400,10 V200 H0 Z" fill="url(#grad1)" />

                      {/* Data Points */}
                      <circle cx="0" cy="200" r="4" fill="white" />
                      <circle cx="250" cy="100" r="4" fill="#00E68E" />
                      <circle cx="400" cy="10" r="6" fill="#00E68E" stroke="white" strokeWidth="2" />
                      
                      {/* Floating Label */}
                      <g className="animate-bounce" style={{animationDuration: '3s'}}>
                         <rect x="290" y="-15" width="120" height="28" rx="8" fill="#00E68E" />
                         <text x="350" y="4" fill="black" fontSize="11" fontWeight="bold" textAnchor="middle">upto 3.2x Growth</text>
                         <path d="M350,13 L355,20 L345,20 Z" fill="#00E68E" />
                      </g>
                   </svg>
                   
                   <div className="flex justify-between mt-6 text-xs text-gray-500 font-mono uppercase tracking-widest relative z-10">
                      <span>Start</span>
                      <span>Year 2</span>
                      <span>Year 5</span>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* NEW Asset Classes Section */}
      <section id="assets-section" className="relative z-10 py-24 px-6 bg-[#030303]">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
               <span className="text-emerald-500 font-bold tracking-widest uppercase text-xs mb-3 block">Marketplace</span>
               <h2 className="text-3xl md:text-5xl font-bold mb-4">A Universe of Assets</h2>
               <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                  Diversification is the only free lunch in finance. We bring the entire menu to your fingertips with one account.
               </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {assetClasses.map((asset, idx) => (
                  <div 
                    key={idx} 
                    className={`relative p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-300 group overflow-hidden ${asset.colSpan}`}
                    style={{ background: `linear-gradient(to bottom right, rgba(255,255,255,0.03), rgba(0,0,0,0.5))` }}
                  >
                     {/* Dynamic Background Glow */}
                     <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: asset.bgImage }}></div>
                     
                     <div className="relative z-10 h-full flex flex-col">
                        <div className="flex justify-between items-start mb-6">
                           <div className={`w-14 h-14 rounded-2xl ${asset.color} bg-opacity-20 flex items-center justify-center border border-white/5`}>
                              {asset.icon}
                           </div>
                           <span className={`px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold ${asset.color.replace('bg-', 'text-')}`}>
                              {asset.yield}
                           </span>
                        </div>
                        
                        <h3 className="text-2xl font-bold mb-2">{asset.title}</h3>
                        <p className="text-gray-400 leading-relaxed mb-8 flex-grow">
                           {asset.desc}
                        </p>
                        
                        <div className="pt-6 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest">
                           <span>Provider:</span>
                           <span className="text-white">{asset.partner}</span>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </section>

      {/* Value Prop Grid */}
      <section className="relative z-10 py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Top Investors Choose <BrandLogo className="text-3xl md:text-4xl" /></h2>
             <p className="text-gray-400">Features designed for the modern wealth builder.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Unified Dashboard</h3>
              <p className="text-gray-400 leading-relaxed">
                Access Gold, Land, Mutual Funds, and Agriculture through a single, intuitive app. No more fragmented chaos.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-7 h-7 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">High Yield Assets</h3>
              <p className="text-gray-400 leading-relaxed">
                Why settle for 8% FD rates? Access alternative assets like Agriculture (14-15%) and Fractional Land (18%+) previously reserved for the wealthy.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-all group hover:-translate-y-2">
              <div className="w-14 h-14 rounded-2xl bg-purple-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                 <svg className="w-7 h-7 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">AI Intelligence</h3>
              <p className="text-gray-400 leading-relaxed">
                Not sure where to start? Our AI analyzes your risk profile and suggests the perfect mix of assets to maximize your wealth trajectory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="relative z-10 py-16 md:py-24 px-6 bg-gradient-to-b from-transparent to-emerald-900/10">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Stop Losing to Inflation</h2>
            <p className="text-gray-400 text-lg">Traditional savings lose value. <BrandLogo className="text-lg" /> helps you beat the 9.5% inflation.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* The Old Way */}
            <div className="p-8 rounded-3xl border border-red-500/20 bg-red-500/5 relative overflow-hidden backdrop-blur-sm">
               <h3 className="text-xl font-bold text-red-400 mb-2">Traditional Savings</h3>
               <p className="text-4xl font-bold mb-4">6-8% <span className="text-sm font-normal text-gray-400">Return</span></p>
               <ul className="space-y-3 text-gray-400 text-sm">
                 <li className="flex gap-2">❌ Purchasing power drops</li>
                 <li className="flex gap-2">❌ Manual paperwork</li>
                 <li className="flex gap-2">❌ ৳5L+ minimum capital</li>
               </ul>
            </div>

             {/* The deQ Way */}
             <div className="p-10 rounded-3xl border border-emerald-500/50 bg-emerald-500/10 relative overflow-hidden shadow-[0_0_50px_rgba(0,230,142,0.1)] transform md:scale-105 backdrop-blur-md">
               <div className="absolute top-0 right-0 bg-emerald-500 text-black text-xs font-bold px-3 py-1 rounded-bl-xl">RECOMMENDED</div>
               <h3 className="text-xl font-bold text-emerald-400 mb-2 flex items-center gap-2"><BrandLogo /> Portfolio</h3>
               <p className="text-5xl font-bold mb-4 text-white">12-18% <span className="text-sm font-normal text-gray-400">Return</span></p>
               <ul className="space-y-3 text-gray-300 text-sm">
                 <li className="flex gap-2 items-center"><svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> Beats inflation easily</li>
                 <li className="flex gap-2 items-center"><svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> Start with just ৳500</li>
                 <li className="flex gap-2 items-center"><svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg> Auto-diversified safety</li>
               </ul>
               <Button onClick={() => onJoin('register')} className="w-full mt-8 font-bold">Switch to deQ</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Prototype Disclosure Section - NEW */}
      <section className="relative z-10 py-24 px-6">
         <div className="max-w-4xl mx-auto relative">
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-[3rem] blur-3xl opacity-30"></div>
            <div className="relative glass rounded-[2.5rem] border border-white/10 p-12 text-center overflow-hidden bg-black/40 backdrop-blur-xl">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
                
                <span className="inline-block py-1.5 px-4 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest mb-6 animate-pulse">
                   Active Prototype Phase
                </span>
                
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white tracking-tight">See Under The Hood</h2>
                <p className="text-gray-300 font-medium text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto">
                   You are exploring the <strong className="text-white">live functional prototype</strong> of <BrandLogo className="text-xl" />. 
                   While transactions are currently simulated, the <span className="text-emerald-500">asset logic</span>, <span className="text-emerald-500">portfolio projection</span>, and <span className="text-emerald-500">AI intelligence</span> are fully operational.
                   <br/><br/>
                   Create an account to test the user journey and secure your spot as an early adopter.
                </p>
                
                <Button onClick={() => onJoin('register')} className="!text-lg !px-8 !py-4 md:!px-12 md:!py-5 shadow-xl shadow-emerald-500/20 !rounded-2xl">
                   Join Alpha Access
                </Button>
                <p className="text-xs text-gray-400 font-medium mt-4">Limited spots available for early testing.</p>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 pt-20 pb-10 px-6 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tighter mb-2">
              <span className="text-white">de</span>
              <span className="text-[#00E68E]">Q</span>
            </h2>
            <p className="text-gray-500 text-sm">
              © 2026 deQ Technologies. <br />
              Making wealth creation accessible for everyone.
            </p>
          </div>
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-emerald-500 transition-colors">Terms</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Partners</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};