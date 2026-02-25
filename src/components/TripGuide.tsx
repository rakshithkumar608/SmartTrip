import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MapPin, 
  Navigation, 
  Clock, 
  AlertTriangle, 
  Info, 
  ChevronRight, 
  Bus, 
  Footprints as Walk, 
  Car,
  ShieldCheck,
  Users,
  Moon,
  UserCheck,
  Phone,
  Activity,
  Eye,
  HeartPulse,
  MessageSquareWarning,
  Siren,
  Radio,
  Zap,
  KeyRound,
  Gauge,
  Timer,
  Milestone
} from 'lucide-react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const locations = [
  { name: 'Bengaluru', coords: [12.9716, 77.5946] as [number, number] },
  { name: 'Mysuru', coords: [12.2958, 76.6394] as [number, number] },
  { name: 'Mangaluru', coords: [12.9141, 74.8560] as [number, number] },
  { name: 'Hubballi', coords: [15.3647, 75.1240] as [number, number] },
  { name: 'Hampi', coords: [15.3350, 76.4600] as [number, number] },
  { name: 'Gokarna', coords: [14.5479, 74.3188] as [number, number] },
];

const trafficAlerts = [
  { type: 'traffic', emoji: '🚦', label: 'Heavy Traffic', coords: [12.6, 77.2] as [number, number], description: 'Congestion near Ramanagara' },
  { type: 'construction', emoji: '🚧', label: 'Road Work', coords: [12.4, 76.8] as [number, number], description: 'Bridge repair on NH275' },
  { type: 'clear', emoji: '✅', label: 'All Clear', coords: [12.8, 77.4] as [number, number], description: 'Smooth flow on Expressway' },
  { type: 'accident', emoji: '⚠️', label: 'Minor Accident', coords: [12.5, 77.0] as [number, number], description: 'Slow moving traffic' },
];

