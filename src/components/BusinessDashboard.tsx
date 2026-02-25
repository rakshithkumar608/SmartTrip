import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  Utensils, 
  Hotel, 
  Home, 
  Crown, 
  ShieldCheck, 
  MapPin, 
  Star, 
  TrendingUp,
  Zap,
  Clock,
  CheckCircle2,
  Coffee,
  Wifi,
  Monitor
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const businessSpots = {
  restaurants: [
    { name: 'The Ritz-Carlton Dining', city: 'Bengaluru', rating: 4.9, type: 'Fine Dining', safety: 'High', premium: true, image: 'https://picsum.photos/seed/ritz/400/250', features: ['Private Cabins', 'Valet Parking'] },
    { name: 'Karavalli', city: 'Bengaluru', rating: 4.8, type: 'Coastal Cuisine', safety: 'High', premium: true, image: 'https://picsum.photos/seed/karavalli/400/250', features: ['Meeting Rooms', 'High-speed WiFi'] },
    { name: 'Metropole', city: 'Mysuru', rating: 4.7, type: 'Heritage Dining', safety: 'High', premium: false, image: 'https://picsum.photos/seed/metropole/400/250', features: ['Outdoor Seating'] },
  ],
  accommodations: [
    { name: 'ITC Gardenia', city: 'Bengaluru', rating: 4.9, type: 'Luxury Hotel', safety: 'Elite', premium: true, image: 'https://picsum.photos/seed/itc/400/250', features: ['Business Center', 'Airport Shuttle'] },
    { name: 'Radisson Blu', city: 'Mysuru', rating: 4.7, type: 'Business Hotel', safety: 'High', premium: false, image: 'https://picsum.photos/seed/radisson/400/250', features: ['Conference Hall', 'Gym'] },
    { name: 'The Gateway Hotel', city: 'Mangaluru', rating: 4.6, type: 'Business Hotel', safety: 'High', premium: false, image: 'https://picsum.photos/seed/gateway/400/250', features: ['Sea View', 'Workspace'] },
  ],
  airbnbs: [
    { name: 'Indiranagar Penthouse', city: 'Bengaluru', rating: 4.9, type: 'Executive Suite', safety: 'Verified', premium: true, image: 'https://picsum.photos/seed/penthouse/400/250', features: ['Kitchenette', 'Smart Home'] },
    { name: 'Heritage Villa', city: 'Mysuru', rating: 4.8, type: 'Private Villa', safety: 'Verified', premium: true, image: 'https://picsum.photos/seed/villa/400/250', features: ['Private Garden', 'Quiet Zone'] },
    { name: 'Coastal Retreat', city: 'Mangaluru', rating: 4.7, type: 'Modern Apartment', safety: 'Verified', premium: false, image: 'https://picsum.photos/seed/retreat/400/250', features: ['Balcony', 'Laundry'] },
  ]
};

