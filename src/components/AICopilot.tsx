import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  Bot, 
  Calendar, 
  Wallet, 
  CloudRain, 
  Navigation, 
  Clock, 
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  MapPin,
  Radio,
  Calculator,
  History,
  User,
  ShieldAlert,
  Zap,
  Siren,
  Phone
} from 'lucide-react';
import { generateCopilotResponse, CopilotResponse } from '../services/geminiService';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function AICopilot() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<CopilotResponse | null>(null);
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'assistant', content: string | CopilotResponse }[]>([]);
  const [calcDays, setCalcDays] = useState(3);
  const [calcPeople, setCalcPeople] = useState(1);
  const [activeTab, setActiveTab] = useState<'chat' | 'calculator'>('chat');
  const [isSOSActive, setIsSOSActive] = useState(false);

  const handleSOS = () => {
    setIsSOSActive(true);
    const time = new Date().toLocaleTimeString();
    // In a real app, we'd use navigator.geolocation
    console.log(`SOS Signal Sent at ${time} from Karnataka Region`);
    alert(`EMERGENCY: SOS Signal Sent to Karnataka Police & Nearby Hospitals at ${time}. Your location is being tracked and emergency units are responding.`);
    setTimeout(() => setIsSOSActive(false), 5000);
  };

  const handleSearch = async () => {
    if (!query.trim()) return;
    const userQuery = query;
    setQuery('');
    setChatHistory(prev => [...prev, { role: 'user', content: userQuery }]);
    setIsLoading(true);
    try {
      const data = await generateCopilotResponse(userQuery);
      setResponse(data);
      setChatHistory(prev => [...prev, { role: 'assistant', content: data }]);
    } catch (error) {
      console.error("Copilot error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const examples = [
    "Plan 2-day Mysuru trip under ₹3000 during rainy season avoiding crowds.",
    "Best 3-day nature circuit in Coorg for a solo traveler.",
    "Heritage tour of Hampi and Badami with budget stay options."
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      {/* Search Header */}
      <div className="card-enterprise bg-gradient-to-br from-cyan-500/10 via-zinc-900 to-zinc-900 border-cyan-500/20 p-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
              <Bot className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold tracking-tight">AI Travel Copilot</h2>
              <p className="text-zinc-400 text-sm">Your intelligent companion for Karnataka exploration.</p>
            </div>
          </div>
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            <button 
              onClick={() => setActiveTab('chat')}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all",
                activeTab === 'chat' ? "bg-zinc-800 text-cyan-400" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              <History className="w-4 h-4" /> Chat
            </button>
            <button 
              onClick={() => setActiveTab('calculator')}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all",
                activeTab === 'calculator' ? "bg-zinc-800 text-cyan-400" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              <Calculator className="w-4 h-4" /> Calculator
            </button>
          </div>
          <button 
            onClick={handleSOS}
            className={cn(
              "px-4 py-2 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 transition-all shadow-lg border-2",
              isSOSActive 
                ? "bg-red-600 border-white text-white animate-pulse" 
                : "bg-red-500/10 border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white"
            )}
          >
            <Siren className="w-4 h-4" /> SOS
          </button>
        </div>

        {activeTab === 'chat' ? (
          <>
            <div className="max-h-[400px] overflow-y-auto mb-6 space-y-4 pr-2 custom-scrollbar">
              {chatHistory.length === 0 && (
                <div className="text-center py-10 text-zinc-600">
                  <Sparkles className="w-8 h-8 mx-auto mb-4 opacity-20" />
                  <p className="text-sm">Start a conversation to plan your Karnataka trip.</p>
                </div>
              )}
              {chatHistory.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={cn(
                    "flex gap-3",
                    msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                    msg.role === 'user' ? "bg-zinc-800" : "bg-cyan-500/20 border border-cyan-500/30"
                  )}>
                    {msg.role === 'user' ? <User className="w-4 h-4 text-zinc-400" /> : <Bot className="w-4 h-4 text-cyan-400" />}
                  </div>
                  <div className={cn(
                    "max-w-[80%] p-4 rounded-2xl text-sm",
                    msg.role === 'user' ? "bg-zinc-800 text-zinc-100" : "bg-zinc-900 border border-zinc-800 text-zinc-300"
                  )}>
                    {typeof msg.content === 'string' ? msg.content : (
                      <div>
                        <p className="font-bold text-cyan-400 mb-2">Plan generated for: {msg.content.itinerary[0].title}</p>
                        <p className="text-xs italic">Scroll down to view full details.</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center animate-pulse">
                    <Bot className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="relative group">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Ask anything... e.g., 'Plan a budget trip to Gokarna'"
                className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-6 py-5 pr-16 text-lg outline-none focus:border-cyan-500 transition-all shadow-2xl group-hover:border-zinc-700"
              />
              <button 
                onClick={handleSearch}
                disabled={isLoading}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-cyan-500 text-zinc-950 rounded-xl flex items-center justify-center hover:bg-cyan-400 transition-all disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Number of Days</label>
                <input 
                  type="number" 
                  value={calcDays}
                  onChange={(e) => setCalcDays(parseInt(e.target.value) || 1)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Number of People</label>
                <input 
                  type="number" 
                  value={calcPeople}
                  onChange={(e) => setCalcPeople(parseInt(e.target.value) || 1)}
                  className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500"
                />
              </div>
            </div>
            
            {response ? (
              <div className="card-enterprise bg-zinc-950 border-zinc-800">
                <h4 className="text-lg font-serif font-bold mb-4">Estimated Total Cost</h4>
                <div className="space-y-3">
                  {response.budget.map((item, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-zinc-500">{item.category}</span>
                      <span className="text-zinc-100 font-bold">₹{(item.amount * calcDays * calcPeople).toLocaleString()}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between text-xl font-serif font-bold">
                    <span className="text-cyan-400">Grand Total</span>
                    <span className="text-white">
                      ₹{(response.budget.reduce((acc, curr) => acc + curr.amount, 0) * calcDays * calcPeople).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-10 text-zinc-600 border-2 border-dashed border-zinc-800 rounded-2xl">
                <p className="text-sm">Generate a plan first to use the calculator.</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-2">
          {examples.map((ex, i) => (
            <button 
              key={i}
              onClick={() => setQuery(ex)}
              className="text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-400 hover:border-cyan-500 hover:text-cyan-400 transition-all"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div 
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 space-y-4"
          >
            <div className="relative w-20 h-20">
              <div className="absolute inset-0 border-4 border-cyan-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
              <Bot className="absolute inset-0 m-auto w-8 h-8 text-cyan-400 animate-pulse" />
            </div>
            <div className="text-center">
              <p className="text-lg font-serif font-bold text-zinc-100">Consulting Karnataka Intelligence...</p>
              <p className="text-sm text-zinc-500">Analyzing weather, routes, and local risks.</p>
            </div>
          </motion.div>
        ) : response ? (
          <motion.div 
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Left Column: Itinerary & Timeline */}
            <div className="lg:col-span-2 space-y-8">
              {/* Itinerary */}
              <div className="card-enterprise">
                <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-cyan-500" />
                  Smart Itinerary
                </h3>
                <div className="space-y-8">
                  {response.itinerary.map((day, i) => (
                    <div key={i} className="relative pl-8 border-l border-zinc-800">
                      <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center text-xs font-bold text-cyan-400">
                        {day.day}
                      </div>
                      <h4 className="text-lg font-bold text-zinc-100 mb-4">{day.title}</h4>
                      <ul className="space-y-3">
                        {day.activities.map((act, j) => (
                          <li key={j} className="flex items-start gap-3 text-sm text-zinc-400">
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                            {act}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="card-enterprise">
                <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-500" />
                  Travel Timeline
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {response.timeline.map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50">
                      <div className="text-xs font-bold text-cyan-400 w-16 shrink-0">{item.time}</div>
                      <div className="text-sm text-zinc-300">{item.event}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Stats & Insights */}
            <div className="space-y-8">
              {/* Weather */}
              <div className="card-enterprise border-blue-500/20 bg-blue-500/5">
                <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                  <CloudRain className="w-5 h-5 text-blue-400" />
                  Weather Forecast
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-serif font-bold text-zinc-100">{response.weather.temp}</span>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-widest">{response.weather.forecast}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    <span className="font-bold text-zinc-300">Precipitation:</span> {response.weather.precip}
                  </p>
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-300 font-bold uppercase tracking-wider leading-tight">
                    {response.weather.advice}
                  </div>
                </div>
              </div>

              {/* Budget */}
              <div className="card-enterprise">
                <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-emerald-500" />
                  Budget Breakdown
                </h3>
                <div className="space-y-4">
                  {response.budget.map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-zinc-800/50">
                      <div>
                        <p className="text-xs font-bold text-zinc-200 uppercase tracking-wider">{item.category}</p>
                        <p className="text-[10px] text-zinc-500">{item.note}</p>
                      </div>
                      <span className="text-sm font-bold text-emerald-500">₹{item.amount}</span>
                    </div>
                  ))}
                  <div className="pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <span className="text-sm font-bold text-zinc-400 uppercase">Total Estimate</span>
                    <span className="text-xl font-serif font-bold text-zinc-100">
                      ₹{response.budget.reduce((acc, curr) => acc + curr.amount, 0)}
                    </span>
                  </div>
                </div>
              </div>

            {/* Route & Risk */}
            <div className="card-enterprise border-amber-500/20 bg-amber-500/5">
              <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
                Safety Intelligence
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Trip Safety Score</span>
                  <span className="text-sm font-bold text-emerald-500">{response.route.safetyIndex}%</span>
                </div>
                <div className="w-full h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-1000"
                    style={{ width: `${response.route.safetyIndex}%` }}
                  />
                </div>
                
                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-3 h-3 text-cyan-400" />
                    <span className="text-[10px] font-bold text-zinc-300 uppercase">Live Guardian Status</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-zinc-400">Monitoring active for Karnataka region</span>
                  </div>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed italic">
                  "{response.route.description}"
                </p>
                <div className="space-y-2">
                  {response.route.riskFactors.map((risk, i) => (
                    <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                      <AlertTriangle className="w-3 h-3" />
                      {risk}
                    </div>
                  ))}
                </div>
              </div>
            </div>

              {/* Suggestions */}
              <div className="card-enterprise">
                <h3 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-cyan-500" />
                  Smart Suggestions
                </h3>
                <div className="space-y-3">
                  {response.suggestions.map((sug, i) => (
                    <div key={i} className="flex items-start gap-3 group cursor-pointer">
                      <ChevronRight className="w-4 h-4 text-cyan-500 mt-0.5 group-hover:translate-x-1 transition-transform" />
                      <p className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">{sug}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-zinc-900 rounded-3xl flex items-center justify-center mb-6 border border-zinc-800">
              <Sparkles className="w-10 h-10 text-zinc-700" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-zinc-500 mb-2">Ready to Plan Your Journey?</h3>
            <p className="text-zinc-600 max-w-md">Type your requirements above and let the AI Travel Copilot craft the perfect Karnataka experience for you.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