const createAlertIcon = (emoji: string) => L.divIcon({
  className: 'alert-icon',
  html: `<div class="w-8 h-8 bg-zinc-900/80 backdrop-blur-md border border-zinc-700 rounded-full flex items-center justify-center text-lg shadow-lg hover:scale-110 transition-transform">${emoji}</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const detailedRoutes: Record<string, [number, number][]> = {
  'Bengaluru-Mysuru': [
    [12.9716, 77.5946], // Bengaluru
    [12.9250, 77.5890], // Jayanagar
    [12.8500, 77.4500], // Bidadi
    [12.7000, 77.2000], // Ramanagara
    [12.5200, 77.0500], // Channapatna
    [12.4200, 76.9000], // Maddur
    [12.5200, 76.8500], // Mandya
    [12.4200, 76.7000], // Srirangapatna
    [12.2958, 76.6394], // Mysuru
  ],
  'Mysuru-Bengaluru': [
    [12.2958, 76.6394],
    [12.4200, 76.7000],
    [12.5200, 76.8500],
    [12.4200, 76.9000],
    [12.5200, 77.0500],
    [12.7000, 77.2000],
    [12.8500, 77.4500],
    [12.9250, 77.5890],
    [12.9716, 77.5946],
  ]
};

const travelModes = [
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'walk', label: 'Walk', icon: Walk },
  { id: 'auto', label: 'Auto', icon: Zap },
  { id: 'car', label: 'Car', icon: Car },
  { id: 'rental', label: 'Car Rental', icon: KeyRound },
];

const safetyModes = [
  { id: 'standard', label: 'Standard', icon: ShieldCheck, color: 'text-cyan-400' },
  { id: 'women', label: 'Women Safety', icon: UserCheck, color: 'text-pink-400' },
  { id: 'night', label: 'Night Mode', icon: Moon, color: 'text-indigo-400' },
];

const unsafeZones = [
  { center: [13.0, 77.5] as [number, number], radius: 5000, reason: 'High crime rate reported at night' },
  { center: [12.5, 76.5] as [number, number], radius: 8000, reason: 'Poor lighting and isolated stretch' },
];

const emergencyPoints = [
  { type: 'police', emoji: '👮', label: 'Police Station', coords: [12.98, 77.6] as [number, number] },
  { type: 'hospital', emoji: '🏥', label: 'General Hospital', coords: [12.3, 76.65] as [number, number] },
];

interface TripGuideProps {
  initialStart?: string;
  initialEnd?: string;
}

export default function TripGuide({ initialStart, initialEnd }: TripGuideProps) {
  const [start, setStart] = useState(initialStart || 'Bengaluru');
  const [end, setEnd] = useState(initialEnd || 'Mysuru');
  const [mode, setMode] = useState('bus');
  const [safetyMode, setSafetyMode] = useState('standard');
  const [isGenerating, setIsGenerating] = useState(false);
  const [routeData, setRouteData] = useState<any>(null);
  const [isGuardianActive, setIsGuardianActive] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [complaint, setComplaint] = useState('');
  const [showComplaintForm, setShowComplaintForm] = useState(false);
  const [animatingIndex, setAnimatingIndex] = useState<number | null>(null);
  const [simulatedStatus, setSimulatedStatus] = useState({
    speed: 0,
    eta: '',
    distRemaining: '',
    risk: 0,
    alert: ''
  });

  const handleSOS = () => {
    setIsSOSActive(true);
    const time = new Date().toLocaleTimeString();
    console.log(`SOS Signal Sent at ${time} from Karnataka Region`);
    alert(`EMERGENCY: SOS Signal Sent to Karnataka Police & Nearby Hospitals at ${time}. Emergency units are responding to your location.`);
    
    // Simulate alerting nearby stations
    if (showEmergency) {
      console.log("Nearby emergency units alerted and dispatched.");
    }
    
    setTimeout(() => setIsSOSActive(false), 5000);
  };

  // Update internal state if props change
  React.useEffect(() => {
    if (initialStart) setStart(initialStart);
    if (initialEnd) setEnd(initialEnd);
  }, [initialStart, initialEnd]);

  const handleGenerateRoute = () => {
    setIsGenerating(true);
    setAnimatingIndex(null);
    // Simulate API delay
    setTimeout(() => {
      const startLoc = locations.find(l => l.name === start);
      const endLoc = locations.find(l => l.name === end);
      
      if (startLoc && endLoc) {
        const crowdLevel = Math.floor(Math.random() * 100);
        const safetyIndex = safetyMode === 'women' ? 98 : safetyMode === 'night' ? 65 : 85;
        
        const routeKey = `${startLoc.name}-${endLoc.name}`;
        const polylineCoords = detailedRoutes[routeKey] || [startLoc.coords, endLoc.coords];
        
        setRouteData({
          polyline: polylineCoords,
          time: mode === 'walk' ? '42 hours' : mode === 'bus' ? '3.5 hours' : mode === 'rental' ? '2.5 hours' : '3 hours',
          distance: '145 km',
          crowd: crowdLevel,
          safetyIndex,
          risk: safetyIndex < 70 ? 'High' : safetyIndex < 85 ? 'Moderate' : 'Low',
          steps: [
            { instruction: `Start from ${startLoc.name} main terminal`, dist: '0 km' },
            { instruction: safetyMode === 'women' ? 'Route optimized for well-lit public areas' : 'Head southwest on NH 275', dist: '12 km' },
            { instruction: mode === 'rental' ? 'Self-drive route: Stick to main expressway' : 'Continue through Mandya bypass', dist: '85 km' },
            { instruction: safetyMode === 'night' ? 'Caution: Reduced visibility near Srirangapatna' : 'Enter Srirangapatna limits', dist: '130 km' },
            { instruction: `Arrive at ${endLoc.name} destination`, dist: '145 km' },
          ],
          aiExplanation: safetyMode === 'women' 
            ? `Women Safety Mode Active: Route strictly follows major highways with 24/7 surveillance and high police patrol frequency. Nearest help points pre-mapped.`
            : safetyMode === 'night'
            ? `Night Mode Active: Avoiding unlit rural stretches. Route adjusted to stay on NH275 which has better lighting and highway patrol presence.`
            : mode === 'rental'
            ? `Car Rental Mode: Optimized for self-driving. Route stays on high-quality asphalt roads with frequent fuel and service stations.`
            : `Standard route optimized for efficiency. Safety index is ${safetyIndex}% based on current traffic and time.`
        });

        // Start animation after route is set
        setTimeout(() => setAnimatingIndex(0), 500);
      }
      setIsGenerating(false);
    }, 1500);
  };

  React.useEffect(() => {
    if (animatingIndex === null || !routeData) return;

    const interval = setInterval(() => {
      setAnimatingIndex(prev => {
        if (prev === null) return null;
        if (prev >= routeData.polyline.length - 1) {
          clearInterval(interval);
          return prev;
        }
        
        const next = prev + 1;
        
        // Update simulated status
        const progress = next / (routeData.polyline.length - 1);
        const distTotal = 145;
        const distRem = (distTotal * (1 - progress)).toFixed(1);
        const speed = 60 + Math.floor(Math.random() * 20);
        const risk = Math.floor(Math.random() * 100);
        
        setSimulatedStatus({
          speed,
          eta: `${Math.ceil((distTotal * (1 - progress)) / (speed / 60))} mins`,
          distRemaining: `${distRem} km`,
          risk,
          alert: risk > 70 ? 'HIGH RISK ZONE DETECTED' : ''
        });

        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [animatingIndex, routeData]);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Controls Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card-enterprise">
            <h3 className="text-xl font-serif font-bold mb-6 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-cyan-500" />
              Route Planner
            </h3>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Start Location</label>
                <select 
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 transition-all"
                >
                  {locations.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Destination</label>
                <select 
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-sm outline-none focus:border-cyan-500 transition-all"
                >
                  {locations.map(l => <option key={l.name} value={l.name}>{l.name}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Travel Mode</label>
                <div className="grid grid-cols-3 gap-2">
                  {travelModes.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setMode(m.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-3 rounded-xl border transition-all",
                        mode === m.id 
                          ? "bg-cyan-500/10 border-cyan-500 text-cyan-400" 
                          : "bg-zinc-800 border-zinc-700 text-zinc-500 hover:border-zinc-600"
                      )}
                    >
                      <m.icon className="w-5 h-5 mb-1" />
                      <span className="text-[10px] font-bold uppercase">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Safety Mode</label>
                <div className="grid grid-cols-3 gap-2">
                  {safetyModes.map(m => (
                    <button
                      key={m.id}
                      onClick={() => setSafetyMode(m.id)}
                      className={cn(
                        "flex flex-col items-center justify-center p-3 rounded-xl border transition-all",
                        safetyMode === m.id 
                          ? "bg-zinc-900 border-zinc-700 shadow-lg" 
                          : "bg-zinc-800 border-zinc-700 text-zinc-500 hover:border-zinc-600"
                      )}
                    >
                      <m.icon className={cn("w-5 h-5 mb-1", safetyMode === m.id ? m.color : "text-zinc-500")} />
                      <span className="text-[9px] font-bold uppercase">{m.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-zinc-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-bold text-zinc-300 uppercase">Guardian Tracking</span>
                  </div>
                  <button 
                    onClick={() => setIsGuardianActive(!isGuardianActive)}
                    className={cn(
                      "w-10 h-5 rounded-full relative transition-all",
                      isGuardianActive ? "bg-cyan-500" : "bg-zinc-700"
                    )}
                  >
                    <div className={cn(
                      "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                      isGuardianActive ? "right-1" : "left-1"
                    )} />
                  </button>
                </div>

                <button 
                  onClick={() => setShowEmergency(!showEmergency)}
                  className={cn(
                    "w-full py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all",
                    showEmergency ? "bg-red-500 text-white" : "bg-zinc-800 text-red-400 border border-red-500/20"
                  )}
                >
                  <Phone className="w-4 h-4" />
                  {showEmergency ? 'Emergency Mode Active' : 'Emergency Help Points'}
                </button>

                <button 
                  onClick={() => setIsSOSActive(!isSOSActive)}
                  className={cn(
                    "w-full py-4 rounded-xl font-black text-sm uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all animate-pulse",
                    isSOSActive ? "bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.5)]" : "bg-red-500/10 text-red-500 border-2 border-red-500/50 hover:bg-red-500 hover:text-white"
                  )}
                >
                  <Siren className="w-5 h-5" />
                  {isSOSActive ? 'SOS SIGNAL SENT' : 'SOS EMERGENCY'}
                </button>
              </div>

              <button 
                onClick={handleGenerateRoute}
                disabled={isGenerating || start === end}
                className="w-full bg-cyan-500 text-zinc-950 py-4 rounded-xl font-bold hover:bg-cyan-400 transition-all shadow-lg shadow-cyan-500/20 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                {isGenerating ? 'Calculating Route...' : 'Generate Route'}
              </button>
            </div>
          </div>

          {routeData && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="card-enterprise border-cyan-500/30 bg-cyan-500/5"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-cyan-500/20 text-cyan-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-wider mb-1">AI Logic</h4>
                  <p className="text-xs text-zinc-300 leading-relaxed italic">
                    {routeData.aiExplanation}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Map & Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          <div className="h-[500px] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative z-10">
            {/* Floating SOS Button */}
            <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
              <button 
                onClick={handleSOS}
                className={cn(
                  "w-16 h-16 rounded-full flex flex-col items-center justify-center gap-1 transition-all shadow-2xl border-2",
                  isSOSActive 
                    ? "bg-red-600 border-white text-white animate-pulse" 
                    : "bg-red-500 border-red-400 text-white hover:scale-110"
                )}
              >
                <Siren className="w-6 h-6" />
                <span className="text-[8px] font-black uppercase tracking-tighter">SOS</span>
              </button>
              
              <button 
                onClick={() => setShowEmergency(!showEmergency)}
                className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-all shadow-xl border",
                  showEmergency 
                    ? "bg-zinc-900 border-red-500 text-red-500" 
                    : "bg-zinc-900 border-zinc-700 text-zinc-400 hover:text-zinc-100"
                )}
              >
                <Phone className="w-5 h-5" />
              </button>
            </div>

            {/* Live Status Panel */}
            <AnimatePresence>
              {animatingIndex !== null && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="absolute bottom-6 left-6 right-6 z-[1000] pointer-events-none"
                >
                  <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-2xl p-4 shadow-2xl flex flex-wrap items-center justify-between gap-4 pointer-events-auto max-w-3xl mx-auto">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-cyan-500/10 rounded-xl flex items-center justify-center">
                        <Gauge className="w-6 h-6 text-cyan-400" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Current Speed</p>
                        <p className="text-xl font-bold text-white">{simulatedStatus.speed} <span className="text-sm font-normal text-zinc-400">km/h</span></p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center">
                        <Timer className="w-6 h-6 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">ETA</p>
                        <p className="text-xl font-bold text-white">{simulatedStatus.eta}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center">
                        <Milestone className="w-6 h-6 text-emerald-400" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Distance Left</p>
                        <p className="text-xl font-bold text-white">{simulatedStatus.distRemaining}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        simulatedStatus.risk > 70 ? "bg-red-500/10" : "bg-zinc-500/10"
                      )}>
                        <AlertTriangle className={cn(
                          "w-6 h-6",
                          simulatedStatus.risk > 70 ? "text-red-400 animate-pulse" : "text-zinc-400"
                        )} />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold">Risk Level</p>
                        <p className={cn(
                          "text-xl font-bold",
                          simulatedStatus.risk > 70 ? "text-red-400" : "text-white"
                        )}>{simulatedStatus.risk}%</p>
                      </div>
                    </div>
                  </div>

                  {simulatedStatus.alert && (
                    <motion.div 
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="mt-4 bg-red-500 text-white px-6 py-2 rounded-full text-center font-bold text-sm tracking-widest shadow-lg shadow-red-500/40 mx-auto w-fit animate-bounce"
                    >
                      ⚠️ {simulatedStatus.alert}
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Map Legend */}
            <div className="absolute bottom-4 left-4 z-[1000] bg-zinc-950/90 backdrop-blur-md border border-zinc-800 p-3 rounded-xl shadow-2xl space-y-2">
              <p className="text-[8px] font-bold text-zinc-500 uppercase tracking-widest mb-1">Map Legend</p>
              <div className="flex items-center gap-2 text-[10px] text-zinc-300">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500" />
                <span>Unsafe Zone</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-zinc-300">
                <div className="w-3 h-3 rounded-full bg-cyan-500" />
                <span>Safe Route</span>
              </div>
            </div>

            <MapContainer 
              center={[14.5, 76]} 
              zoom={7} 
              style={{ height: '100%', width: '100%', background: '#09090b' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              {routeData && (
                <>
                  <Polyline 
                    positions={routeData.polyline} 
                    color={safetyMode === 'women' ? '#ec4899' : safetyMode === 'night' ? '#6366f1' : '#06b6d4'} 
                    weight={6}
                    opacity={0.8}
                  />
                  
                  {/* Moving Vehicle Marker */}
                  {animatingIndex !== null && routeData.polyline[animatingIndex] && (
                    <Marker 
                      position={routeData.polyline[animatingIndex]}
                      icon={L.divIcon({
                        className: 'vehicle-icon',
                        html: `<div class="w-10 h-10 bg-zinc-900 border-2 border-cyan-400 rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-pulse">
                          ${mode === 'bus' ? '🚌' : mode === 'walk' ? '🚶' : '🚗'}
                        </div>`,
                        iconSize: [40, 40],
                        iconAnchor: [20, 20],
                      })}
                    />
                  )}
                  <Marker position={routeData.polyline[0]}>
                    <Popup>Start: {start}</Popup>
                  </Marker>
                  <Marker position={routeData.polyline[1]}>
                    <Popup>Destination: {end}</Popup>
                  </Marker>
                  {trafficAlerts.map((alert, idx) => (
                    <Marker 
                      key={idx} 
                      position={alert.coords} 
                      icon={createAlertIcon(alert.emoji)}
                    >
                      <Popup>
                        <div className="p-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-lg">{alert.emoji}</span>
                            <h4 className="font-bold text-zinc-900 text-sm">{alert.label}</h4>
                          </div>
                          <p className="text-[10px] text-zinc-600 leading-tight">{alert.description}</p>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                  {unsafeZones.map((zone, idx) => (
                    <Circle 
                      key={`unsafe-${idx}`}
                      center={zone.center}
                      radius={zone.radius}
                      pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.2 }}
                    >
                      <Popup>
                        <div className="p-1">
                          <h4 className="font-bold text-red-600 text-sm">Unsafe Zone</h4>
                          <p className="text-[10px] text-zinc-600 leading-tight">{zone.reason}</p>
                        </div>
                      </Popup>
                    </Circle>
                  ))}
                  {showEmergency && emergencyPoints.map((point, idx) => (
                    <Marker 
                      key={`emergency-${idx}`}
                      position={point.coords}
                      icon={L.divIcon({
                        className: 'emergency-icon',
                        html: `<div class="w-10 h-10 bg-white rounded-full flex items-center justify-center text-xl shadow-2xl border-2 ${isSOSActive ? 'border-red-600 animate-ping' : 'border-red-500'} animate-bounce">${point.emoji}</div>`,
                        iconSize: [40, 40],
                        iconAnchor: [20, 20],
                      })}
                    >
                      <Popup>
                        <div className="p-1">
                          <h4 className="font-bold text-zinc-900 text-sm">{point.label}</h4>
                          {isSOSActive && (
                            <div className="mt-2 p-2 bg-red-500/10 border border-red-500 rounded-lg text-[10px] text-red-600 font-bold uppercase animate-pulse">
                              Alerted: Responding to your location
                            </div>
                          )}
                          <button className="mt-2 w-full py-1.5 bg-red-500 text-white rounded-lg text-[10px] font-bold uppercase">Call Now</button>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </>
              )}
            </MapContainer>
          </div>

          <AnimatePresence>
            {routeData && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="card-enterprise">
                  <h4 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-cyan-500" />
                    Trip Summary
                  </h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-zinc-800/50">
                      <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Estimated Time</p>
                      <p className="text-xl font-serif font-bold text-zinc-100">{routeData.time}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-zinc-800/50">
                      <p className="text-[10px] font-bold text-zinc-500 uppercase mb-1">Distance</p>
                      <p className="text-xl font-serif font-bold text-zinc-100">{routeData.distance}</p>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-zinc-500" />
                        <span className="text-sm text-zinc-400">Safety Index</span>
                      </div>
                      <span className={cn(
                        "text-sm font-bold",
                        routeData.safetyIndex < 70 ? "text-red-500" : "text-emerald-500"
                      )}>{routeData.safetyIndex}%</span>
                    </div>
                    {routeData.safetyIndex < 70 && (
                      <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-500">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <p className="text-[10px] font-bold uppercase tracking-wider">Risk Alert: Unsafe areas detected</p>
                      </div>
                    )}
                    {isGuardianActive && (
                      <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-3 text-cyan-400">
                        <Radio className="w-4 h-4 shrink-0 animate-pulse" />
                        <div className="flex-1">
                          <p className="text-[10px] font-bold uppercase tracking-wider">Live Tracking Active</p>
                          <p className="text-[8px] text-zinc-500 uppercase">Guardian: +91 98765 43210</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {routeData.safetyIndex < 80 && (
                  <div className="card-enterprise border-amber-500/30 bg-amber-500/5">
                    <h4 className="text-sm font-bold text-amber-500 uppercase tracking-wider mb-3 flex items-center gap-2">
                      <MessageSquareWarning className="w-4 h-4" />
                      Report Risk Area
                    </h4>
                    {!showComplaintForm ? (
                      <button 
                        onClick={() => setShowComplaintForm(true)}
                        className="w-full py-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-[10px] font-bold text-amber-500 uppercase hover:bg-amber-500 hover:text-zinc-950 transition-all"
                      >
                        File Safety Complaint
                      </button>
                    ) : (
                      <div className="space-y-3">
                        <textarea 
                          value={complaint}
                          onChange={(e) => setComplaint(e.target.value)}
                          placeholder="Describe the safety concern..."
                          className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-xs text-zinc-300 outline-none focus:border-amber-500 min-h-[80px]"
                        />
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              setShowComplaintForm(false);
                              setComplaint('');
                            }}
                            className="flex-1 py-2 bg-zinc-800 text-zinc-400 rounded-lg text-[10px] font-bold uppercase"
                          >
                            Cancel
                          </button>
                          <button 
                            onClick={() => {
                              alert('Complaint filed successfully. Authorities notified.');
                              setShowComplaintForm(false);
                              setComplaint('');
                            }}
                            className="flex-1 py-2 bg-amber-500 text-zinc-950 rounded-lg text-[10px] font-bold uppercase"
                          >
                            Submit
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="card-enterprise">
                  <h4 className="text-lg font-serif font-bold mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-cyan-500" />
                    Step-by-Step
                  </h4>
                  <div className="space-y-4 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
                    {routeData.steps.map((step: any, i: number) => (
                      <div key={i} className="flex items-start gap-3 group">
                        <div className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-[10px] font-bold text-zinc-500 group-hover:border-cyan-500 group-hover:text-cyan-400 transition-all shrink-0">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-zinc-300 group-hover:text-zinc-100 transition-all">{step.instruction}</p>
                          <p className="text-[10px] text-zinc-600 font-bold uppercase">{step.dist}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// Add missing icon
function Sparkles(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
