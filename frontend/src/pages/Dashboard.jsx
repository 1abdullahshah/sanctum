import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Activity, Cpu, Zap, ShieldCheck, Globe, Sparkles, Bot } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, subtext, icon: Icon }) => (
    <motion.div
        whileHover={{ y: -2 }}
        className="bg-notion-card border border-notion-border p-5 rounded-xl relative overflow-hidden group transition-all hover:shadow-lg"
    >
        <div className="flex justify-between items-start mb-4">
            <div className="p-2 rounded-lg bg-notion-bg border border-notion-border text-notion-muted group-hover:text-notion-purple transition-colors">
                <Icon size={20} />
            </div>
            {title === "Security Score" && (
                <span className="bg-green-500/10 text-green-400 text-xs px-2 py-1 rounded-full font-medium">Optimal</span>
            )}
        </div>

        <div>
            <h3 className="text-notion-muted text-sm font-medium mb-1">{title}</h3>
            <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-notion-text">{value}</p>
                <p className="text-xs text-notion-muted">{subtext}</p>
            </div>
        </div>
    </motion.div>
);

const AICharacter = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-notion-purple to-notion-blue p-[1px] rounded-2xl mb-8"
    >
        <div className="bg-notion-card rounded-2xl p-6 flex items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-notion-purple/10 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 w-16 h-16 bg-notion-bg rounded-xl flex items-center justify-center border border-notion-border shadow-xl">
                <Bot size={32} className="text-notion-purple" />
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-notion-bg"
                ></motion.div>
            </div>

            <div className="relative z-10">
                <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                    Sanctum AI <Sparkles size={16} className="text-yellow-400" />
                </h2>
                <p className="text-notion-muted text-sm">System is running at peak efficiency. No active threats detected.</p>
            </div>

            <button className="ml-auto relative z-10 bg-notion-text text-notion-bg px-4 py-2 rounded-lg font-semibold text-sm hover:bg-gray-200 transition-colors">
                Run Diagnostics
            </button>
        </div>
    </motion.div>
);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch('http://localhost:8000/api/system-stats');
                const data = await res.json();
                setStats(data);

                setHistory(prev => {
                    const newHistory = [...prev, { time: new Date().toLocaleTimeString(), cpu: data.cpu.usage, net: (data.network.bytes_recv / 1024).toFixed(0) }];
                    if (newHistory.length > 20) newHistory.shift();
                    return newHistory;
                });
            } catch (e) {
                console.error("Failed to fetch stats");
            }
        };

        const interval = setInterval(fetchStats, 2000);
        return () => clearInterval(interval);
    }, []);

    if (!stats) return <div className="text-notion-muted p-10 flex items-center gap-2"><div className="w-4 h-4 border-2 border-notion-muted border-t-transparent rounded-full animate-spin"></div> Initializing...</div>;

    return (
        <div className="space-y-6">
            <AICharacter />

            {/* Top Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard
                    title="Security Score"
                    value="98%"
                    subtext="System Secure"
                    icon={ShieldCheck}
                />
                <StatCard
                    title="CPU Load"
                    value={`${stats.cpu.usage}%`}
                    subtext={`${stats.cpu.count} Cores`}
                    icon={Cpu}
                />
                <StatCard
                    title="Memory"
                    value={`${stats.memory.percent}%`}
                    subtext={`${stats.memory.used_gb}GB Used`}
                    icon={Zap}
                />
                <StatCard
                    title="Network"
                    value={`${(stats.network.bytes_recv / 1024 / 1024).toFixed(1)} MB`}
                    subtext="Received"
                    icon={Activity}
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Graph */}
                <div className="lg:col-span-2 bg-notion-card border border-notion-border p-6 rounded-xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-semibold text-notion-text flex items-center gap-2">
                            <Activity size={16} className="text-notion-purple" />
                            System Activity
                        </h3>
                    </div>

                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={history}>
                                <defs>
                                    <linearGradient id="colorCpu" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#a855f7" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#2f2f2f" vertical={false} />
                                <XAxis dataKey="time" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                                <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#202020', borderColor: '#2f2f2f', color: '#fff', borderRadius: '8px' }}
                                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                                />
                                <Area type="monotone" dataKey="cpu" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#colorCpu)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Threat Map Placeholder */}
                <div className="bg-notion-card border border-notion-border p-6 rounded-xl flex flex-col">
                    <h3 className="text-sm font-semibold text-notion-text mb-4 flex items-center gap-2">
                        <Globe size={16} className="text-notion-blue" />
                        Global Threat Map
                    </h3>
                    <div className="flex-1 rounded-lg bg-notion-bg border border-notion-border relative overflow-hidden flex items-center justify-center group">
                        <div className="text-center">
                            <Globe size={48} className="text-notion-muted mx-auto mb-2 group-hover:text-notion-blue transition-colors duration-500" />
                            <p className="text-xs text-notion-muted">Scanning Nodes...</p>
                            <div className="flex justify-center gap-1 mt-2">
                                <span className="w-1 h-1 bg-green-500 rounded-full animate-ping"></span>
                                <span className="w-1 h-1 bg-green-500 rounded-full animate-ping delay-75"></span>
                                <span className="w-1 h-1 bg-green-500 rounded-full animate-ping delay-150"></span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
