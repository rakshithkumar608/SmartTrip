import React from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Star, 
  Camera, 
  Compass, 
  Sparkles,
  ArrowUpRight,
  Heart,
  Globe,
  Navigation
} from 'lucide-react';

import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const destinations = [
  {
    id: 1,
    name: 'Hampi',
    category: 'Heritage',
    image: 'https://picsum.photos/seed/hampi/800/600',
    rating: 4.9,
    description: 'A UNESCO World Heritage site, Hampi is an open-air museum of the Vijayanagara Empire.',
    tags: ['History', 'Architecture', 'Ruins'],
    color: 'from-amber-500/20'
  },
  {
    id: 2,
    name: 'Coorg',
    category: 'Nature',
    image: 'https://picsum.photos/seed/coorg/800/600',
    rating: 4.8,
    description: 'Known as the Scotland of India, Coorg is famous for its coffee plantations and misty hills.',
    tags: ['Coffee', 'Trekking', 'Mist'],
    color: 'from-emerald-500/20'
  },
  {
    id: 3,
    name: 'Gokarna',
    category: 'Beaches',
    image: 'https://picsum.photos/seed/gokarna/800/600',
    rating: 4.7,
    description: 'Pristine beaches and sacred temples make Gokarna a perfect blend of spirituality and relaxation.',
    tags: ['Beach', 'Sunset', 'Yoga'],
    color: 'from-cyan-500/20'
  },
  {
    id: 4,
    name: 'Mysuru',
    category: 'Heritage',
    image: 'https://picsum.photos/seed/mysore/800/600',
    rating: 4.9,
    description: 'The cultural capital of Karnataka, famous for the magnificent Mysore Palace and Dasara festival.',
    tags: ['Palace', 'Culture', 'Silk'],
    color: 'from-indigo-500/20'
  },
  {
    id: 5,
    name: 'Jog Falls',
    category: 'Waterfalls',
    image: 'https://images.unsplash.com/photo-1580502304784-8985b779ed60?auto=format&fit=crop&q=80&w=800&h=600',
    rating: 4.6,
    description: 'One of the highest plunge waterfalls in India, offering a breathtaking sight during monsoon.',
    tags: ['Nature', 'Monsoon', 'Power'],
    color: 'from-blue-500/20'
  },
  {
    id: 6,
    name: 'Bengaluru',
    category: 'Urban',
    image: 'https://picsum.photos/seed/bangalore/800/600',
    rating: 4.5,
    description: 'The Silicon Valley of India, known for its vibrant nightlife, parks, and tech innovation.',
    tags: ['Tech', 'Nightlife', 'Parks'],
    color: 'from-violet-500/20'
  }
];

export default function TravelDashboard() {
  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-20">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[400px] rounded-[3rem] overflow-hidden border border-zinc-800 shadow-2xl"
      >
        <img 
          src="https://picsum.photos/seed/karnataka/1920/1080" 
          alt="Karnataka Tourism" 
          className="w-full h-full object-cover opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent flex items-end p-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-[10px] font-bold uppercase tracking-widest mb-6">
              <Sparkles className="w-3 h-3" /> Featured Experience
            </div>
            <h2 className="text-5xl font-serif font-bold mb-4">Discover the Soul of Karnataka</h2>
            <p className="text-zinc-400 text-lg leading-relaxed">
              From the ancient ruins of Hampi to the tech-driven streets of Bengaluru, explore a land where history meets the future.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Destinations', value: '50+', icon: MapPin },
          { label: 'Heritage Sites', value: '3 UNESCO', icon: Globe },
          { label: 'Annual Visitors', value: '2.5M+', icon: Navigation },
          { label: 'Safety Score', value: '9.8/10', icon: ShieldCheck }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card-enterprise flex items-center gap-4"
          >
            <div className="p-3 rounded-2xl bg-zinc-800/50 text-cyan-400">
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-serif font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bento Grid Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {destinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "group relative rounded-[2.5rem] overflow-hidden border border-zinc-800 bg-zinc-900 transition-all hover:border-zinc-700 shadow-xl",
              i === 0 && "lg:col-span-2 lg:row-span-1"
            )}
          >
            <div className="aspect-[16/10] overflow-hidden relative">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className={cn("absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80", dest.color)} />
              
              <div className="absolute top-6 right-6 flex gap-2">
                <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="absolute bottom-6 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white uppercase tracking-widest">
                    {dest.category}
                  </span>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-400 text-[10px] font-bold">
                    <Star className="w-3 h-3 fill-amber-400" /> {dest.rating}
                  </div>
                </div>
                <h3 className="text-3xl font-serif font-bold text-white mb-2">{dest.name}</h3>
              </div>
            </div>
            
            <div className="p-8 space-y-4">
              <p className="text-zinc-400 text-sm leading-relaxed">
                {dest.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {dest.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                    #{tag}
                  </span>
                ))}
              </div>
              <button className="w-full py-4 bg-zinc-800 border border-zinc-700 rounded-2xl font-bold text-sm hover:bg-zinc-700 transition-all flex items-center justify-center gap-2">
                View Details <Camera className="w-4 h-4 text-cyan-400" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ShieldCheck({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
  );
}
