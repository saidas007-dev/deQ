import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { User } from '../types';

interface ChatBotProps {
  user: User;
}

interface Message {
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_QUESTIONS = [
  "Is my portfolio balanced?",
  "Tell me about Agriculture investments.",
  "What is the safest option here?",
  "How do I reach my goal faster?"
];

export const ChatBot: React.FC<ChatBotProps> = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: `Hello ${user.firstName || 'Investor'}. I am deQ Intelligence. How can I assist you with your wealth journey today?` }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;

    // Add User Message
    setMessages(prev => [...prev, { role: 'user', text: textToSend }]);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const chat = ai.chats.create({
        model: 'gemini-3-pro-preview',
        config: {
          systemInstruction: `You are "deQ Intelligence", an advanced, friendly, and professional financial AI assistant embedded in the deQ Investment App.
          
          Your Goal: Help users navigate the platform, understand investment concepts, and feel confident about their financial decisions.
          
          Knowledge Base (deQ Products):
          1. Agriculture (Partner: iFarmer): Medium risk, High returns (~14-15%), Short term (4-6 months). Good for growth.
          2. Fractional Land (Partner: Jomee Jomaa): High risk, Very high returns (Appreciation), Long term (3+ years). Good for wealth building.
          3. Islamic DPS (Partner: UCB): Low risk, Halal, Moderate returns (~9.5%). Good for steady savings.
          4. Govt Sanchay Patra: Zero risk, Moderate returns (9%). Good for safety.
          5. Fixed Deposit (BRAC/City Bank): Low risk, Guaranteed returns (~8%).
          
          User Context:
          Name: ${user.name}
          Current Balance: ${user.walletBalance} BDT
          
          Guidelines:
          - Be concise and reassuring.
          - Use simple analogies for complex financial terms.
          - Always base advice on deQ's specific product offerings listed above.
          - If the user asks about risk, explain it gently.
          - Do not give specific legal or tax advice, but general financial guidance.
          - Maintain a "High-Tech but Human" persona.`,
        },
        history: messages.slice(1).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }))
      });

      const result = await chat.sendMessage({ message: textToSend });
      // Fix: Handle undefined text response
      const responseText = result.text || "I apologize, I couldn't generate a response at this moment.";

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm currently recalibrating my neural networks. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center group ${
          isOpen ? 'bg-red-500 rotate-90' : 'bg-emerald-500 hover:scale-110'
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
          </svg>
        )}
        
        {/* Tooltip/Label when closed */}
        {!isOpen && (
            <span className="absolute right-full mr-4 bg-white dark:bg-gray-800 px-3 py-1 rounded-lg text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap text-gray-800 dark:text-white pointer-events-none">
                Ask AI Advisor
            </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 md:right-6 w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] glass rounded-3xl border border-white/20 shadow-2xl z-40 flex flex-col overflow-hidden animate-fade-in-up bg-white/80 dark:bg-black/80 backdrop-blur-xl">
          {/* Header */}
          <div className="p-4 border-b border-gray-200 dark:border-white/10 bg-emerald-500/10 flex items-center gap-3">
             <div className="w-10 h-10 rounded-xl bg-emerald-500 flex items-center justify-center shadow-lg">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
             </div>
             <div>
                <h3 className="font-bold text-gray-900 dark:text-white">deQ Intelligence</h3>
                <div className="flex items-center gap-1.5">
                   <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                   <span className="text-[10px] uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-bold">Online</span>
                </div>
             </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
             {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   {msg.role === 'model' && (
                       <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mr-2 shrink-0">
                           <span className="text-xs font-bold text-emerald-500">AI</span>
                       </div>
                   )}
                   <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                       msg.role === 'user' 
                       ? 'bg-emerald-500 text-white rounded-br-none' 
                       : 'bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-200 rounded-bl-none'
                   }`}>
                       {msg.text}
                   </div>
                </div>
             ))}
             {isLoading && (
                 <div className="flex justify-start">
                     <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center mr-2 shrink-0">
                         <span className="text-xs font-bold text-emerald-500">AI</span>
                     </div>
                     <div className="bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 p-4 rounded-2xl rounded-bl-none flex gap-2 items-center">
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></span>
                         <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></span>
                     </div>
                 </div>
             )}
             <div ref={messagesEndRef} />
          </div>

          {/* Suggestions & Input */}
          <div className="p-4 border-t border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-md">
             {/* Suggested Questions (only show if few messages) */}
             {messages.length < 4 && (
                 <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide mb-2">
                     {SUGGESTED_QUESTIONS.map((q, i) => (
                         <button 
                            key={i}
                            onClick={() => handleSend(q)}
                            className="whitespace-nowrap px-3 py-1.5 rounded-full bg-gray-200 dark:bg-white/10 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-500 text-xs font-medium text-gray-600 dark:text-gray-300 transition-colors border border-transparent hover:border-emerald-400"
                         >
                            {q}
                         </button>
                     ))}
                 </div>
             )}

             <div className="flex gap-2 relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about investments..."
                  className="w-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-gray-900 dark:text-white"
                  disabled={isLoading}
                />
                <button 
                  onClick={() => handleSend()}
                  disabled={isLoading || !input.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-emerald-500 rounded-lg text-white hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500 transition-colors shadow-lg"
                >
                   <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                   </svg>
                </button>
             </div>
             <p className="text-[10px] text-center text-gray-400 mt-2">
                 Powered by Gemini 3 Pro Preview
             </p>
          </div>
        </div>
      )}
    </>
  );
};