export default function BusinessDashboard() {
  const [activeCategory, setActiveCategory] = useState<'restaurants' | 'accommodations' | 'airbnbs'>('accommodations');
  const [isPremium, setIsPremium] = useState(false);
  const [filterPremiumOnly, setFilterPremiumOnly] = useState(false);

  const filteredSpots = businessSpots[activeCategory].filter(spot => 
    !filterPremiumOnly || spot.premium
  );

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="card-enterprise bg-gradient-to-br from-indigo-500/10 via-zinc-900 to-zinc-900 border-indigo-500/20 p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center border border-indigo-500/30">
              <Briefcase className="w-6 h-6 text-indigo-400" />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold tracking-tight">Business Hub</h2>
              <p className="text-zinc-400 text-sm">Premium corporate travel intelligence for Karnataka.</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-zinc-950 p-2 rounded-xl border border-zinc-800">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest px-2">Premium Only</span>
              <button 
                onClick={() => setFilterPremiumOnly(!filterPremiumOnly)}
                className={cn(
                  "w-10 h-5 rounded-full relative transition-all",
                  filterPremiumOnly ? "bg-amber-500" : "bg-zinc-700"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                  filterPremiumOnly ? "right-1" : "left-1"
                )} />
              </button>
            </div>

            <button 
              onClick={() => setIsPremium(!isPremium)}
              className={cn(
                "px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 transition-all",
                isPremium 
                  ? "bg-amber-500 text-zinc-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]" 
                  : "bg-zinc-800 text-amber-500 border border-amber-500/20 hover:bg-amber-500/10"
              )}
            >
              <Crown className="w-4 h-4" />
              {isPremium ? 'Premium Active' : 'Upgrade to Premium'}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-1 space-y-4">
          <div className="card-enterprise p-4 space-y-2">
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Categories</p>
            <button 
              onClick={() => setActiveCategory('accommodations')}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                activeCategory === 'accommodations' ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "text-zinc-500 hover:bg-zinc-800"
              )}
            >
              <Hotel className="w-4 h-4" />
              <span className="text-sm font-bold">Hotels</span>
            </button>
            <button 
              onClick={() => setActiveCategory('restaurants')}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                activeCategory === 'restaurants' ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "text-zinc-500 hover:bg-zinc-800"
              )}
            >
              <Utensils className="w-4 h-4" />
              <span className="text-sm font-bold">Dining</span>
            </button>
            <button 
              onClick={() => setActiveCategory('airbnbs')}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                activeCategory === 'airbnbs' ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20" : "text-zinc-500 hover:bg-zinc-800"
              )}
            >
              <Home className="w-4 h-4" />
              <span className="text-sm font-bold">Airbnbs</span>
            </button>
          </div>

          <div className="card-enterprise p-6 bg-gradient-to-br from-emerald-500/10 to-zinc-900 border-emerald-500/20">
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <h4 className="text-sm font-bold uppercase tracking-wider">Safety Tracking</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-zinc-500 uppercase">Live Status</span>
                <span className="text-[10px] font-bold text-emerald-500 uppercase">Active</span>
              </div>
              <div className="p-3 rounded-lg bg-zinc-950 border border-zinc-800">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-3 h-3 text-amber-400" />
                  <span className="text-[10px] font-bold text-zinc-300">Quick Response</span>
                </div>
                <p className="text-[9px] text-zinc-500">Corporate security protocols active for all listed locations.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredSpots.map((spot, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "card-enterprise group relative overflow-hidden",
                  spot.premium && !isPremium ? "opacity-50 grayscale pointer-events-none" : ""
                )}
              >
                {spot.premium && (
                  <div className="absolute top-4 right-4 z-10">
                    <Crown className="w-4 h-4 text-amber-500" />
                  </div>
                )}

                <div className="h-40 overflow-hidden">
                  <img 
                    src={spot.image} 
                    alt={spot.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-bold text-zinc-100 group-hover:text-indigo-400 transition-colors">{spot.name}</h4>
                      <div className="flex items-center gap-2 text-xs text-zinc-500 mt-1">
                        <MapPin className="w-3 h-3" />
                        {spot.city}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-zinc-800 px-2 py-1 rounded-lg">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-[10px] font-bold text-zinc-300">{spot.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {spot.features?.map((feature, fidx) => (
                      <span key={fidx} className="px-2 py-0.5 bg-zinc-800 text-[9px] text-zinc-400 rounded-full font-medium uppercase tracking-wider">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-6 border-t border-zinc-800">
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Safety Rating</p>
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3 h-3 text-emerald-500" />
                        <span className="text-xs font-bold text-emerald-500">{spot.safety}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Category</p>
                      <p className="text-xs font-bold text-zinc-300">{spot.type}</p>
                    </div>
                  </div>

                  {spot.premium && !isPremium && (
                    <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-[2px] flex items-center justify-center">
                      <div className="text-center p-6">
                        <Crown className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                        <p className="text-xs font-bold text-white uppercase tracking-widest">Premium Only</p>
                        <p className="text-[10px] text-zinc-400 mt-1">Upgrade to access exclusive business spots.</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex gap-2">
                    <button className="flex-1 py-2 bg-indigo-500 text-zinc-950 rounded-lg text-[10px] font-bold uppercase hover:bg-indigo-400 transition-all">
                      Book Now
                    </button>
                    <button className="px-3 py-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-zinc-100 transition-all">
                      <TrendingUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Premium Perks */}
          {isPremium && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="card-enterprise bg-gradient-to-br from-amber-500/10 to-zinc-900 border-amber-500/30"
            >
              <h3 className="text-xl font-serif font-bold text-amber-500 mb-6 flex items-center gap-2">
                <Crown className="w-6 h-6" />
                Premium Business Perks
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { icon: Clock, title: 'Priority Booking', desc: 'Skip the wait at top business hubs.' },
                  { icon: ShieldCheck, title: 'Elite Security', desc: 'Personalized safety monitoring.' },
                  { icon: CheckCircle2, title: 'VIP Lounges', desc: 'Access to exclusive airport lounges.' },
                ].map((perk, i) => (
                  <div key={i} className="space-y-2">
                    <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center border border-amber-500/30">
                      <perk.icon className="w-5 h-5 text-amber-400" />
                    </div>
                    <h4 className="text-sm font-bold text-zinc-100">{perk.title}</h4>
                    <p className="text-[10px] text-zinc-500 leading-relaxed">{perk.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
