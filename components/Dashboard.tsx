import React, { useState, useEffect, useRef, useMemo } from 'react';
import { api } from '../services/api';
import { User, InvestmentProduct, PortfolioItem, Goal, Notification } from '../types';
import { Button } from './Button';

// --- Helpers & Sub-components ---

const getIconForType = (type: string) => {
   // Highly Realistic Asset Icons
   if (type === 'Gold')
     return <svg className="w-8 h-8 text-yellow-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/><circle cx="12" cy="12" r="9" stroke="currentColor" /></svg>;
   if (type === 'Mutual Fund')
     return <svg className="w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 21h18M5 17l10-10" strokeLinecap="round" strokeLinejoin="round"/></svg>;
   if (type.includes('Agriculture')) 
     return <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/></svg>; 
   if (type.includes('Land')) 
     return <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>; 
   if (type.includes('Islamic')) 
     return <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>; 
   if (type.includes('FD') || type.includes('Govt'))
     return <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" strokeLinecap="round" strokeLinejoin="round"/></svg>; 
   
   return <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round"/></svg>;
};

const ProductCard: React.FC<{ product: InvestmentProduct, onInvest: (p: InvestmentProduct) => void, minimal?: boolean }> = ({ product, onInvest, minimal }) => (
  <div className={`glass p-8 rounded-3xl border border-gray-200 dark:border-white/10 hover:border-emerald-500/50 transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-[0_10px_40px_rgba(0,230,142,0.15)] group flex flex-col h-full bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md shadow-sm dark:shadow-none ${minimal ? 'bg-transparent border-none shadow-none p-0' : ''}`}>
    <div className="flex justify-between items-start mb-6">
      <div className="w-14 h-14 rounded-2xl bg-white/50 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center">
         {getIconForType(product.type)}
      </div>
      <span className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
        product.riskLevel === 'Low' ? 'border-emerald-500/30 text-emerald-600 dark:text-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/5' :
        product.riskLevel === 'Medium' ? 'border-yellow-500/30 text-yellow-600 dark:text-yellow-500 bg-yellow-500/10 dark:bg-yellow-500/5' :
        'border-red-500/30 text-red-600 dark:text-red-500 bg-red-500/10 dark:bg-red-500/5'
      }`}>{product.riskLevel}</span>
    </div>
    
    <h3 className="text-xl font-bold mb-2 leading-tight text-gray-900 dark:text-white">{product.name}</h3>
    <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 flex items-center gap-2 font-medium">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      {product.partner}
    </p>

    {/* Benefits List */}
    {!minimal && product.benefits && (
      <div className="mb-6 space-y-2">
        {product.benefits.slice(0, 3).map((benefit, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300 font-medium">
            <svg className="w-3 h-3 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            {benefit}
          </div>
        ))}
      </div>
    )}
    
    <div className="mt-auto">
      <div className="flex justify-between items-end mb-8 p-4 bg-gray-50/80 dark:bg-[#1a1a1a] rounded-2xl border border-gray-100 dark:border-white/5">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wide font-bold">Return</p>
          <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">{product.yield}%</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wide font-bold">Min Invest</p>
          <p className="font-bold text-lg text-gray-900 dark:text-white">৳ {product.minInvest.toLocaleString()}</p>
        </div>
      </div>

      <Button variant="secondary" className="w-full group-hover:bg-emerald-500 group-hover:text-black group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(0,230,142,0.4)] transition-all duration-300 font-semibold" onClick={() => onInvest(product)}>
        Invest Now
      </Button>
    </div>
  </div>
);

const AnalyticsView: React.FC<{ portfolio: PortfolioItem[], totalValue: number, portfolioYield: number }> = ({ portfolio, totalValue, portfolioYield }) => {
  // Generate a dynamic curve based on yield
  const generateChartData = () => {
     if (portfolio.length === 0) return Array(10).fill(50); // Flat line
     
     const points = [];
     let current = 50;
     const volatility = 0.5; // Low volatility
     const growthFactor = portfolioYield / 5; // Steeper slope for higher yield

     for (let i = 0; i < 20; i++) {
        current += growthFactor + (Math.random() * volatility - volatility/2);
        points.push(Math.min(100, Math.max(0, current)));
     }
     return points;
  };

  const chartPoints = useMemo(() => generateChartData(), [portfolio, portfolioYield]);
  const healthScore = Math.min(100, Math.round(portfolioYield * 5 + (portfolio.length * 5)));
  
  return (
    <div className="space-y-8 animate-fade-in-up">
       {/* Wealth Projection Graph */}
       <div className="glass p-10 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md relative overflow-hidden shadow-sm dark:shadow-none">
           <div className="flex justify-between items-end mb-8 relative z-10">
               <div>
                   <h3 className="text-sm font-mono text-emerald-600 dark:text-emerald-500 mb-1">WEALTH_PROJECTION</h3>
                   <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Your Wealth Trajectory</h2>
               </div>
               <div className="text-right">
                   <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-bold">Portfolio Health</p>
                   <p className="text-4xl font-bold text-emerald-600 dark:text-emerald-400">{healthScore}/100</p>
               </div>
           </div>

           {/* Dynamic SVG Chart */}
           <div className="h-64 w-full relative z-10">
               <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 100">
                   <defs>
                       <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                           <stop offset="0%" stopColor="#00E68E" stopOpacity="0.4" />
                           <stop offset="100%" stopColor="#00E68E" stopOpacity="0" />
                       </linearGradient>
                   </defs>
                   {/* Line */}
                   <path 
                       d={`M0,100 ${chartPoints.map((p, i) => `L${(i / (chartPoints.length - 1)) * 100},${100 - p}`).join(' ')}`}
                       fill="none" 
                       stroke="#00E68E" 
                       strokeWidth="2" 
                       vectorEffect="non-scaling-stroke"
                   />
                   {/* Area */}
                   <path 
                       d={`M0,100 ${chartPoints.map((p, i) => `L${(i / (chartPoints.length - 1)) * 100},${100 - p}`).join(' ')} L100,100 Z`}
                       fill="url(#chartGradient)" 
                   />
               </svg>
               {/* Grid Lines */}
               <div className="absolute inset-0 border-t border-b border-gray-100 dark:border-white/5 flex flex-col justify-between pointer-events-none">
                   <div className="w-full h-px bg-gray-100 dark:bg-white/5"></div>
                   <div className="w-full h-px bg-gray-100 dark:bg-white/5"></div>
                   <div className="w-full h-px bg-gray-100 dark:bg-white/5"></div>
               </div>
           </div>

           {/* Metrics Overlay */}
           <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-gray-200 dark:border-white/10 relative z-10">
               <div>
                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold">Est. Annual Return</p>
                   <p className="text-xl font-bold text-gray-900 dark:text-white mt-1">৳ {Math.floor(totalValue * (portfolioYield/100)).toLocaleString()}</p>
               </div>
               <div>
                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold">Sharpe Ratio (Sim)</p>
                   <p className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-1">2.4</p>
               </div>
               <div>
                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase tracking-widest font-bold">Risk Factor</p>
                   <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">Low-Med</p>
               </div>
           </div>

           {/* Background Grid */}
           <div className="absolute inset-0 bg-[linear-gradient(rgba(0,230,142,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,230,142,0.03)_1px,transparent_1px)] bg-[size:40px_40px] dark:bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)]"></div>
       </div>
    </div>
  );
};

const GoalsView: React.FC<{ user: User, dailyProfitVelocity: number, simulatedTime: number, totalValue: number, currentRiskScore: number }> = ({ user, dailyProfitVelocity, simulatedTime, totalValue, currentRiskScore }) => {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoalText, setNewGoalText] = useState('');
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [deadline, setDeadline] = useState('');

  const totalWealth = user.walletBalance + totalValue;

  useEffect(() => {
    const fetchGoals = async () => {
      const data = await api.goals.getGoals(user.id);
      setGoals(data);
    };
    fetchGoals();
  }, [user.id]);

  const addGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGoalText.trim() || !targetAmount || !deadline) return;
    const newGoal: Goal = {
      id: Date.now().toString(),
      text: newGoalText,
      targetAmount: targetAmount,
      deadline,
      completed: false
    };
    const updated = [...goals, newGoal];
    setGoals(updated);
    await api.goals.updateGoals(user.id, updated);
    setNewGoalText('');
    setTargetAmount(0);
    setDeadline('');
  };

  const deleteGoal = async (id: string) => {
    const updated = goals.filter(g => g.id !== id);
    setGoals(updated);
    await api.goals.updateGoals(user.id, updated);
  };

  return (
    <div className="animate-fade-in-up max-w-6xl mx-auto space-y-10">
       <div className="flex gap-8 items-start flex-col md:flex-row">
           {/* Add Goal Form */}
           <div className="w-full md:w-1/3 glass p-8 rounded-3xl border border-gray-200 dark:border-white/10 sticky top-4 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md shadow-sm dark:shadow-none">
              <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Track New Goal</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-6 font-medium">Create a target for your wealth.</p>
              
              <form onSubmit={addGoal} className="space-y-5">
                  <div>
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Goal Name</label>
                      <input type="text" className="w-full p-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-xl mt-1 text-gray-900 dark:text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50" placeholder="e.g. Dream House" value={newGoalText} onChange={e => setNewGoalText(e.target.value)} required />
                  </div>
                  <div>
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Target Amount (BDT)</label>
                      <input type="number" className="w-full p-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-xl mt-1 text-gray-900 dark:text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50" placeholder="10000000" value={targetAmount || ''} onChange={e => setTargetAmount(Number(e.target.value))} required />
                  </div>
                  <div>
                      <label className="text-xs font-bold text-gray-500 dark:text-gray-400 uppercase">Deadline</label>
                      <input type="date" className="w-full p-3 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-xl mt-1 text-gray-900 dark:text-white outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50" value={deadline} onChange={e => setDeadline(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full text-black font-semibold">Create Goal Tracker</Button>
              </form>
           </div>

           {/* Goals List */}
           <div className="w-full md:w-2/3 space-y-6">
               {goals.length === 0 && (
                   <div className="text-center py-20 bg-gray-100/50 dark:bg-[#121212]/50 rounded-3xl border border-dashed border-gray-300 dark:border-white/10">
                       <p className="text-gray-500 dark:text-gray-400">No active goals found.</p>
                   </div>
               )}

               {goals.map(goal => {
                   const daysRemaining = (new Date(goal.deadline!).getTime() - simulatedTime) / (1000 * 60 * 60 * 24);
                   
                   // Calculations
                   const projectedGrowth = dailyProfitVelocity * Math.max(0, daysRemaining);
                   const projectedTotal = totalWealth + projectedGrowth;
                   const gap = Math.max(0, goal.targetAmount - projectedTotal);
                   
                   // Likelihood Logic
                   let likelihood = Math.min(100, (projectedTotal / goal.targetAmount) * 100);
                   let riskWarning = false;

                   // Risk Factor Adjustment: Short term (< 1 year) + High Risk Portfolio (> 2.0)
                   if (daysRemaining < 365 && currentRiskScore > 2.0) {
                      likelihood *= 0.85; // Penalize by 15%
                      riskWarning = true;
                   }
                   
                   // Determine Status Colors
                   let statusColor = "text-emerald-500";
                   let barColor = "bg-emerald-500";
                   
                   if (likelihood < 50) { 
                      statusColor = "text-red-500"; 
                      barColor = "bg-red-500";
                   } else if (likelihood < 85) { 
                      statusColor = "text-yellow-500"; 
                      barColor = "bg-yellow-500";
                   }

                   // Visual Widths
                   const currentWidth = Math.min(100, (totalWealth / goal.targetAmount) * 100);
                   const projectedWidth = Math.min(100 - currentWidth, (projectedGrowth / goal.targetAmount) * 100);

                   return (
                       <div key={goal.id} className="glass p-8 rounded-3xl border border-gray-200 dark:border-white/10 hover:border-emerald-500/30 transition-all group relative overflow-hidden bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md shadow-sm dark:shadow-none">
                           <div className="flex justify-between items-start mb-6 relative z-10">
                               <div>
                                   <h3 className="text-xl font-bold text-gray-900 dark:text-white">{goal.text}</h3>
                                   <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Target: <span className="text-gray-900 dark:text-white font-mono">৳{goal.targetAmount.toLocaleString()}</span> by {new Date(goal.deadline!).toLocaleDateString()}</p>
                               </div>
                               <button onClick={() => deleteGoal(goal.id)} className="p-2 hover:bg-red-500/10 dark:hover:bg-red-500/20 rounded-full text-gray-400 hover:text-red-500 transition-colors">✕</button>
                           </div>

                           {/* Visual Progress Bar */}
                           <div className="mb-6 relative z-10">
                              <div className="flex justify-between text-[10px] uppercase font-bold text-gray-500 dark:text-gray-400 mb-2">
                                 <span>Current Wealth</span>
                                 <span>Projected (+{Math.ceil(daysRemaining)} days)</span>
                                 <span>Target</span>
                              </div>
                              <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden flex relative">
                                 {/* Current */}
                                 <div className="h-full bg-blue-500 relative group/bar" style={{width: `${currentWidth}%`}}>
                                     <div className="absolute opacity-0 group-hover/bar:opacity-100 bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none">
                                         Current: ৳{totalWealth.toLocaleString()}
                                     </div>
                                 </div>
                                 {/* Projected */}
                                 <div className={`h-full ${barColor} opacity-50 relative group/bar2`} style={{width: `${projectedWidth}%`}}>
                                     <div className="absolute opacity-0 group-hover/bar2:opacity-100 bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-20 pointer-events-none">
                                         Projected: +৳{Math.floor(projectedGrowth).toLocaleString()}
                                     </div>
                                 </div>
                                 
                                 {/* Target Marker */}
                                 <div className="absolute right-0 top-0 bottom-0 w-0.5 bg-white z-10"></div>
                              </div>
                           </div>

                           <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4 relative z-10">
                               <div className="bg-gray-50/50 dark:bg-[#1a1a1a] p-4 rounded-xl border border-gray-100 dark:border-white/5">
                                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">Feasibility</p>
                                   <p className={`text-2xl font-bold ${statusColor}`}>{Math.round(likelihood)}%</p>
                               </div>
                               <div className="bg-gray-50/50 dark:bg-[#1a1a1a] p-4 rounded-xl border border-gray-100 dark:border-white/5">
                                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">Gap</p>
                                   <p className="text-xl font-bold text-gray-900 dark:text-white">৳ {Math.round(gap).toLocaleString()}</p>
                               </div>
                               <div className="bg-gray-50/50 dark:bg-[#1a1a1a] p-4 rounded-xl border border-gray-100 dark:border-white/5 hidden md:block">
                                   <p className="text-[10px] text-gray-500 dark:text-gray-400 uppercase font-bold">Daily Velocity</p>
                                   <p className="text-xl font-bold text-blue-500 dark:text-blue-400">+৳ {Math.floor(dailyProfitVelocity)}/d</p>
                               </div>
                           </div>
                           
                           {/* Risk Warning Badge */}
                           {riskWarning && (
                               <div className="relative z-10 flex items-center gap-2 text-xs text-orange-600 dark:text-orange-400 bg-orange-500/10 p-3 rounded-xl border border-orange-500/20 mt-4 font-medium">
                                   <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                                   <span><strong>Volatility Warning:</strong> Your portfolio risk is High for this short-term goal. Consider shifting to stable assets (FD/Govt) to secure the target.</span>
                               </div>
                           )}

                           {!riskWarning && likelihood < 100 && (
                               <div className="relative z-10 text-xs text-gray-500 dark:text-gray-400 bg-gray-50/50 dark:bg-[#1a1a1a] p-3 rounded-xl mt-4 font-medium">
                                   💡 To close the gap, consider adding <strong>৳ {Math.ceil(gap / Math.max(1, daysRemaining)).toLocaleString()}</strong> more investment.
                               </div>
                           )}
                       </div>
                   );
               })}
           </div>
       </div>
    </div>
  );
};

// --- Main Dashboard Component ---

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user: initialUser, onLogout }) => {
  const [user, setUser] = useState(initialUser);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'invest' | 'portfolio' | 'analytics' | 'goals'>('dashboard');
  const [products, setProducts] = useState<InvestmentProduct[]>([]);
  const [basePortfolio, setBasePortfolio] = useState<PortfolioItem[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // Real-Time State
  const [currentTime, setCurrentTime] = useState<number>(Date.now());
  const [timeZone, setTimeZone] = useState<string>('Local');
  
  // Modals & Popups
  const [selectedProduct, setSelectedProduct] = useState<InvestmentProduct | null>(null);
  const [investAmount, setInvestAmount] = useState<number>(0);
  const [isInvestModalOpen, setIsInvestModalOpen] = useState(false);
  const [isProcessingInvest, setIsProcessingInvest] = useState(false);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [withdrawItem, setWithdrawItem] = useState<{item: PortfolioItem, profit: number, total: number, isMatured: boolean} | null>(null);
  
  // Deposit State (SSL Mock)
  const [depositAmount, setDepositAmount] = useState<string>('');
  const [depositMethod, setDepositMethod] = useState<'card' | 'bkash' | 'nagad'>('card');
  const [isProcessingDeposit, setIsProcessingDeposit] = useState(false);
  const [isProcessingWithdraw, setIsProcessingWithdraw] = useState(false);

  const notifRef = useRef<HTMLDivElement>(null);

  // 1. Fetch Real Time from Public API (Asia/Dhaka)
  useEffect(() => {
    const fetchRealTime = async () => {
      try {
        const response = await fetch('https://worldtimeapi.org/api/timezone/Asia/Dhaka');
        const data = await response.json();
        const serverTime = new Date(data.datetime).getTime();
        setCurrentTime(serverTime);
        setTimeZone(data.timezone);
      } catch (e) {
        console.warn("Could not fetch external time, falling back to local system time.");
        setCurrentTime(Date.now());
      }
    };
    fetchRealTime();

    // Tick every second
    const interval = setInterval(() => {
      setCurrentTime(prev => prev + 1000); 
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Data Loading
  useEffect(() => {
    const loadData = async () => {
      const p = await api.investments.getAll();
      const port = await api.investments.getPortfolio(user.id);
      const notifs = await api.notifications.getAll(user.id);
      setProducts(p);
      setBasePortfolio(port);
      setNotifications(notifs);
    };
    loadData();

    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [user.id]);

  // Derived State: Calculate Portfolio Values
  const { livePortfolio, totalValue, totalInvested, totalGain, portfolioYield, dailyProfitVelocity, diversityCount, cashRatio } = useMemo(() => {
    let tValue = 0;
    let tInvested = 0;
    let weightedYieldSum = 0;
    let dailyVelocity = 0;
    
    const uniqueTypes = new Set<string>();

    const calculated = basePortfolio.map(item => {
      const product = products.find(p => p.name === item.productName);
      uniqueTypes.add(product?.type || 'Other');
      
      let purchaseTime = new Date(item.purchaseDate).getTime();
      
      // SAFEGUARD: If purchase date is in the future (from previous simulations), clamp it to now.
      if (purchaseTime > currentTime) {
         purchaseTime = currentTime; 
      }
      
      const msElapsed = currentTime - purchaseTime;
      // Real fractional days elapsed
      const daysElapsed = Math.max(0, msElapsed / (1000 * 60 * 60 * 24));
      
      const durationMonths = product?.durationMonths || 12;
      const durationDays = durationMonths * 30;
      
      // Maturity Logic
      const isMatured = daysElapsed >= durationDays;
      const interestDays = isMatured ? durationDays : daysElapsed; // Cap interest at duration
      
      const annualYield = product?.yield || 8; 
      // Formula: P * (r/100) * (t/365)
      const interest = item.investedAmount * (annualYield / 100) * (interestDays / 365);
      
      const currentVal = item.investedAmount + interest;
      
      tValue += currentVal;
      tInvested += item.investedAmount;
      weightedYieldSum += (annualYield * item.investedAmount);

      if (!isMatured) {
          dailyVelocity += (item.investedAmount * (annualYield / 100) / 365);
      }
      
      return {
        ...item,
        currentValue: currentVal,
        interest,
        daysElapsed,
        durationDays,
        isMatured,
        productType: product?.type || 'Other'
      };
    });

    const avgYield = tInvested > 0 ? weightedYieldSum / tInvested : 0;
    const totalAssets = user.walletBalance + tValue;
    const cRatio = totalAssets > 0 ? user.walletBalance / totalAssets : 0;

    return {
      livePortfolio: calculated,
      totalValue: tValue,
      totalInvested: tInvested,
      totalGain: tValue - tInvested,
      portfolioYield: avgYield,
      dailyProfitVelocity: dailyVelocity,
      diversityCount: uniqueTypes.size,
      cashRatio: cRatio
    };
  }, [basePortfolio, currentTime, products, user.walletBalance]);

  // Calculate Risk Score for Goals
  const currentRiskScore = useMemo(() => {
    if (totalInvested === 0) return 0;
    let weightedRisk = 0;
    livePortfolio.forEach(item => {
        const product = products.find(p => p.name === item.productName);
        const riskVal = product?.riskLevel === 'High' ? 3 : product?.riskLevel === 'Medium' ? 2 : 1;
        weightedRisk += (riskVal * item.investedAmount);
    });
    return weightedRisk / totalInvested;
  }, [livePortfolio, totalInvested, products]);

  // --- STATIC DECISION TREE INSIGHT LOGIC ---
  const intelligence = useMemo(() => {
    const assetTypes = new Set(livePortfolio.map(p => p.productType));
    const hasGold = assetTypes.has('Gold');
    const hasAgri = assetTypes.has('Agriculture');
    const hasLand = assetTypes.has('Land');
    
    // Scenario 1: New Investor / Zero Investments
    if (totalInvested === 0) {
       if (user.walletBalance < 5000) {
          return {
             title: 'Start Your Journey',
             message: `You have ৳${user.walletBalance.toLocaleString()} available. Digital Gold allows you to start investing with as little as ৳500 to build a habit.`,
             action: 'View Gold',
             target: 'invest'
          };
       }
       return {
          title: 'Uninvested Capital Detected',
          message: `Your entire balance of ৳${user.walletBalance.toLocaleString()} is idle. Inflation is eroding its value. Start a Fixed Deposit today to secure it.`,
          action: 'Start FD',
          target: 'invest'
       };
    }

    // Scenario 2: High Cash Drag (> 50% uninvested)
    if (cashRatio > 0.5) {
       return {
          title: 'Maximize Capital Efficiency',
          message: `Over 50% of your net worth is sitting in cash. Allocate surplus to Agri-Finance for ~15% returns in 6 months.`,
          action: 'Boost Returns',
          target: 'invest'
       };
    }

    // Scenario 3: Concentration Risk (Only 1 asset type)
    if (diversityCount === 1) {
       let advice = "";
       let target = "Mutual Fund";
       if (hasGold) { advice = "Gold protects value but doesn't generate income."; target = "Mutual Fund"; }
       else if (hasAgri) { advice = "Agri is high-yield but carries risk."; target = "Govt"; }
       else { advice = "Diversification reduces risk."; target = "Mutual Fund"; }

       return {
          title: 'Diversify Your Portfolio',
          message: `You are heavily exposed to a single asset class. ${advice} Consider balancing with ${target}s.`,
          action: `Explore ${target}s`,
          target: 'invest'
       };
    }

    // Scenario 4: Yield Optimization (< 12% Yield)
    if (portfolioYield < 12 && !hasLand) {
       return {
          title: 'Unlock Higher Yields',
          message: `Your portfolio average is ${portfolioYield.toFixed(1)}%. Fractional Land can boost your long-term APY above 18% with legal ownership.`,
          action: 'View Land',
          target: 'invest'
       };
    }

    // Scenario 5: Optimized / Maintenance
    return {
       title: 'Portfolio Optimized',
       message: `Great job! Your portfolio is well-diversified across ${diversityCount} sectors with a healthy ${portfolioYield.toFixed(1)}% yield. Keep monitoring.`,
       action: 'View Analytics',
       target: 'analytics'
    };

  }, [totalInvested, user.walletBalance, cashRatio, diversityCount, portfolioYield, livePortfolio]);


  // Handlers
  const handleInvestClick = (product: InvestmentProduct) => {
    setSelectedProduct(product);
    setInvestAmount(product.minInvest);
    setIsInvestModalOpen(true);
  };

  const confirmInvestment = async () => {
    if (!selectedProduct) return;
    setIsProcessingInvest(true);
    try {
      // Use REAL TIME for purchase date
      const currentDateIso = new Date(currentTime).toISOString();
      await api.investments.invest(user.id, selectedProduct.id, investAmount, currentDateIso);
      
      const updatedPortfolio = await api.investments.getPortfolio(user.id);
      const updatedUser = await api.auth.getSession();
      setBasePortfolio(updatedPortfolio);
      if (updatedUser) setUser(updatedUser);
      setIsInvestModalOpen(false);
      setActiveTab('portfolio');
    } catch (e: any) {
      alert(e.message);
    } finally {
      setIsProcessingInvest(false);
    }
  };

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseInt(depositAmount);
    if (!amount || amount <= 0) return;
    setIsProcessingDeposit(true);
    try {
      await api.users.addFunds(user.id, amount);
      const updatedUser = await api.auth.getSession();
      if (updatedUser) setUser(updatedUser);
      setIsDepositModalOpen(false);
      setDepositAmount('');
    } catch (e) {
      console.error(e);
    } finally {
      setIsProcessingDeposit(false);
    }
  };

  const handleWithdraw = async (type: 'profit' | 'full') => {
    if (!withdrawItem) return;
    setIsProcessingWithdraw(true);
    try {
        const amount = type === 'full' ? withdrawItem.total : withdrawItem.profit;
        await api.investments.withdraw(user.id, withdrawItem.item.id, type, amount);
        
        const updatedUser = await api.auth.getSession();
        if (updatedUser) setUser(updatedUser);
        
        const updatedPortfolio = await api.investments.getPortfolio(user.id);
        setBasePortfolio(updatedPortfolio);
        
        setWithdrawItem(null);
    } catch (e) {
        console.error(e);
    } finally {
        setIsProcessingWithdraw(false);
    }
  };

  const toggleNotifications = async () => {
    if (!isNotifOpen) {
       setIsNotifOpen(true);
       const notifs = await api.notifications.getAll(user.id);
       setNotifications(notifs);
       await api.notifications.markRead(user.id);
    } else {
       setIsNotifOpen(false);
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="w-full max-w-[1920px] mx-auto px-4 md:px-8 lg:px-12 py-8 pb-24 md:pb-8 transition-all duration-300 font-sans">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-6 md:mb-12 gap-4 md:gap-6">
        <div className="flex flex-col items-start gap-0.5 self-start md:self-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight flex items-center">
            <span className="text-gray-900 dark:text-white">de</span>
            <span className="text-[#00E68E]">Q</span>
            {user.isWaitlisted && (
               <span className="ml-3 px-2 py-0.5 rounded-full border border-yellow-500/30 bg-yellow-500/10 text-yellow-500 text-[10px] uppercase font-bold tracking-wider">Demo Mode</span>
            )}
          </h1>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 tracking-wide">
             All your investments. One platform.
          </p>
        </div>

        <div className="flex items-center gap-2 md:gap-6 w-full md:w-auto justify-between md:justify-end">
          
          {/* Time & Wallet Section - Optimized for Mobile */}
          <div className="flex items-center gap-3 md:gap-6 bg-white/60 dark:bg-white/5 backdrop-blur-md px-4 py-2 md:px-6 md:py-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-lg shrink min-w-0">
             {/* Clock - Hidden Mobile */}
             <div className="border-r border-gray-200 dark:border-white/10 pr-6 hidden md:block">
                 <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">Dhaka, BD ({timeZone})</p>
                 <p className="font-mono text-emerald-500 font-bold text-lg min-w-[140px]">
                   {new Date(currentTime).toLocaleString('en-US', { 
                     hour: '2-digit', minute: '2-digit', second: '2-digit', 
                     day: 'numeric', month: 'short', year: 'numeric' 
                   })}
                 </p>
             </div>
             
             {/* Wallet */}
             <div className="min-w-0 flex-1">
               <div className="flex items-center gap-2 mb-0.5 md:mb-1">
                 <p className="text-[9px] md:text-[10px] text-gray-400 font-bold uppercase tracking-widest truncate">Wallet Balance</p>
                 <span className="text-[8px] font-bold px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20 uppercase tracking-wide">Demo Funds</span>
               </div>
               <p className="font-bold text-lg md:text-2xl leading-none text-gray-900 dark:text-white truncate">৳ {user.walletBalance.toLocaleString()}</p>
             </div>
             
             <button 
               onClick={() => setIsDepositModalOpen(true)}
               className="bg-emerald-500 hover:bg-emerald-400 text-black px-3 py-2 md:px-5 md:py-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20 text-xs md:text-sm font-bold flex items-center gap-2 hover:scale-105 active:scale-95 shrink-0"
             >
               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
               <span className="hidden sm:inline">Add</span>
             </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Notifications */}
            <div className="relative" ref={notifRef}>
              <button 
                onClick={toggleNotifications}
                className="p-3 rounded-full bg-white/60 dark:bg-white/5 backdrop-blur-md hover:bg-gray-50 dark:hover:bg-white/10 relative transition-colors border border-gray-200 dark:border-white/10"
              >
                <svg className="w-6 h-6 text-gray-600 dark:text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></span>
                )}
              </button>
              
              {isNotifOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 sm:w-96 bg-white dark:bg-[#111] rounded-2xl shadow-2xl border border-gray-100 dark:border-white/10 overflow-hidden z-50 animate-fade-in-up">
                  <div className="p-4 border-b border-gray-100 dark:border-white/5 bg-gray-50 dark:bg-white/5">
                    <h3 className="font-bold text-gray-900 dark:text-white">Updates</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                     {notifications.length === 0 ? (
                       <div className="p-8 text-center text-gray-500">No updates yet</div>
                     ) : (
                       notifications.map(n => (
                         <div key={n.id} className={`p-4 border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors ${!n.read ? 'bg-emerald-500/5' : ''}`}>
                            <div className="flex gap-3">
                               <div className={`mt-1 w-2 h-2 rounded-full shrink-0 ${n.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`}></div>
                               <div>
                                 <h4 className="text-sm font-semibold mb-1 text-gray-800 dark:text-white">{n.title}</h4>
                                 <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{n.message}</p>
                                 <span className="text-[10px] text-gray-400 mt-2 block">{new Date(n.date).toLocaleDateString()}</span>
                               </div>
                            </div>
                         </div>
                       ))
                     )}
                  </div>
                </div>
              )}
            </div>

            <div className="h-8 w-px bg-gray-200 dark:bg-white/10 hidden md:block"></div>
            
            <Button variant="ghost" onClick={onLogout} className="!px-3 !py-2 text-gray-400 hover:text-red-500 shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </Button>
          </div>
        </div>
      </header>

      {/* Desktop Tabs */}
      <div className="hidden md:flex space-x-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
        {['dashboard', 'invest', 'portfolio', 'analytics', 'goals'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`px-8 py-3 rounded-2xl text-sm font-bold transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-emerald-500 text-black shadow-[0_0_20px_rgba(0,230,142,0.3)] transform scale-105'
                : 'bg-white/60 dark:bg-white/5 backdrop-blur-md text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/10'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 h-16 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl border border-gray-200 dark:border-white/10 rounded-2xl z-50 flex justify-around items-center shadow-2xl">
        {['dashboard', 'invest', 'portfolio', 'analytics', 'goals'].map((tab) => (
           <button
             key={tab}
             onClick={() => setActiveTab(tab as any)}
             className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
               activeTab === tab ? 'text-emerald-500' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
             }`}
           >
             {/* Icons for Mobile Nav */}
             {tab === 'dashboard' && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>}
             {tab === 'invest' && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>}
             {tab === 'portfolio' && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>}
             {tab === 'analytics' && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>}
             {tab === 'goals' && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>}
             <span className="text-[10px] font-bold">{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
           </button>
        ))}
      </div>

      {/* Content */}
      <main className="min-h-[600px]">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-10 animate-fade-in-up">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="glass p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md hover:border-emerald-500/20 transition-colors shadow-sm dark:shadow-none">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-2">Total Invested</span>
                <p className="text-3xl font-bold tracking-tight mb-2 text-gray-900 dark:text-white">৳ {totalInvested.toLocaleString()}</p>
              </div>
              
              <div className="glass p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md hover:border-emerald-500/20 transition-colors shadow-sm dark:shadow-none">
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-2">Portfolio Value</span>
                <p className={`text-3xl font-bold tracking-tight mb-2 ${totalGain >= 0 ? 'text-emerald-600 dark:text-emerald-500' : 'text-red-500 dark:text-red-400'}`}>
                  ৳ {Math.floor(totalValue).toLocaleString()}</p>
                <span className="text-[10px] text-gray-500 dark:text-gray-400 font-medium">{totalGain >= 0 ? '+' : ''}৳ {Math.floor(totalGain).toLocaleString()} Profit</span>
              </div>
              
              <div className="glass p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md hover:border-emerald-500/20 transition-colors shadow-sm dark:shadow-none">
                 <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-2">Avg. Yield</span>
                 <p className="text-3xl font-bold tracking-tight text-blue-600 dark:text-blue-400">{portfolioYield.toFixed(1)}%</p>
              </div>

               <div className="glass p-6 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md hover:border-emerald-500/20 transition-colors shadow-sm dark:shadow-none">
                 <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider block mb-2">Active Assets</span>
                 <p className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">{livePortfolio.filter(i => !i.isMatured).length}</p>
              </div>
            </div>

            {/* Recommendations & Dynamic Insights */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* --- deQ INTELLIGENCE (DECISION TREE) --- */}
               <div className="lg:col-span-2">
                  <div className="flex items-center gap-2 mb-4">
                     <div className="w-1.5 h-6 bg-emerald-500 rounded-full"></div>
                     <h3 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">de<span className="text-emerald-500">Q</span> Intelligence</h3>
                  </div>
                  
                  <div className={`relative p-8 rounded-3xl border border-gray-200 dark:border-white/10 overflow-hidden bg-[#0a0a0a] group`}>
                     {/* Background Pattern */}
                     <div className="absolute top-0 right-0 p-10 opacity-5">
                       <svg className="w-64 h-64 text-white transform rotate-12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/></svg>
                     </div>

                     <div className="relative z-10">
                        <div className="mb-6 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                           <p className="text-lg text-gray-300 font-light leading-relaxed">
                              {intelligence.message}
                           </p>
                        </div>
                        
                        <div className="flex gap-6 items-center">
                           <Button 
                              onClick={() => setActiveTab(intelligence.target as any)}
                              className="!bg-emerald-500 !text-black !font-bold !px-8 !py-3 hover:!bg-emerald-400 !border-none !shadow-[0_0_20px_rgba(0,230,142,0.3)] !rounded-xl"
                           >
                              {intelligence.action}
                           </Button>
                           {intelligence.target !== 'analytics' && (
                              <button onClick={() => setActiveTab('analytics')} className="text-sm font-bold text-gray-500 hover:text-white transition-colors">
                                 View Full Analysis
                              </button>
                           )}
                        </div>
                     </div>
                  </div>
               </div>

               <div className="glass p-8 rounded-3xl border border-gray-200 dark:border-white/10 bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md flex flex-col shadow-sm dark:shadow-none">
                  <h3 className="text-xl font-bold mb-6 text-gray-500 dark:text-gray-400 uppercase tracking-widest text-xs">Trending Opportunity</h3>
                  {products[0] && (
                     <div className="h-full flex flex-col flex-grow">
                        <ProductCard product={products[0]} onInvest={handleInvestClick} minimal />
                     </div>
                  )}
               </div>
            </div>
          </div>
        )}

        {/* INVEST TAB */}
        {activeTab === 'invest' && (
          <div className="space-y-8 animate-fade-in-up">
            <div className="flex justify-between items-end">
               <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Investment Marketplace</h2>
                  <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Curated opportunities from verified partners</p>
               </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
              {products.map(product => {
                  return (
                    <div key={product.id}>
                        <ProductCard product={product} onInvest={handleInvestClick} />
                    </div>
                  );
              })}
            </div>
          </div>
        )}

        {/* PORTFOLIO TAB */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6 animate-fade-in-up max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Your Holdings</h2>
            {livePortfolio.length === 0 ? (
              <div className="text-center py-32 bg-gray-100/50 dark:bg-[#121212]/50 rounded-[2rem] border-dashed border-2 border-gray-300 dark:border-white/10">
                <p className="text-6xl mb-6">🌱</p>
                <p className="text-xl text-gray-500 dark:text-gray-400 font-medium">Your portfolio is ready to grow.</p>
                <Button variant="outline" className="px-8 mt-6" onClick={() => setActiveTab('invest')}>Start Investing</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {livePortfolio.map(item => {
                   const product = products.find(p => p.name === item.productName);
                   // Progress capped at 100%
                   const progress = Math.min(100, (item.daysElapsed / item.durationDays) * 100); 

                   return (
                    <div key={item.id} className={`glass p-8 rounded-3xl border transition-all flex flex-col lg:flex-row gap-8 items-center bg-white/80 dark:bg-[#121212]/80 backdrop-blur-md ${item.isMatured ? 'border-emerald-500/50 bg-emerald-50 dark:bg-emerald-500/5' : 'border-gray-200 dark:border-white/10 hover:border-emerald-500/30'}`}>
                      <div className="flex items-center gap-6 w-full lg:w-1/3">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-xl bg-gray-100/50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/5`}>
                          {getIconForType(item.productName)}
                        </div>
                        <div>
                          <div className="flex items-center gap-3">
                             <h4 className="text-xl font-bold text-gray-900 dark:text-white">{item.productName}</h4>
                             {item.isMatured && <span className="text-[10px] font-bold bg-emerald-500 text-black px-2 py-0.5 rounded-full tracking-wide">MATURED</span>}
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 font-medium">{item.partner}</p>
                          {!item.isMatured && <p className="text-xs text-emerald-600 dark:text-emerald-500 mt-2 font-mono bg-emerald-500/10 inline-block px-2 py-1 rounded">{product?.yield}% Yield</p>}
                        </div>
                      </div>

                      <div className="w-full lg:w-1/3">
                         <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-2 font-mono font-bold">
                            <span>{item.isMatured ? 'LIFECYCLE COMPLETE' : 'MATURITY PROGRESS'}</span>
                            <span>{Math.round(progress)}%</span>
                         </div>
                         <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
                            <div className={`h-full rounded-full transition-all duration-300 ${item.isMatured ? 'bg-emerald-400' : 'bg-blue-500'}`} style={{ width: `${progress}%` }}></div>
                         </div>
                         <div className="flex justify-between mt-2 text-[10px] text-gray-500 dark:text-gray-400 font-mono font-medium">
                            <span>Started: {new Date(item.purchaseDate).toLocaleDateString()}</span>
                            <span>{Math.floor(item.daysElapsed)} / {item.durationDays} Days</span>
                         </div>
                      </div>

                      <div className="w-full lg:w-1/3 flex justify-between items-center bg-gray-50/80 dark:bg-[#1a1a1a] p-6 rounded-2xl gap-4 border border-gray-200 dark:border-white/5">
                         <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1 font-bold">Current Value</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">৳ {Math.floor(item.currentValue).toLocaleString()}</p>
                            {Math.floor(item.interest) > 0 && (
                                <p className="text-xs text-emerald-600 dark:text-emerald-500 font-medium">+৳ {Math.floor(item.interest).toLocaleString()} Profit</p>
                            )}
                         </div>
                         <div className="text-right">
                             <Button 
                                variant={item.isMatured ? 'primary' : 'outline'} 
                                className="!px-6 !py-3 !text-sm text-black font-semibold"
                                onClick={() => setWithdrawItem({item, profit: item.currentValue - item.investedAmount, total: item.currentValue, isMatured: item.isMatured})}
                             >
                                {item.isMatured ? 'Liquidate' : 'Manage'}
                             </Button>
                         </div>
                      </div>
                    </div>
                   );
                })}
              </div>
            )}
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'analytics' && (
          <AnalyticsView 
            portfolio={livePortfolio} 
            totalValue={totalValue}
            portfolioYield={portfolioYield}
          />
        )}

        {/* GOALS TAB */}
        {activeTab === 'goals' && (
          <GoalsView 
            user={user} 
            dailyProfitVelocity={dailyProfitVelocity} 
            simulatedTime={currentTime} 
            totalValue={totalValue}
            currentRiskScore={currentRiskScore}
          />
        )}
      </main>

      {/* Invest Modal */}
      {isInvestModalOpen && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass w-full max-w-lg p-10 rounded-[2rem] border border-gray-200 dark:border-white/20 relative animate-fade-in-up shadow-2xl bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl">
            <button 
              onClick={() => setIsInvestModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            
            <div className="flex items-center gap-4 mb-6">
               <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-white/10 flex items-center justify-center text-3xl">
                  {getIconForType(selectedProduct.type)}
               </div>
               <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{selectedProduct.name}</h3>
                  <p className="text-emerald-600 dark:text-emerald-500 font-medium">via {selectedProduct.partner}</p>
               </div>
            </div>

            <div className="space-y-6 mb-8">
              <div className="p-6 bg-gray-50 dark:bg-[#1a1a1a] rounded-2xl border border-gray-200 dark:border-white/10 grid grid-cols-2 gap-8">
                <div>
                  <span className="text-gray-500 dark:text-gray-400 text-sm block mb-1 font-medium">Target Yield</span>
                  <span className="font-bold text-2xl text-emerald-600 dark:text-emerald-400">{selectedProduct.yield}% <span className="text-sm text-emerald-500/70">p.a.</span></span>
                </div>
                <div className="text-right">
                  <span className="text-gray-500 dark:text-gray-400 text-sm block mb-1 font-medium">Duration</span>
                  <span className="font-bold text-2xl text-gray-900 dark:text-white">{selectedProduct.durationMonths} <span className="text-sm text-gray-500">Mo</span></span>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-3">
                   <label className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Investment Amount</label>
                   <span className="text-sm text-gray-500 dark:text-gray-400">Capital: <span className="text-gray-900 dark:text-white font-bold">৳{user.walletBalance.toLocaleString()}</span></span>
                </div>
                
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl font-bold">৳</span>
                  <input 
                    type="number" 
                    className={`w-full pl-10 pr-4 py-4 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border ${investAmount > user.walletBalance ? 'border-red-500/50 focus:border-red-500' : 'border-gray-200 dark:border-white/10 focus:border-emerald-500'} focus:ring-1 focus:ring-emerald-500 outline-none text-gray-900 dark:text-white text-2xl font-bold placeholder-gray-600 transition-all`}
                    value={investAmount}
                    onChange={(e) => setInvestAmount(Number(e.target.value))}
                    min={selectedProduct.minInvest}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {investAmount > user.walletBalance ? (
                 <Button className="w-full py-4 text-lg bg-gray-600 hover:bg-gray-500" onClick={() => { setIsInvestModalOpen(false); setIsDepositModalOpen(true); }}>
                    Insufficient Capital - Deposit
                 </Button>
              ) : (
                 <Button 
                  className="w-full py-4 text-lg text-black font-bold" 
                  onClick={confirmInvestment}
                  isLoading={isProcessingInvest}
                  disabled={investAmount < selectedProduct.minInvest}
                >
                  {isProcessingInvest ? `Processing...` : 'Confirm Investment'}
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SSLCommerz Deposit Modal - Reimagined */}
      {isDepositModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
           <div className="glass w-full max-w-md p-8 rounded-[2rem] border border-gray-200 dark:border-white/20 relative animate-fade-in-up bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl shadow-2xl">
              <button onClick={() => setIsDepositModalOpen(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>

              <div className="text-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Add Funds</h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">Secure Gateway via SSLCommerz</p>
              </div>

              <form onSubmit={handleDeposit} className="space-y-6">
                 {/* Amount Input */}
                 <div className="bg-gray-50 dark:bg-[#1a1a1a] p-4 rounded-2xl border border-gray-200 dark:border-white/10 focus-within:border-emerald-500 transition-colors">
                    <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-2">Amount (BDT)</label>
                    <div className="relative">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400 text-xl font-bold">৳</span>
                        <input 
                          type="number" 
                          className="w-full bg-transparent pl-6 text-2xl font-bold text-gray-900 dark:text-white outline-none placeholder-gray-600"
                          placeholder="5000"
                          value={depositAmount}
                          onChange={e => setDepositAmount(e.target.value)}
                          required
                          min="100"
                        />
                    </div>
                 </div>

                 {/* Method Selection */}
                 <div>
                    <label className="block text-xs font-bold text-gray-500 dark:text-gray-400 uppercase mb-3">Payment Method</label>
                    <div className="grid grid-cols-3 gap-3">
                       {['card', 'bkash', 'nagad'].map(m => (
                          <button
                             key={m}
                             type="button"
                             onClick={() => setDepositMethod(m as any)}
                             className={`p-3 rounded-xl border font-bold text-sm uppercase transition-all ${
                               depositMethod === m 
                               ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-500' 
                               : 'border-gray-200 dark:border-white/10 text-gray-400 hover:border-gray-300 dark:hover:border-white/20'
                             }`}
                          >
                             {m}
                          </button>
                       ))}
                    </div>
                 </div>
                 
                 {/* Dynamic Inputs based on Method */}
                 {depositMethod === 'card' && (
                    <div className="space-y-3 animate-fade-in-up">
                       <input type="text" placeholder="Card Number" className="w-full p-4 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white outline-none focus:border-emerald-500" />
                       <div className="flex gap-3">
                          <input type="text" placeholder="MM/YY" className="w-1/2 p-4 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white outline-none focus:border-emerald-500" />
                          <input type="text" placeholder="CVC" className="w-1/2 p-4 rounded-xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 text-gray-900 dark:text-white outline-none focus:border-emerald-500" />
                       </div>
                    </div>
                 )}
                 
                 {(depositMethod === 'bkash' || depositMethod === 'nagad') && (
                     <div className="animate-fade-in-up p-4 bg-gray-50 dark:bg-[#1a1a1a] rounded-xl border border-gray-200 dark:border-white/10 text-center">
                         <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">You will be redirected to {depositMethod} gateway.</p>
                     </div>
                 )}

                 <Button 
                   type="submit" 
                   className="w-full py-4 text-lg !text-black shadow-lg shadow-emerald-500/20 font-bold"
                   disabled={isProcessingDeposit}
                 >
                    {isProcessingDeposit ? 'Processing...' : 'Proceed to Pay'}
                 </Button>
              </form>
           </div>
        </div>
      )}

      {/* Withdraw Modal */}
      {withdrawItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="glass w-full max-w-md p-8 rounded-3xl border border-gray-200 dark:border-white/20 relative animate-fade-in-up bg-white/90 dark:bg-gray-900/95 backdrop-blur-xl">
             <button onClick={() => setWithdrawItem(null)} className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 dark:hover:text-white">✕</button>
             <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">{withdrawItem.isMatured ? 'Liquidate Investment' : 'Withdraw Funds'}</h2>
             <p className="text-gray-500 dark:text-gray-400 mb-6">{withdrawItem.item.productName}</p>

             {withdrawItem.isMatured ? (
                 <div className="space-y-4 text-center">
                    <div className="p-4 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                        <p className="text-sm text-gray-400">Total Payout (Principal + Profit)</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">৳ {Math.floor(withdrawItem.total).toLocaleString()}</p>
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">This investment has matured. Funds will be returned to your wallet.</p>
                    <Button 
                        variant="primary" 
                        className="w-full text-black font-bold"
                        onClick={() => handleWithdraw('full')}
                        isLoading={isProcessingWithdraw}
                    >
                        Confirm Liquidation
                    </Button>
                 </div>
             ) : (
                 <>
                    <div className="bg-emerald-500/10 p-6 rounded-2xl border border-emerald-500/20 mb-6 text-center">
                        <p className="text-sm text-emerald-600 dark:text-emerald-500 font-bold uppercase">Available Profit</p>
                        <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">৳ {Math.floor(withdrawItem.profit).toLocaleString()}</p>
                    </div>
                    <div className="space-y-3">
                        <Button 
                            variant="secondary" 
                            className="w-full flex justify-between items-center group hover:bg-emerald-500 hover:text-black hover:border-transparent"
                            onClick={() => handleWithdraw('profit')}
                            disabled={withdrawItem.profit <= 0}
                        >
                            <span className="font-semibold">Withdraw Profit Only</span>
                            <span className="text-xs opacity-60">Keep Principal Invested</span>
                        </Button>
                        
                        <Button 
                            variant="primary" 
                            className="w-full flex justify-between items-center bg-red-500 hover:bg-red-600 border-transparent shadow-none text-white font-semibold"
                            onClick={() => handleWithdraw('full')}
                            isLoading={isProcessingWithdraw}
                        >
                            <span>Liquidate (Early)</span>
                            <span className="text-xs opacity-80">৳ {Math.floor(withdrawItem.total).toLocaleString()}</span>
                        </Button>
                    </div>
                 </>
             )}
          </div>
        </div>
      )}
    </div>
  );
};