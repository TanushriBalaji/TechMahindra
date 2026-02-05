import React, { useEffect, useState } from 'react';
import { BarChart3, TrendingUp, Users, Activity, ExternalLink, Target } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import api from '../api/axios';

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1 }
    }
};

const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
};

const StatCard = ({ title, value, sub, icon: Icon, color, delay }) => (
    <motion.div
        variants={item}
        className="glass-card rounded-2xl p-6 relative overflow-hidden group"
    >
        <div className={`absolute top-0 right-0 p-24 opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity duration-500 ${color.replace('text-', 'bg-')}`}></div>

        <div className="flex justify-between items-start relative z-10">
            <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">{title}</p>
                <h3 className="text-3xl font-bold mt-2 text-white neon-text">{value}</h3>
            </div>
            <div className={`p-3 rounded-xl bg-white/5 border border-white/10 ${color}`}>
                <Icon size={24} />
            </div>
        </div>

        <div className="mt-4 flex items-center text-xs text-gray-400">
            <span className="text-green-400 font-bold flex items-center mr-2 bg-green-500/10 px-2 py-0.5 rounded-full border border-green-500/20">
                <TrendingUp size={10} className="mr-1" /> {sub}
            </span>
            <span>vs last week</span>
        </div>
    </motion.div>
);

const Dashboard = () => {
    const [brand, setBrand] = useState(null);
    const data = [
        { name: 'Mon', active: 4000 },
        { name: 'Tue', active: 3000 },
        { name: 'Wed', active: 2000 },
        { name: 'Thu', active: 2780 },
        { name: 'Fri', active: 1890 },
        { name: 'Sat', active: 2390 },
        { name: 'Sun', active: 3490 },
    ];

    useEffect(() => {
        api.get('/brand').then(res => setBrand(res.data));
    }, []);

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-white/5 pb-8">
                <div>
                    <motion.h2
                        className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
                    >
                        Command Center
                    </motion.h2>
                    <p className="text-gray-400 mt-2 flex items-center">
                        System operational for <span className="text-white font-semibold mx-2 px-2 py-0.5 bg-white/5 rounded border border-white/10">{brand?.name || 'Loading...'}</span>
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse ml-2"></span>
                    </p>
                </div>
                <div className="flex space-x-3">
                    <button
                        onClick={() => alert("Generating PDF Report... (Mock Download)")}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors"
                    >
                        Export Report
                    </button>
                    <button
                        onClick={() => window.location.href = '/brand'}
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium shadow-lg shadow-purple-500/20 transition-all"
                    >
                        New Campaign
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                    title="Total Reach"
                    value="12.4k"
                    sub="+12%"
                    icon={Users}
                    color="text-blue-400"
                />
                <StatCard
                    title="Engagement Rate"
                    value="8.2%"
                    sub="+5.4%"
                    icon={Activity}
                    color="text-purple-400"
                />
                <StatCard
                    title="Active Prospects"
                    value="843"
                    sub="+22%"
                    icon={Target}
                    color="text-pink-400"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Chart Section */}
                <motion.div variants={item} className="glass-panel p-6 rounded-2xl relative">
                    <h3 className="text-lg font-bold mb-6">Activity Volume</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data}>
                                <defs>
                                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '8px' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="active" radius={[4, 4, 0, 0]}>
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#8b5cf6' : '#ec4899'} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Status Section */}
                <motion.div variants={item} className="glass-panel p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-lg font-bold">System Diagnostics</h3>
                        <div className="text-xs font-mono text-green-400">ALL SYSTEMS GO</div>
                    </div>

                    <div className="space-y-4">
                        {['Instagram API Link', 'Consent Engine', 'Mock Data Generator', 'Video Render Core'].map((sys, i) => (
                            <div key={i} className="flex justify-between items-center p-3 bg-black/20 rounded-lg border border-white/5">
                                <span className="text-sm text-gray-300">{sys}</span>
                                <div className="flex items-center space-x-2">
                                    <div className="w-16 h-1 bg-gray-700 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: "100%" }}
                                            transition={{ delay: 0.5 + (i * 0.2), duration: 1 }}
                                            className="h-full bg-green-500"
                                        ></motion.div>
                                    </div>
                                    <span className="text-xs text-gray-500 font-mono">OK</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};

// Target icon import fix if needed, assuming Lucide supports it

export default Dashboard;
