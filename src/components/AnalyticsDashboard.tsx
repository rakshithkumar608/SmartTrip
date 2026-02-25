import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  TrendingUp, 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  Navigation,
  Activity,
  Zap,
  Users,
  Bell,
  MessageSquare,
  ArrowRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const stats = [
  { label: 'Total Trips', value: '1,284', icon: Navigation, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  { label: 'Active Alerts', value: '12', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  { label: 'Safety Score', value: '94.2', icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  { label: 'Avg Speed', value: '62 km/h', icon: Zap, color: 'text-purple-400', bg: 'bg-purple-400/10' },
];

const safetyData = [
  { time: '00:00', score: 98 },
  { time: '04:00', score: 95 },
  { time: '08:00', score: 88 },
  { time: '12:00', score: 92 },
  { time: '16:00', score: 90 },
  { time: '20:00', score: 85 },
  { time: '23:59', score: 94 },
];

const districtRiskData = [
  { name: 'Bengaluru', risk: 45 },
  { name: 'Mysuru', risk: 20 },
  { name: 'Mangaluru', risk: 30 },
  { name: 'Hubballi', risk: 35 },
  { name: 'Hampi', risk: 25 },
  { name: 'Gokarna', risk: 85 },
];

const recentAlerts = [
  { id: 1, type: 'Traffic', location: 'Silk Board, Bengaluru', time: '2 mins ago', severity: 'High' },
  { id: 2, type: 'Weather', location: 'Agumbe Ghats', time: '15 mins ago', severity: 'Moderate' },
  { id: 3, type: 'Safety', location: 'Gokarna Main Beach', time: '1 hour ago', severity: 'Low' },
];

const liveFeed = [
  { id: 1, user: 'Rahul S.', action: 'Started trip', from: 'Bengaluru', to: 'Mysuru', time: 'Just now' },
  { id: 2, user: 'Priya M.', action: 'Reached destination', location: 'Hampi', time: '1 min ago' },
  { id: 3, user: 'John D.', action: 'Reported traffic', location: 'Hubballi Bypass', time: '3 mins ago' },
  { id: 4, user: 'Ananya K.', action: 'Updated safety status', location: 'Coorg', time: '5 mins ago' },
];

export default function AnalyticsDashboard() {
  const [notifications, setNotifications] = React.useState([
    { id: 1, title: 'System Update', message: 'New safety protocols deployed for night travel.', time: '10:30 AM', read: false },
    { id: 2, title: 'Weather Alert', message: 'Heavy rain expected in Western Ghats regions.', time: '09:15 AM', read: true },
  ]);

  const [feed, setFeed] = React.useState(liveFeed);

  React.useEffect(() => {
    const feedInterval = setInterval(() => {
      const users = ['Amit R.', 'Sneha V.', 'Karthik P.', 'Meera G.', 'Vikram S.'];
      const actions = ['Started trip', 'Reached destination', 'Reported traffic', 'Updated safety status'];
      const locations = ['Mysuru', 'Hampi', 'Coorg', 'Gokarna', 'Chikmagalur', 'Udupi'];
      
      const newUser = users[Math.floor(Math.random() * users.length)];
      const newAction = actions[Math.floor(Math.random() * actions.length)];
      const newLocation = locations[Math.floor(Math.random() * locations.length)];
      
      const newItem = {
        id: Date.now(),
        user: newUser,
        action: newAction,
        location: newLocation,
        time: 'Just now'
      };

      setFeed(prev => [newItem, ...prev.slice(0, 3)]);
    }, 5000);

    const notifInterval = setInterval(() => {
      const titles = ['Traffic Alert', 'Safety Notice', 'Weather Update', 'Route Change'];
      const messages = [
        'Congestion reported on NH48 near Tumakuru.',
        'New police patrol active in Gokarna area.',
        'High winds detected near Agumbe.',
        'Optimized route suggested for Bengaluru-Mysuru.'
      ];
      
      const newNotif = {
        id: Date.now(),
        title: titles[Math.floor(Math.random() * titles.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false
      };

      setNotifications(prev => [newNotif, ...prev.slice(0, 2)]);
    }, 12000);

    return () => {
      clearInterval(feedInterval);
      clearInterval(notifInterval);
    };
  }, []);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-white mb-2">Travel Analytics</h1>
          <p className="text-zinc-400">Real-time safety and travel intelligence across Karnataka</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">System Live</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-all group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <p className="text-sm text-zinc-500 font-medium">{stat.label}</p>
            <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Safety Trend */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              Safety Score Trend
            </h3>
            <select className="bg-zinc-950 border border-zinc-800 text-xs text-zinc-400 rounded-lg px-3 py-1.5 outline-none focus:border-cyan-500">
              <option>Last 24 Hours</option>
              <option>Last 7 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={safetyData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="time" 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#22d3ee' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#22d3ee" 
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* District Risk Bar Chart */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-purple-400" />
              District Risk Index
            </h3>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtRiskData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#71717a" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                />
                <Bar dataKey="risk" radius={[4, 4, 0, 0]}>
                  {districtRiskData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.risk > 70 ? '#ef4444' : entry.risk > 40 ? '#f59e0b' : '#10b981'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Alerts & Safety Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-400" />
            Recent Safety Alerts
          </h3>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 bg-zinc-950 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    alert.severity === 'High' ? 'bg-red-500/10 text-red-500' :
                    alert.severity === 'Moderate' ? 'bg-amber-500/10 text-amber-500' :
                    'bg-blue-500/10 text-blue-500'
                  }`}>
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{alert.type}: {alert.location}</h4>
                    <p className="text-xs text-zinc-500">{alert.time}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  alert.severity === 'High' ? 'bg-red-500/20 text-red-500' :
                  alert.severity === 'Moderate' ? 'bg-amber-500/20 text-amber-500' :
                  'bg-blue-500/20 text-blue-500'
                }`}>
                  {alert.severity}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 p-6 rounded-2xl">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            Safety Tip of the Day
          </h3>
          <p className="text-zinc-300 text-sm leading-relaxed mb-6">
            When traveling to coastal areas like Gokarna during the monsoon, always check for high tide warnings and avoid isolated stretches after sunset.
          </p>
          <button className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-zinc-950 font-bold rounded-xl transition-all flex items-center justify-center gap-2">
            View Safety Guide
            <Navigation className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Real-time Live Feed & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Live Feed */}
        <div className="lg:col-span-2 bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              Real-time Activity Feed
            </h3>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Live Updates</span>
            </div>
          </div>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {feed.map((item) => (
                <motion.div 
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center justify-between p-4 bg-zinc-950/50 border border-zinc-800/50 rounded-xl"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-xs font-bold text-zinc-400">
                      {item.user.split(' ')[0][0]}
                    </div>
                    <div>
                      <p className="text-sm text-zinc-100">
                        <span className="font-bold">{item.user}</span> {item.action} 
                        {item.from && <span className="text-zinc-500"> from <span className="text-zinc-300">{item.from}</span> to <span className="text-zinc-300">{item.to}</span></span>}
                        {item.location && <span className="text-zinc-500"> at <span className="text-zinc-300">{item.location}</span></span>}
                      </p>
                      <p className="text-[10px] text-zinc-500 mt-0.5">{item.time}</p>
                    </div>
                  </div>
                  <button className="p-2 text-zinc-500 hover:text-cyan-400 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-indigo-400" />
              Notifications
            </h3>
            {notifications.filter(n => !n.read).length > 0 && (
              <span className="px-2 py-0.5 bg-indigo-500 text-zinc-950 text-[10px] font-bold rounded-full">
                {notifications.filter(n => !n.read).length} New
              </span>
            )}
          </div>
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {notifications.map((notif) => (
                <motion.div 
                  key={notif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className={cn(
                    "p-4 rounded-xl border transition-all",
                    notif.read ? "bg-zinc-950/30 border-zinc-800/50 opacity-60" : "bg-indigo-500/5 border-indigo-500/20"
                  )}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className={cn(
                      "text-xs font-bold uppercase tracking-wider",
                      notif.read ? "text-zinc-500" : "text-indigo-400"
                    )}>{notif.title}</h4>
                    <span className="text-[9px] text-zinc-600 font-medium">{notif.time}</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">{notif.message}</p>
                  {!notif.read && (
                    <button 
                      onClick={() => setNotifications(prev => prev.map(n => n.id === notif.id ? { ...n, read: true } : n))}
                      className="mt-3 text-[10px] font-bold text-indigo-400 uppercase tracking-widest hover:text-indigo-300"
                    >
                      Mark as read
                    </button>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <button className="w-full mt-6 py-3 border border-zinc-800 text-zinc-500 text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-zinc-800 transition-all">
            View All Notifications
          </button>
        </div>
      </div>
    </div>
  );
}
