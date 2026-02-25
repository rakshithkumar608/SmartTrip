import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Siren, Shield, HeartPulse, Map as MapIcon, Filter, Zap, Users } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Custom DivIcon for better reliability and styling
const getRiskColor = (risk: number) => {
  // 0% = Green (120), 100% = Red (0)
  const hue = ((100 - risk) * 1.2).toString(10);
  return `hsl(${hue}, 80%, 50%)`;
};

const createCustomIcon = (type: string, emoji: string, riskLevel: number, isSelected: boolean) => {
  const baseColor = type === 'nature' ? '#10b981' : type === 'heritage' ? '#f59e0b' : '#3b82f6';
  const riskColor = getRiskColor(riskLevel);
  const isHighRisk = riskLevel > 70;
  
  return L.divIcon({
    className: 'custom-div-icon',
    html: `
      <div class="relative flex items-center justify-center transition-transform duration-300 ${isSelected ? 'scale-150' : 'hover:scale-125'}">
        ${isHighRisk ? `<div class="absolute inset-0 w-8 h-8 rounded-full animate-ping" style="background-color: ${riskColor}66"></div>` : ''}
        ${isSelected ? `<div class="absolute inset-0 w-10 h-10 bg-cyan-500/30 rounded-full animate-pulse"></div>` : ''}
        <div style="background-color: ${riskColor}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid ${isSelected ? '#22d3ee' : 'white'}; box-shadow: 0 0 15px ${isSelected ? 'rgba(34,211,238,0.6)' : 'rgba(0,0,0,0.5)'}; display: flex; align-items: center; justify-content: center; font-size: 12px; position: relative; z-index: 10;">
          ${emoji}
        </div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

interface City {
  name: string;
  coords: [number, number];
  description: string;
  type: 'city' | 'nature' | 'heritage';
  emoji: string;
  riskLevel: number; // 0-100
  image: string;
  famousFor: string;
}

const cities: City[] = [
  { name: 'Bengaluru', coords: [12.9716, 77.5946], description: 'The Silicon Valley of India', type: 'city', emoji: '💻', riskLevel: 45, image: 'https://picsum.photos/seed/blr/400/250', famousFor: 'Lalbagh Botanical Garden, Cubbon Park' },
  { name: 'Mysuru', coords: [12.2958, 76.6394], description: 'The City of Palaces', type: 'heritage', emoji: '🏰', riskLevel: 20, image: 'https://picsum.photos/seed/mys/400/250', famousFor: 'Mysore Palace, Chamundi Hills' },
  { name: 'Mangaluru', coords: [12.9141, 74.8560], description: 'Gateway to the Coast', type: 'city', emoji: '🚢', riskLevel: 30, image: 'https://picsum.photos/seed/mng/400/250', famousFor: 'Panambur Beach, St. Aloysius Chapel' },
  { name: 'Hubballi', coords: [15.3647, 75.1240], description: 'Commercial Hub of North Karnataka', type: 'city', emoji: '🏭', riskLevel: 35, image: 'https://picsum.photos/seed/hub/400/250', famousFor: 'Unkal Lake, Siddharoodha Math' },
  { name: 'Shivamogga', coords: [13.9299, 75.5681], description: 'Gateway to Malnad', type: 'nature', emoji: '🌿', riskLevel: 15, image: 'https://images.unsplash.com/photo-1580502304784-8985b779ed60?auto=format&fit=crop&q=80&w=400&h=250', famousFor: 'Jog Falls, Sakrebyle Elephant Camp' },
  { name: 'Hampi', coords: [15.3350, 76.4600], description: 'UNESCO World Heritage Site', type: 'heritage', emoji: '🏛️', riskLevel: 25, image: 'https://picsum.photos/seed/hampi/400/250', famousFor: 'Virupaksha Temple, Vittala Temple' },
  { name: 'Gokarna', coords: [14.5479, 74.3188], description: 'Pristine Beaches and Temples', type: 'nature', emoji: '🏖️', riskLevel: 85, image: 'https://picsum.photos/seed/gok/400/250', famousFor: 'Om Beach, Mahabaleshwar Temple' },
  { name: 'Chikkamangaluru', coords: [13.3161, 75.7720], description: 'Coffee Land of Karnataka', type: 'nature', emoji: '☕', riskLevel: 10, image: 'https://picsum.photos/seed/ckm/400/250', famousFor: 'Mullayanagiri, Baba Budangiri' },
  { name: 'Madikeri (Coorg)', coords: [12.4244, 75.7382], description: 'Scotland of India', type: 'nature', emoji: '⛰️', riskLevel: 12, image: 'https://picsum.photos/seed/coorg/400/250', famousFor: 'Abbey Falls, Raja\'s Seat' },
  { name: 'Udupi', coords: [13.3409, 74.7421], description: 'Temple City and Cuisine', type: 'heritage', emoji: '🍛', riskLevel: 32, image: 'https://picsum.photos/seed/udp/400/250', famousFor: 'Krishna Temple, Malpe Beach' },
];

function ChangeView({ center, zoom }: { center: [number, number], zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1 });
  }, [center, zoom, map]);
  return null;
}

interface KarnatakaMapProps {
  onCitySelect: (cityName: string) => void;
  selectedCity: string;
  onSetAsStart?: (cityName: string) => void;
  onSetAsEnd?: (cityName: string) => void;
}

const emergencyPoints = [
  { name: 'Police HQ', coords: [12.97, 77.59], type: 'police', emoji: '👮' },
  { name: 'Victoria Hospital', coords: [12.96, 77.57], type: 'hospital', emoji: '🏥' },
  { name: 'Mysuru Police Station', coords: [12.30, 76.64], type: 'police', emoji: '👮' },
  { name: 'Apollo Hospital Mysuru', coords: [12.32, 76.66], type: 'hospital', emoji: '🏥' },
];

export default function KarnatakaMap({ onCitySelect, selectedCity, onSetAsStart, onSetAsEnd }: KarnatakaMapProps) {
  const [filter, setFilter] = useState<'all' | 'city' | 'nature' | 'heritage'>('all');
  const [maxRisk, setMaxRisk] = useState<number>(100);
  const [showEmergency, setShowEmergency] = useState(false);
  const [showTraffic, setShowTraffic] = useState(false);
  const [showCrowd, setShowCrowd] = useState(false);
  const defaultCenter: [number, number] = [15.3173, 75.7139];
  const defaultZoom = 7;

  const filteredCities = cities.filter(c => {
    const typeMatch = filter === 'all' || c.type === filter;
    const riskMatch = c.riskLevel <= maxRisk;
    return typeMatch && riskMatch;
  });

  const currentCity = cities.find(c => c.name === selectedCity);
  const center = currentCity ? currentCity.coords : defaultCenter;
  const zoom = currentCity ? 11 : defaultZoom;

  return (
    <div className="h-[600px] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative z-10 flex flex-col">
      {/* Map Filters */}
      <div className="absolute top-4 left-14 z-[1000] flex flex-col gap-3">
        <div className="flex gap-2">
          {['all', 'city', 'nature', 'heritage'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t as any)}
              className={cn(
                "px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border backdrop-blur-md",
                filter === t 
                  ? "bg-cyan-500 border-cyan-500 text-zinc-950 shadow-lg shadow-cyan-500/40" 
                  : "bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:border-zinc-700"
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="bg-zinc-900/80 backdrop-blur-md border border-zinc-800 p-3 rounded-xl w-48">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Max Risk: {maxRisk}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={maxRisk} 
            onChange={(e) => setMaxRisk(parseInt(e.target.value))}
            className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
          />
        </div>
      </div>

      {/* Overlay Toggles */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <button 
          onClick={() => setShowEmergency(!showEmergency)}
          className={cn(
            "p-3 rounded-xl shadow-2xl border transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-widest",
            showEmergency 
              ? "bg-red-600 border-white text-white animate-pulse" 
              : "bg-zinc-900/90 backdrop-blur-md border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          )}
        >
          <Siren className="w-4 h-4" />
          {showEmergency ? 'Emergency Mode Active' : 'Emergency View'}
        </button>

        <button 
          onClick={() => setShowTraffic(!showTraffic)}
          className={cn(
            "p-3 rounded-xl shadow-2xl border transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-widest",
            showTraffic 
              ? "bg-amber-500 border-white text-zinc-950" 
              : "bg-zinc-900/90 backdrop-blur-md border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          )}
        >
          <Zap className="w-4 h-4" />
          {showTraffic ? 'Traffic Active' : 'Traffic View'}
        </button>

        <button 
          onClick={() => setShowCrowd(!showCrowd)}
          className={cn(
            "p-3 rounded-xl shadow-2xl border transition-all flex items-center gap-2 font-bold text-xs uppercase tracking-widest",
            showCrowd 
              ? "bg-indigo-500 border-white text-white" 
              : "bg-zinc-900/90 backdrop-blur-md border-zinc-700 text-zinc-300 hover:bg-zinc-800"
          )}
        >
          <Users className="w-4 h-4" />
          {showCrowd ? 'Crowd Heatmap Active' : 'Crowd View'}
        </button>
      </div>

      <MapContainer 
        center={defaultCenter} 
        zoom={defaultZoom} 
        style={{ height: '100%', width: '100%', background: '#09090b' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <ChangeView center={center} zoom={zoom} />

        {showEmergency && emergencyPoints.map((point, idx) => (
          <Marker 
            key={`emergency-${idx}`}
            position={point.coords as [number, number]}
            icon={L.divIcon({
              className: 'emergency-icon',
              html: `<div class="w-8 h-8 bg-white rounded-full flex items-center justify-center text-lg shadow-2xl border-2 border-red-500 animate-bounce">${point.emoji}</div>`,
              iconSize: [32, 32],
              iconAnchor: [16, 16],
            })}
          >
            <Popup>
              <div className="p-2 text-zinc-900">
                <div className="flex items-center gap-2 mb-1">
                  {point.type === 'police' ? <Shield className="w-4 h-4 text-blue-600" /> : <HeartPulse className="w-4 h-4 text-red-600" />}
                  <span className="font-bold text-sm">{point.name}</span>
                </div>
                <p className="text-[10px] text-zinc-500 mb-2 uppercase font-bold tracking-widest">Emergency Responder</p>
                <button className="w-full py-1.5 bg-red-600 text-white rounded-lg text-[10px] font-bold uppercase tracking-widest">Call Now</button>
              </div>
            </Popup>
          </Marker>
        ))}

        {showEmergency && cities.filter(c => c.riskLevel > 60).map((city, idx) => (
          <Circle 
            key={`risk-zone-${idx}`}
            center={city.coords}
            radius={10000}
            pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.1, weight: 1 }}
          />
        ))}

        {showCrowd && cities.map((city, idx) => (
          <Circle 
            key={`crowd-zone-${idx}`}
            center={city.coords}
            radius={city.riskLevel * 200}
            pathOptions={{ color: 'indigo', fillColor: 'indigo', fillOpacity: 0.2, weight: 0 }}
          />
        ))}

        {showTraffic && cities.filter(c => c.type === 'city').map((city, idx) => (
          <Circle 
            key={`traffic-zone-${idx}`}
            center={[city.coords[0] + 0.05, city.coords[1] + 0.05]}
            radius={5000}
            pathOptions={{ color: 'orange', fillColor: 'orange', fillOpacity: 0.3, weight: 2, dashArray: '5, 10' }}
          />
        ))}
        {filteredCities.map((city) => (
          <Marker 
            key={city.name} 
            position={city.coords}
            icon={createCustomIcon(city.type, city.emoji, city.riskLevel, selectedCity === city.name)}
            eventHandlers={{
              click: () => onCitySelect(city.name),
            }}
          >
            <Popup className="custom-popup">
              <div className="w-64 overflow-hidden rounded-lg">
                <img 
                  src={city.image} 
                  alt={city.name} 
                  className="w-full h-32 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="p-3 bg-zinc-900">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold text-lg text-white">{city.name}</h3>
                    <span className="text-xl">{city.emoji}</span>
                  </div>
                  <p className="text-xs text-zinc-400 mb-2">{city.description}</p>
                  
                  <div className="space-y-2 mb-3">
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-wider font-bold">
                      <span className="text-zinc-500">Safety Risk</span>
                      <span style={{ color: getRiskColor(city.riskLevel) }}>{city.riskLevel}%</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all duration-500" 
                        style={{ width: `${city.riskLevel}%`, backgroundColor: getRiskColor(city.riskLevel) }}
                      ></div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-[10px] uppercase tracking-wider font-bold text-zinc-500 mb-1">Famous For</p>
                    <p className="text-[11px] text-zinc-300 leading-relaxed">{city.famousFor}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSetAsStart?.(city.name);
                      }}
                      className="py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded text-[10px] font-bold uppercase transition-colors"
                    >
                      Set Start
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        onSetAsEnd?.(city.name);
                      }}
                      className="py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded text-[10px] font-bold uppercase transition-colors"
                    >
                      Set End
                    </button>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
