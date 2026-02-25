import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Map, 
  Bot,
  BarChart3, 
  Briefcase, 
  Settings, 
  Bell, 
  User, 
  ChevronDown, 
  Menu, 
  X, 
  Search,
  Compass,
  Navigation,
  MapPin,
  Calendar,
  Wallet,
  Users,
  Sparkles,
  Loader2,
  ChevronRight,
  ExternalLink,
  Heart,
  Camera,
  Info,
  Globe
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { TripPreferences, TripResponse } from './types';
import { generateTripItinerary, getDestinationImage } from './services/geminiService';
import KarnatakaMap from './components/KarnatakaMap';
import TravelDashboard from './components/TravelDashboard';
import TripGuide from './components/TripGuide';
import AICopilot from './components/AICopilot';
import BusinessDashboard from './components/BusinessDashboard';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import TransportHub from './components/TransportHub';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Travel Dashboard');
  const [city, setCity] = useState('Karnataka');
  const [currentView, setCurrentView] = useState<'landing' | 'planner' | 'explorer' | 'dashboard' | 'guide' | 'copilot' | 'business' | 'analytics' | 'transport'>('landing');
  const [navPlacement, setNavPlacement] = useState<'sidebar' | 'top'>('sidebar');
  const [guideStart, setGuideStart] = useState<string | undefined>(undefined);
  const [guideEnd, setGuideEnd] = useState<string | undefined>(undefined);

  const [prefs, setPrefs] = useState<TripPreferences>({
    destination: 'Karnataka',
    duration: 3,
    budget: 'moderate',
    interests: [],
    travelers: 'solo'
  });
  
  const [loading, setLoading] = useState(false);
  const [trip, setTrip] = useState<TripResponse | null>(null);
  const [heroImage, setHeroImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sidebarSections = [
    { name: 'Travel Dashboard', icon: LayoutDashboard, view: 'dashboard' },
    { name: 'AI Copilot', icon: Bot, view: 'copilot' },
    { name: 'Business Hub', icon: Briefcase, view: 'business' },
    { name: 'Trip Guide', icon: Navigation, view: 'guide' },
    { name: 'Explorer', icon: Map, view: 'explorer' },
    { name: 'AI Planner', icon: Sparkles, view: 'planner' },
    { name: 'Analytics', icon: BarChart3, view: 'analytics' },
    { name: 'Transport Hub', icon: Navigation, view: 'transport' },
  ];

  const interestOptions = [
    'Heritage', 'Temples', 'Wildlife', 'Beaches', 'Coffee Plantations', 
    'Trekking', 'Food', 'Art & Culture', 'Waterfalls'
  ];

  const handleToggleInterest = (interest: string) => {
    setPrefs(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handlePlanTrip = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setTrip(null);
    setHeroImage(null);

    try {
      const [itinerary, image] = await Promise.all([
        generateTripItinerary(prefs),
        getDestinationImage(prefs.destination || "Karnataka Tourism")
      ]);
      setTrip(itinerary);
      setHeroImage(image);
      
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      setError('Failed to generate your Karnataka trip. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const navigateToPlanner = () => {
    setCurrentView('planner');
    setActiveSection('AI Planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToExplorer = () => {
    setCurrentView('explorer');
    setActiveSection('Trip Guide');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToDashboard = () => {
    setCurrentView('dashboard');
    setActiveSection('Travel Dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={cn(
      "flex min-h-screen bg-zinc-950 text-zinc-100",
      navPlacement === 'top' && "flex-col"
    )}>
      {/* Sidebar - Desktop */}
      {navPlacement === 'sidebar' && (
        <aside 
          className={cn(
            "fixed left-0 top-0 h-full bg-zinc-900 border-r border-zinc-800 transition-all duration-300 z-50 hidden lg:flex flex-col",
            isSidebarOpen ? "w-64" : "w-20"
          )}
        >
          <div className="p-6 flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center shrink-0">
              <Compass className="text-zinc-950 w-5 h-5" />
            </div>
            {isSidebarOpen && (
              <span className="font-bold text-lg tracking-tight">Voyage Enterprise</span>
            )}
          </div>

          <nav className="flex-1 px-3 space-y-1 mt-4">
            {sidebarSections.map((section) => (
              <div
                key={section.name}
                onClick={() => {
                  setActiveSection(section.name);
                  setCurrentView(section.view as any);
                }}
                className={cn(
                  "sidebar-item",
                  activeSection === section.name && "sidebar-item-active",
                  !isSidebarOpen && "justify-center px-0"
                )}
              >
                <section.icon className="w-5 h-5 shrink-0" />
                {isSidebarOpen && <span>{section.name}</span>}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-zinc-800">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="w-full flex items-center justify-center p-2 rounded-xl hover:bg-zinc-800 text-zinc-400 transition-all"
            >
              {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed left-0 top-0 h-full w-64 bg-zinc-900 border-r border-zinc-800 z-[70] lg:hidden flex flex-col"
            >
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                    <Compass className="text-zinc-950 w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg">Voyage</span>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-zinc-400" />
                </button>
              </div>
              <nav className="flex-1 px-3 space-y-1 mt-4">
                {sidebarSections.map((section) => (
                  <div
                    key={section.name}
                    onClick={() => {
                      setActiveSection(section.name);
                      setCurrentView(section.view as any);
                      setIsMobileMenuOpen(false);
                    }}
                    className={cn(
                      "sidebar-item",
                      activeSection === section.name && "sidebar-item-active"
                    )}
                  >
                    <section.icon className="w-5 h-5" />
                    <span>{section.name}</span>
                  </div>
                ))}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className={cn(
        "flex-1 flex flex-col transition-all duration-300",
        navPlacement === 'sidebar' && (isSidebarOpen ? "lg:ml-64" : "lg:ml-20")
      )}>
        {/* Topbar */}
        <header className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {navPlacement === 'sidebar' && (
              <button 
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden p-2 hover:bg-zinc-800 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
            )}
            
            {navPlacement === 'top' && (
              <div className="flex items-center gap-6 mr-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center">
                    <Compass className="text-zinc-950 w-5 h-5" />
                  </div>
                  <span className="font-bold text-lg hidden sm:inline">Voyage</span>
                </div>
                <nav className="hidden lg:flex items-center gap-1">
                  {sidebarSections.map((section) => (
                    <div
                      key={section.name}
                      onClick={() => {
                        setActiveSection(section.name);
                        setCurrentView(section.view as any);
                      }}
                      className={cn(
                        "px-4 py-2 rounded-xl text-sm font-medium cursor-pointer transition-all",
                        activeSection === section.name 
                          ? "bg-cyan-500/10 text-cyan-400" 
                          : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900"
                      )}
                    >
                      {section.name}
                    </div>
                  ))}
                </nav>
              </div>
            )}

            <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-zinc-800 transition-all">
              <MapPin className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-medium">{city}</span>
              <ChevronDown className="w-4 h-4 text-zinc-500" />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-xl">
              <LayoutDashboard className="w-4 h-4 text-zinc-500" />
              <select 
                className="bg-transparent border-none outline-none text-xs font-medium cursor-pointer"
                value={navPlacement}
                onChange={(e) => setNavPlacement(e.target.value as any)}
              >
                <option value="sidebar" className="bg-zinc-900">Sidebar Layout</option>
                <option value="top" className="bg-zinc-900">Top Nav Layout</option>
              </select>
            </div>
            <button className="p-2 hover:bg-zinc-800 rounded-xl relative">
              <Bell className="w-5 h-5 text-zinc-400" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-cyan-500 rounded-full border-2 border-zinc-950" />
            </button>
            <div className="w-8 h-8 bg-zinc-800 rounded-xl flex items-center justify-center border border-zinc-700 cursor-pointer hover:border-cyan-500 transition-all">
              <User className="w-5 h-5 text-zinc-400" />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {currentView === 'landing' && (
              <motion.section 
                key="landing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-6">
                      <Sparkles className="w-3 h-3" /> Welcome to Voyage Enterprise
                    </div>
                    <h1 className="text-6xl md:text-7xl font-serif font-bold mb-6 leading-tight">
                      Karnataka: <br />
                      <span className="text-cyan-400 italic">One State. Many Worlds.</span>
                    </h1>
                    <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                      Experience the ultimate travel management system for Karnataka. From real-time risk analytics to AI-powered trip generation, we provide the tools to explore safely and intelligently.
                    </p>
                    <div className="flex flex-wrap gap-4">
                      <button 
                        onClick={navigateToExplorer}
                        className="px-8 py-4 bg-cyan-500 text-zinc-950 rounded-2xl font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2"
                      >
                        Explore Destination <ChevronRight className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => {
                          setCurrentView('copilot');
                          setActiveSection('AI Copilot');
                        }}
                        className="px-8 py-4 bg-zinc-900 border border-zinc-800 rounded-2xl font-bold hover:bg-zinc-800 transition-all flex items-center gap-2"
                      >
                        Launch AI Copilot <Bot className="w-5 h-5 text-cyan-400" />
                      </button>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative aspect-video rounded-[2.5rem] overflow-hidden border border-zinc-800 shadow-2xl bg-zinc-900"
                  >
                    {/* Video Background */}
                    <video 
                      autoPlay 
                      loop 
                      muted 
                      playsInline
                      className="w-full h-full object-cover opacity-60"
                    >
                      <source src="https://assets.mixkit.co/videos/preview/mixkit-waterfall-in-a-forest-with-lots-of-trees-and-rocks-4488-large.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 to-transparent" />
                    <div className="absolute bottom-8 left-8 flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20">
                        <Info className="w-6 h-6 text-white" />
                      </div>
                      <div className="text-white">
                        <p className="text-xs font-bold uppercase tracking-widest opacity-70">Live Experience</p>
                        <p className="text-xl font-serif font-bold">Jog Falls, Karnataka</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Quick Stats / Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                  {[
                    { label: 'Heritage Sites', value: '3 UNESCO', icon: Globe, desc: 'Hampi, Pattadakal, and Western Ghats' },
                    { label: 'Coastline', value: '320 KM', icon: Map, desc: 'Pristine beaches from Karwar to Mangalore' },
                    { label: 'Innovation', value: '#1 Tech Hub', icon: Sparkles, desc: 'Bengaluru - The Silicon Valley of India' },
                  ].map((stat, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="card-enterprise"
                    >
                      <stat.icon className="w-8 h-8 text-cyan-500 mb-4" />
                      <p className="text-xs font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                      <p className="text-3xl font-serif font-bold mb-2">{stat.value}</p>
                      <p className="text-sm text-zinc-400">{stat.desc}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            )}

            {currentView === 'explorer' && (
              <motion.section 
                key="explorer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-7xl mx-auto"
              >
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-500 font-bold text-xs uppercase tracking-widest mb-2">
                      <Map className="w-4 h-4" /> Interactive Explorer
                    </div>
                    <h2 className="text-4xl font-serif font-bold">Explore Destinations</h2>
                    <p className="text-zinc-500 mt-2">Click on markers to discover the diverse landscapes of Karnataka.</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Selected Region</p>
                      <p className="text-xl font-serif font-bold text-cyan-400">{city}</p>
                    </div>
                    <button 
                      onClick={() => {
                        setPrefs(prev => ({ ...prev, destination: city }));
                        navigateToPlanner();
                      }}
                      className="px-6 py-3 bg-zinc-900 border border-zinc-800 rounded-xl font-bold hover:border-cyan-500 transition-all text-sm flex items-center gap-2"
                    >
                      Plan for {city} <Sparkles className="w-4 h-4 text-cyan-400" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  <div className="lg:col-span-3">
                    <KarnatakaMap 
                      selectedCity={city} 
                      onCitySelect={(cityName) => setCity(cityName)} 
                      onSetAsStart={(cityName) => {
                        setGuideStart(cityName);
                        setCurrentView('guide');
                        setActiveSection('Trip Guide');
                      }}
                      onSetAsEnd={(cityName) => {
                        setGuideEnd(cityName);
                        setCurrentView('guide');
                        setActiveSection('Trip Guide');
                      }}
                    />
                  </div>
                  <div className="space-y-6">
                    <div className="card-enterprise h-full flex flex-col justify-between border-cyan-500/30 bg-cyan-500/5">
                      <div>
                        <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest mb-4">Regional Insights</p>
                        <h3 className="text-2xl font-serif font-bold mb-2">{city}</h3>
                        <p className="text-sm text-zinc-400 leading-relaxed">
                          {city === 'Karnataka' 
                            ? "Select a destination on the map to see specific regional details and travel recommendations."
                            : `Exploring ${city} offers unique experiences in ${city.toLowerCase().includes('hampi') || city.toLowerCase().includes('mysuru') ? 'heritage and history' : 'nature and landscapes'}.`}
                        </p>
                      </div>
                      
                      {city !== 'Karnataka' && (
                        <div className="pt-6 space-y-4 border-t border-zinc-800/50 mt-6">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">Popularity</span>
                            <div className="flex gap-0.5">
                              {[1,2,3,4,5].map(i => <div key={i} className={cn("w-1.5 h-1.5 rounded-full", i <= 4 ? "bg-cyan-500" : "bg-zinc-800")} />)}
                            </div>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">Best Season</span>
                            <span className="text-zinc-300 font-medium">Oct - Mar</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-zinc-500">Travel Time</span>
                            <span className="text-zinc-300 font-medium">4-6 Hours</span>
                          </div>
                        </div>
                      )}

                      <button 
                        onClick={() => {
                          setPrefs(prev => ({ ...prev, destination: city }));
                          navigateToPlanner();
                        }}
                        className="w-full mt-8 py-3 bg-cyan-500 text-zinc-950 rounded-xl font-bold text-sm hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20"
                      >
                        Plan {city} Trip
                      </button>
                    </div>
                  </div>
                </div>
              </motion.section>
            )}

            {currentView === 'dashboard' && (
              <motion.section 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="mb-12">
                  <h2 className="text-4xl font-serif font-bold mb-2">Travel Dashboard</h2>
                  <p className="text-zinc-500">Real-time monitoring and risk assessment for Karnataka tourism.</p>
                </div>
                <TravelDashboard />
              </motion.section>
            )}

            {currentView === 'copilot' && (
              <motion.section 
                key="copilot"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="mb-12">
                  <h2 className="text-4xl font-serif font-bold mb-2">AI Travel Copilot</h2>
                  <p className="text-zinc-500">Intelligent travel planning powered by real-time data.</p>
                </div>
                <AICopilot />
              </motion.section>
            )}

            {currentView === 'business' && (
              <motion.section 
                key="business"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="mb-12">
                  <h2 className="text-4xl font-serif font-bold mb-2">Business Hub</h2>
                  <p className="text-zinc-500">Premium corporate travel intelligence for Karnataka.</p>
                </div>
                <BusinessDashboard />
              </motion.section>
            )}

            {currentView === 'analytics' && (
              <motion.section 
                key="analytics"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <AnalyticsDashboard />
              </motion.section>
            )}

            {currentView === 'transport' && (
              <motion.section 
                key="transport"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <TransportHub />
              </motion.section>
            )}

            {currentView === 'guide' && (
              <motion.section 
                key="guide"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <div className="mb-12">
                  <h2 className="text-4xl font-serif font-bold mb-2">Trip Guide</h2>
                  <p className="text-zinc-500">Smart route planning with real-time risk and crowd analysis.</p>
                </div>
                <TripGuide initialStart={guideStart} initialEnd={guideEnd} />
              </motion.section>
            )}

            {currentView === 'planner' && (
              <motion.section 
                key="planner"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl mx-auto"
              >
                <div className="mb-12 flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-cyan-500 font-bold text-xs uppercase tracking-widest mb-2">
                      <Sparkles className="w-4 h-4" /> Smart Assistant
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">AI Trip Planner</h2>
                    <p className="text-zinc-500 max-w-xl">
                      Configure your preferences below. <span className="text-zinc-300 font-medium">Do this now</span> to generate a personalized Karnataka experience.
                    </p>
                  </div>
                  <button 
                    onClick={() => setCurrentView('landing')}
                    className="px-4 py-2 text-sm font-medium text-zinc-400 hover:text-zinc-100 transition-colors flex items-center gap-2"
                  >
                    <X className="w-4 h-4" /> Close Planner
                  </button>
                </div>

                <div className="bg-zinc-900 p-10 rounded-[2rem] border border-zinc-800 shadow-2xl max-w-4xl mx-auto mb-16 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 blur-3xl -mr-16 -mt-16" />
                  
                  <form onSubmit={handlePlanTrip} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left relative z-10">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <MapPin className="w-3 h-3" /> Region
                      </label>
                      <input 
                        type="text"
                        placeholder="e.g. Hampi, Coorg"
                        className="w-full px-0 py-2 bg-transparent border-b-2 border-zinc-800 focus:border-cyan-500 outline-none transition-colors font-medium text-lg placeholder:text-zinc-700"
                        value={prefs.destination}
                        onChange={e => setPrefs({ ...prefs, destination: e.target.value })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <Calendar className="w-3 h-3" /> Duration
                      </label>
                      <input 
                        type="number"
                        min="1"
                        max="30"
                        className="w-full py-2 bg-transparent border-b-2 border-zinc-800 focus:border-cyan-500 outline-none transition-colors font-medium text-lg"
                        value={prefs.duration}
                        onChange={e => setPrefs({ ...prefs, duration: parseInt(e.target.value) || 1 })}
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <Wallet className="w-3 h-3" /> Budget
                      </label>
                      <select 
                        className="w-full py-2 bg-transparent border-b-2 border-zinc-800 focus:border-cyan-500 outline-none transition-colors font-medium text-lg appearance-none"
                        value={prefs.budget}
                        onChange={e => setPrefs({ ...prefs, budget: e.target.value as any })}
                      >
                        <option value="budget" className="bg-zinc-900">Budget</option>
                        <option value="moderate" className="bg-zinc-900">Moderate</option>
                        <option value="luxury" className="bg-zinc-900">Luxury</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <Users className="w-3 h-3" /> Travelers
                      </label>
                      <select 
                        className="w-full py-2 bg-transparent border-b-2 border-zinc-800 focus:border-cyan-500 outline-none transition-colors font-medium text-lg appearance-none"
                        value={prefs.travelers}
                        onChange={e => setPrefs({ ...prefs, travelers: e.target.value as any })}
                      >
                        <option value="solo" className="bg-zinc-900">Solo</option>
                        <option value="couple" className="bg-zinc-900">Couple</option>
                        <option value="family" className="bg-zinc-900">Family</option>
                        <option value="friends" className="bg-zinc-900">Friends</option>
                      </select>
                    </div>

                    <div className="md:col-span-2 lg:col-span-4 space-y-4 pt-4">
                      <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 flex items-center gap-2">
                        <Sparkles className="w-3 h-3" /> Interests
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {interestOptions.map(interest => (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => handleToggleInterest(interest)}
                            className={cn(
                              "px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border",
                              prefs.interests.includes(interest)
                                ? "bg-cyan-500 border-cyan-500 text-zinc-950 shadow-lg shadow-cyan-500/20"
                                : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-cyan-500"
                            )}
                          >
                            {interest}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-2 lg:col-span-4 pt-8">
                      <button 
                        disabled={loading}
                        className="w-full bg-cyan-500 text-zinc-950 py-5 rounded-2xl font-bold text-lg hover:bg-cyan-400 transition-all shadow-2xl shadow-cyan-500/20 flex items-center justify-center gap-3 disabled:opacity-50"
                      >
                        {loading ? (
                          <>
                            <Loader2 className="w-6 h-6 animate-spin" />
                            Processing Itinerary...
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-6 h-6" />
                            Generate Smart Plan
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>

                {/* Results Section */}
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-red-500/10 text-red-400 p-4 rounded-xl text-center font-medium border border-red-500/20 mb-12"
                    >
                      {error}
                    </motion.div>
                  )}

                  {trip && (
                    <motion.div 
                      id="results"
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-12 pt-12"
                    >
                      {heroImage && (
                        <div className="relative h-[400px] rounded-[2.5rem] overflow-hidden border border-zinc-800 shadow-2xl">
                          <img 
                            src={heroImage} 
                            alt={prefs.destination} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent flex items-end p-12">
                            <div>
                              <h2 className="text-5xl font-serif font-bold mb-4">{prefs.destination}</h2>
                              <div className="flex flex-wrap gap-4 text-zinc-300">
                                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10"><Calendar className="w-4 h-4" /> {prefs.duration} Days</span>
                                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 capitalize"><Wallet className="w-4 h-4" /> {prefs.budget}</span>
                                <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 capitalize"><Users className="w-4 h-4" /> {prefs.travelers}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                        <div className="lg:col-span-2 space-y-8">
                          <div className="flex items-center justify-between">
                            <h3 className="text-3xl font-serif font-bold">Your Itinerary</h3>
                            <div className="flex gap-2">
                              <button className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-all">
                                <Heart className="w-5 h-5 text-zinc-400" />
                              </button>
                              <button className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 transition-all">
                                <Camera className="w-5 h-5 text-zinc-400" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-800 shadow-xl">
                            <div className="prose prose-invert prose-cyan max-w-none prose-headings:font-serif prose-p:text-zinc-400">
                              <ReactMarkdown>{trip.text}</ReactMarkdown>
                            </div>
                          </div>
                        </div>

                        <div className="space-y-8">
                          {trip.groundingChunks.length > 0 && (
                            <div className="space-y-4">
                              <h4 className="text-xl font-serif font-bold flex items-center gap-2">
                                <MapPin className="w-5 h-5 text-cyan-400" />
                                Featured Places
                              </h4>
                              <div className="space-y-3">
                                {trip.groundingChunks.map((chunk, idx) => chunk.maps && (
                                  <a 
                                    key={idx}
                                    href={chunk.maps.uri}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between p-4 bg-zinc-900 rounded-2xl border border-zinc-800 hover:border-cyan-500 transition-all hover:shadow-lg"
                                  >
                                    <div className="flex flex-col">
                                      <span className="font-bold text-zinc-100 group-hover:text-cyan-400 transition-colors">
                                        {chunk.maps.title}
                                      </span>
                                      <span className="text-xs text-zinc-500">View on Google Maps</span>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-zinc-700 group-hover:text-cyan-400 transition-colors" />
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="bg-cyan-500/5 p-6 rounded-[2rem] border border-cyan-500/10 space-y-4">
                            <h4 className="text-lg font-serif font-bold text-cyan-400">AI Travel Tip</h4>
                            <p className="text-sm text-zinc-400 leading-relaxed italic">
                              "When visiting {prefs.destination}, consider hiring a local guide to uncover the untold stories of the heritage sites. Also, don't miss out on the authentic filter coffee!"
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.section>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <footer className="mt-auto border-t border-zinc-900 py-12 px-8 text-center text-zinc-600 text-xs">
          <p>© 2026 Karnataka Explorer Enterprise. Powered by Gemini AI.</p>
        </footer>
      </div>
    </div>
  );
}
