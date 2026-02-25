import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Bike, 
  Bus, 
  Train, 
  Key, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  ChevronRight,
  Star,
  Info,
  Calendar,
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const hireOptions = {
  cars: [
    { id: 1, name: 'Mahindra XUV700', type: 'SUV', price: '₹3,500/day', rating: 4.9, image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=400&h=250', features: ['Automatic', 'Diesel', '7 Seater'] },
    { id: 2, name: 'Honda City', type: 'Sedan', price: '₹2,200/day', rating: 4.8, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=400&h=250', features: ['Manual', 'Petrol', '5 Seater'] },
    { id: 3, name: 'Tata Nexon EV', type: 'Electric', price: '₹2,800/day', rating: 4.7, image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=400&h=250', features: ['Automatic', 'Electric', '5 Seater'] },
  ],
  bikes: [
    { id: 1, name: 'Royal Enfield Classic 350', type: 'Cruiser', price: '₹1,200/day', rating: 4.9, image: 'https://images.unsplash.com/photo-1558981403-c5f91cbba527?auto=format&fit=crop&q=80&w=400&h=250', features: ['350cc', 'Petrol'] },
    { id: 2, name: 'KTM Duke 390', type: 'Sport', price: '₹1,500/day', rating: 4.8, image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=400&h=250', features: ['390cc', 'Petrol'] },
    { id: 3, name: 'Ather 450X', type: 'Electric', price: '₹800/day', rating: 4.7, image: 'https://images.unsplash.com/photo-1620510625142-b45cbb784397?auto=format&fit=crop&q=80&w=400&h=250', features: ['Electric', 'Smart Connect'] },
  ],
  buses: [
    { id: 1, name: 'Volvo 9600', type: 'Luxury Multi-axle', price: '₹45,000/trip', rating: 4.9, image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400&h=250', features: ['AC', 'Sleeper', '45 Seater'] },
    { id: 2, name: 'Scania Metrolink', type: 'Semi-Sleeper', price: '₹38,000/trip', rating: 4.7, image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&q=80&w=400&h=250', features: ['AC', 'Pushback', '40 Seater'] },
  ]
};

const trains = [
  { id: 1, name: 'Shatabdi Express', from: 'Bengaluru', to: 'Mysuru', time: '06:00 AM', duration: '2h 10m', availability: 'Available', price: '₹450', seats: 42 },
  { id: 2, name: 'KSR Bengaluru - Mangaluru Exp', from: 'Bengaluru', to: 'Mangaluru', time: '08:30 PM', duration: '9h 15m', availability: 'Waitlist', price: '₹380', seats: 0 },
  { id: 3, name: 'Hampi Express', from: 'Bengaluru', to: 'Hospet (Hampi)', time: '10:00 PM', duration: '8h 30m', availability: 'Fast Filling', price: '₹420', seats: 8 },
  { id: 4, name: 'Mysuru Express', from: 'Mysuru', to: 'Bengaluru', time: '02:00 PM', duration: '2h 30m', availability: 'Available', price: '₹150', seats: 124 },
  { id: 5, name: 'Rani Chennamma Exp', from: 'Bengaluru', to: 'Hubballi', time: '09:15 PM', duration: '7h 45m', availability: 'Waitlist', price: '₹550', seats: 0 },
];

export default function TransportHub() {
  const [activeTab, setActiveTab] = useState<'hire' | 'trains'>('hire');
  const [hireType, setHireType] = useState<'cars' | 'bikes' | 'buses'>('cars');
  const [bookingStep, setBookingStep] = useState<number>(0);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [bookingData, setBookingData] = useState({
    pickup: '',
    dropoff: '',
    contact: '',
    date: '',
    duration: '1 Day'
  });

  const handleHire = (vehicle: any) => {
    setSelectedVehicle(vehicle);
    setBookingStep(1);
    setBookingData({
      pickup: '',
      dropoff: '',
      contact: '',
      date: '',
      duration: '1 Day'
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20">
      {/* Header */}
      <div className="card-enterprise bg-gradient-to-br from-cyan-500/10 via-zinc-900 to-zinc-900 border-cyan-500/20 p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-2xl flex items-center justify-center border border-cyan-500/30">
              <Key className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold tracking-tight text-white">Transport Hub</h2>
              <p className="text-zinc-400 text-sm">Hire vehicles or check train availability for your Karnataka trip.</p>
            </div>
          </div>
          
          <div className="flex bg-zinc-950 p-1 rounded-xl border border-zinc-800">
            <button 
              onClick={() => setActiveTab('hire')}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === 'hire' ? "bg-cyan-500 text-zinc-950 shadow-lg" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              Hire Vehicle
            </button>
            <button 
              onClick={() => setActiveTab('trains')}
              className={cn(
                "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
                activeTab === 'trains' ? "bg-cyan-500 text-zinc-950 shadow-lg" : "text-zinc-500 hover:text-zinc-300"
              )}
            >
              Train Systems
            </button>
          </div>
        </div>
      </div>

      {activeTab === 'hire' ? (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Hire Controls */}
          <div className="lg:col-span-1 space-y-4">
            <div className="card-enterprise p-4 space-y-2">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-4">Vehicle Type</p>
              <button 
                onClick={() => setHireType('cars')}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                  hireType === 'cars' ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-zinc-500 hover:bg-zinc-800"
                )}
              >
                <Car className="w-4 h-4" />
                <span className="text-sm font-bold">Cars</span>
              </button>
              <button 
                onClick={() => setHireType('bikes')}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                  hireType === 'bikes' ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-zinc-500 hover:bg-zinc-800"
                )}
              >
                <Bike className="w-4 h-4" />
                <span className="text-sm font-bold">Bikes</span>
              </button>
              <button 
                onClick={() => setHireType('buses')}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                  hireType === 'buses' ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20" : "text-zinc-500 hover:bg-zinc-800"
                )}
              >
                <Bus className="w-4 h-4" />
                <span className="text-sm font-bold">Buses</span>
              </button>
            </div>

            <div className="card-enterprise p-6 bg-gradient-to-br from-emerald-500/10 to-zinc-900 border-emerald-500/20">
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h4 className="text-sm font-bold uppercase tracking-wider text-white">Safe Hire Guarantee</h4>
              </div>
              <p className="text-[10px] text-zinc-400 leading-relaxed">
                All vehicles are GPS tracked and sanitized. 24/7 roadside assistance included in all rentals.
              </p>
            </div>
          </div>

          {/* Hire Listings */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {hireOptions[hireType].map((vehicle) => (
                <motion.div 
                  key={vehicle.id}
                  layoutId={`vehicle-${vehicle.id}`}
                  className="card-enterprise group overflow-hidden flex flex-col"
                >
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={vehicle.image} 
                      alt={vehicle.name} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-zinc-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-700 flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-[10px] font-bold text-white">{vehicle.rating}</span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-lg font-bold text-white">{vehicle.name}</h3>
                        <p className="text-xs text-zinc-500">{vehicle.type}</p>
                      </div>
                      <p className="text-lg font-bold text-cyan-400">{vehicle.price}</p>
                    </div>
                    <div className="flex flex-wrap gap-2 my-4">
                      {vehicle.features.map((feature, i) => (
                        <span key={i} className="px-2 py-0.5 bg-zinc-800 text-[9px] text-zinc-400 rounded-full uppercase tracking-wider font-medium">
                          {feature}
                        </span>
                      ))}
                    </div>
                    <button 
                      onClick={() => handleHire(vehicle)}
                      className="mt-auto w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-xl transition-all uppercase text-xs tracking-widest"
                    >
                      Hire Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="card-enterprise p-0 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-900/50 border-b border-zinc-800">
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Train Name</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Route</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Departure</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Duration</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Status</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Price</th>
                  <th className="p-6 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {trains.map((train) => (
                  <tr key={train.id} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="p-6">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-indigo-500/10 rounded-lg flex items-center justify-center">
                          <Train className="w-4 h-4 text-indigo-400" />
                        </div>
                        <span className="text-sm font-bold text-white">{train.name}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-xs text-zinc-400">
                        <span>{train.from}</span>
                        <ChevronRight className="w-3 h-3 text-zinc-600" />
                        <span>{train.to}</span>
                      </div>
                    </td>
                    <td className="p-6 text-sm text-zinc-300">{train.time}</td>
                    <td className="p-6 text-sm text-zinc-500">{train.duration}</td>
                    <td className="p-6">
                      <div className="flex flex-col gap-1">
                        <span className={cn(
                          "px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider w-fit",
                          train.availability === 'Available' ? "bg-emerald-500/10 text-emerald-500" : 
                          train.availability === 'Fast Filling' ? "bg-blue-500/10 text-blue-500" :
                          "bg-amber-500/10 text-amber-500"
                        )}>
                          {train.availability}
                        </span>
                        {train.seats > 0 && (
                          <span className="text-[10px] text-zinc-500 font-medium ml-1">
                            {train.seats} seats left
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-6 text-sm font-bold text-white">{train.price}</td>
                    <td className="p-6">
                      <button className={cn(
                        "px-4 py-2 rounded-lg text-[10px] font-bold uppercase transition-all whitespace-nowrap",
                        train.availability === 'Waitlist' 
                          ? "bg-amber-500/10 text-amber-500 border border-amber-500/20 hover:bg-amber-500/20" 
                          : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
                      )}>
                        {train.availability === 'Waitlist' ? 'Join Waitlist' : 'Book'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-enterprise p-6 bg-zinc-900/50 border-zinc-800">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Info className="w-4 h-4 text-cyan-400" />
                Live Tracking
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Check real-time status of trains across Karnataka using our integrated NTES feed.
              </p>
            </div>
            <div className="card-enterprise p-6 bg-zinc-900/50 border-zinc-800">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Safety Protocols
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Railway police assistance available at all major stations: Bengaluru, Mysuru, Hubballi.
              </p>
            </div>
            <div className="card-enterprise p-6 bg-zinc-900/50 border-zinc-800">
              <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                Tatkal Booking
              </h4>
              <p className="text-xs text-zinc-500 leading-relaxed">
                Last-minute emergency booking support for business travelers.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Booking Modal Overlay */}
      <AnimatePresence>
        {bookingStep > 0 && selectedVehicle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-zinc-800 rounded-[2rem] w-full max-w-xl overflow-hidden shadow-2xl"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-serif font-bold text-white">Hire Confirmation</h3>
                  <button 
                    onClick={() => setBookingStep(0)}
                    className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 hover:text-white transition-all"
                  >
                    ✕
                  </button>
                </div>

                {bookingStep === 1 ? (
                  <div className="space-y-6">
                    <div className="flex items-center gap-6 p-4 bg-zinc-950 rounded-2xl border border-zinc-800">
                      <img 
                        src={selectedVehicle.image} 
                        alt={selectedVehicle.name} 
                        className="w-24 h-24 object-cover rounded-xl"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-white">{selectedVehicle.name}</h4>
                        <p className="text-sm text-zinc-500">{selectedVehicle.type}</p>
                        <p className="text-lg font-bold text-cyan-400 mt-1">{selectedVehicle.price}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Hire Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <input 
                            type="date" 
                            value={bookingData.date}
                            onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-cyan-500" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Duration</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <select 
                            value={bookingData.duration}
                            onChange={(e) => setBookingData({ ...bookingData, duration: e.target.value })}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-cyan-500 appearance-none"
                          >
                            <option>1 Day</option>
                            <option>3 Days</option>
                            <option>1 Week</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-4">
                      <ShieldCheck className="w-6 h-6 text-emerald-400" />
                      <p className="text-xs text-zinc-400">Insurance and 24/7 support included in this booking.</p>
                    </div>

                    <button 
                      onClick={() => setBookingStep(2)}
                      className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-2xl transition-all uppercase text-sm tracking-widest flex items-center justify-center gap-2"
                    >
                      Next: Location Details
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                ) : bookingStep === 2 ? (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Pickup Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <input 
                            type="text" 
                            placeholder="Enter pickup point"
                            value={bookingData.pickup}
                            onChange={(e) => setBookingData({ ...bookingData, pickup: e.target.value })}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-cyan-500" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Dropoff Location</label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <input 
                            type="text" 
                            placeholder="Enter dropoff point"
                            value={bookingData.dropoff}
                            onChange={(e) => setBookingData({ ...bookingData, dropoff: e.target.value })}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-cyan-500" 
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Contact Number</label>
                        <div className="relative">
                          <Info className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                          <input 
                            type="tel" 
                            placeholder="+91 00000 00000"
                            value={bookingData.contact}
                            onChange={(e) => setBookingData({ ...bookingData, contact: e.target.value })}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-cyan-500" 
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <button 
                        onClick={() => setBookingStep(1)}
                        className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-2xl transition-all uppercase text-sm tracking-widest"
                      >
                        Back
                      </button>
                      <button 
                        onClick={() => setBookingStep(3)}
                        disabled={!bookingData.pickup || !bookingData.dropoff || !bookingData.contact}
                        className="flex-[2] py-4 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-2xl transition-all uppercase text-sm tracking-widest flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        Proceed to Payment
                        <CreditCard className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ) : bookingStep === 3 ? (
                  <div className="text-center py-8 space-y-6">
                    <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 text-left space-y-4">
                      <h4 className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Booking Summary</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Vehicle</span>
                          <span className="text-xs font-bold text-white">{selectedVehicle.name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Pickup</span>
                          <span className="text-xs font-bold text-white">{bookingData.pickup}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Dropoff</span>
                          <span className="text-xs font-bold text-white">{bookingData.dropoff}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Contact</span>
                          <span className="text-xs font-bold text-white">{bookingData.contact}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Hire Date</span>
                          <span className="text-xs font-bold text-white">{bookingData.date || 'Not selected'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-xs text-zinc-500">Duration</span>
                          <span className="text-xs font-bold text-white">{bookingData.duration}</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <p className="text-sm text-zinc-400">Total Amount: <span className="text-cyan-400 font-bold text-lg">{selectedVehicle.price}</span></p>
                      <div className="flex gap-4">
                        <button 
                          onClick={() => setBookingStep(2)}
                          className="flex-1 py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-2xl transition-all uppercase text-sm tracking-widest"
                        >
                          Back
                        </button>
                        <button 
                          onClick={() => setBookingStep(4)}
                          className="flex-[2] py-4 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-2xl transition-all uppercase text-sm tracking-widest"
                        >
                          Pay Now
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 space-y-6">
                    <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                      <CheckCircle2 className="w-10 h-10 text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold text-white">Booking Successful!</h4>
                      <p className="text-zinc-500 mt-2">Your vehicle hire has been confirmed. Details sent to your email.</p>
                    </div>
                    <div className="p-6 bg-zinc-950 rounded-2xl border border-zinc-800 text-left">
                      <div className="flex justify-between mb-2">
                        <span className="text-xs text-zinc-500">Booking ID</span>
                        <span className="text-xs font-bold text-white">#RENT-49201</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-zinc-500">Vehicle</span>
                        <span className="text-xs font-bold text-white">{selectedVehicle.name}</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setBookingStep(0)}
                      className="w-full py-4 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-2xl transition-all uppercase text-sm tracking-widest"
                    >
                      Close
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
