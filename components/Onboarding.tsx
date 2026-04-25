import React, { useState } from 'react';
import { api } from '../services/api';
import { ONBOARDING_QUESTIONS } from '../constants';
import { Button } from './Button';
import { User, UserProfile } from '../types';

interface OnboardingProps {
  onComplete: (user: User) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("Preparing...");
  const [loadingProgress, setLoadingProgress] = useState(0);

  const handleOptionSelect = (option: string) => {
    const currentQ = ONBOARDING_QUESTIONS[step];
    setAnswers({ ...answers, [currentQ.id]: option });
  };

  const handleNext = async () => {
    if (step < ONBOARDING_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsProcessing(true);
      await runGameLikeSimulation();
    }
  };

  const runGameLikeSimulation = async () => {
    // Friendly, game-like loading sequence
    const sequence = [
      { msg: "Analyzing your profile...", progress: 20 },
      { msg: "Matching with verified partners...", progress: 45 },
      { msg: "Calibrating personalized risk score...", progress: 70 },
      { msg: "Building your dashboard...", progress: 90 },
      { msg: "Welcome to deQ.", progress: 100 }
    ];

    for (const item of sequence) {
      setLoadingMessage(item.msg);
      setLoadingProgress(item.progress);
      // Simulating processing time
      await new Promise(r => setTimeout(r, 800));
    }

    const profile: UserProfile = {
      incomeRange: answers['income'],
      riskTolerance: answers['risk'].includes('Aggressive') ? 'Aggressive' : answers['risk'].includes('Conservative') ? 'Conservative' : 'Balanced',
      goal: answers['horizon']
    };

    const updatedUser = await api.auth.updateProfile(profile);
    onComplete(updatedUser);
  };

  if (isProcessing) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans bg-gray-50 dark:bg-[#050505] transition-colors duration-500">
        
        <div className="w-full max-w-md text-center z-10">
          {/* Animated Icon Area */}
          <div className="mb-12 relative flex justify-center">
             <div className="w-24 h-24 bg-emerald-500 rounded-3xl flex items-center justify-center shadow-2xl shadow-emerald-500/40 animate-[bounce_3s_infinite]">
                <svg className="w-12 h-12 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
             </div>
             {/* Decorative pulsing rings */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-emerald-500/20 rounded-full animate-[spin_4s_linear_infinite]"></div>
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-emerald-500/10 rounded-full animate-[spin_8s_linear_infinite_reverse]"></div>
          </div>

          <h2 className="text-2xl font-bold mb-2 dark:text-white text-gray-800 transition-all duration-300">{loadingMessage}</h2>
          <p className="text-sm text-gray-500 mb-8 font-medium uppercase tracking-widest">Please Wait</p>
          
          {/* Modern Game-Style Progress Bar */}
          <div className="relative w-full h-4 bg-gray-200 dark:bg-white/5 rounded-full overflow-hidden shadow-inner border border-gray-300 dark:border-white/5">
             <div 
               className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 relative transition-all duration-700 ease-out flex items-center justify-end"
               style={{width: `${loadingProgress}%`}}
             >
                {/* Shine/Glow Effect */}
                <div className="h-full w-2 bg-white/50 blur-[2px]"></div>
             </div>
          </div>
          
          <div className="mt-3 flex justify-between text-xs font-bold text-gray-400 font-mono">
             <span>LOADING_ASSETS</span>
             <span className="text-emerald-500">{loadingProgress}%</span>
          </div>
        </div>
      </div>
    );
  }

  const question = ONBOARDING_QUESTIONS[step];
  const progress = ((step + 1) / ONBOARDING_QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-xl">
        <div className="mb-8 flex justify-between items-end">
            <div>
               <h1 className="text-3xl font-extrabold tracking-tighter dark:text-white text-gray-900">
                  <span className="text-gray-900 dark:text-white">de</span>
                  <span className="text-[#00E68E]">Q</span>
               </h1>
               <p className="text-xs text-gray-500 dark:text-gray-400 font-bold tracking-widest mt-1 uppercase">Profile Setup</p>
            </div>
            <div className="text-right">
               <span className="text-4xl font-bold text-gray-300 dark:text-gray-700">0{step + 1}</span>
               <span className="text-gray-400 text-lg">/0{ONBOARDING_QUESTIONS.length}</span>
            </div>
        </div>

        <div className="relative">
           {/* Progress Line */}
           <div className="absolute left-0 top-0 bottom-0 w-1 bg-gray-200 dark:bg-white/5 rounded-full">
              <div className="bg-emerald-500 w-full transition-all duration-500" style={{ height: `${progress}%` }}></div>
           </div>

           <div className="pl-8">
              <h2 className="text-3xl font-bold mb-8 leading-tight dark:text-white text-gray-900 transition-all">{question.question}</h2>

              <div className="space-y-4">
                {question.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOptionSelect(option)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-200 group relative overflow-hidden ${
                      answers[question.id] === option
                        ? 'border-emerald-500 bg-emerald-500 text-black shadow-xl scale-[1.02]'
                        : 'border-gray-200 dark:border-white/10 hover:border-emerald-500/50 hover:bg-white/5 bg-white dark:bg-[#121212]/80 text-gray-700 dark:text-gray-200'
                    }`}
                  >
                    <span className="relative z-10 font-medium text-lg flex justify-between items-center">
                       {option}
                       {answers[question.id] === option && <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-10 flex justify-end">
                <Button 
                  onClick={handleNext} 
                  disabled={!answers[question.id]}
                  className="!px-10 !py-4 !text-lg !rounded-full shadow-lg hover:shadow-xl text-black font-bold"
                >
                  {step === ONBOARDING_QUESTIONS.length - 1 ? 'Finish Setup' : 'Next'}
                </Button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};