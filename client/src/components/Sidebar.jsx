import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Users, Zap, Target, Instagram, CheckCircle2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import InstagramLogin from './InstagramLogin';
import api from '../api/axios';

const Sidebar = () => {
    const location = useLocation();
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [instagramConnected, setInstagramConnected] = useState(false);

    useEffect(() => {
        api.get('/instagram/status').then(res => setInstagramConnected(res.data.isLoggedIn));
    }, []);

    const links = [
        { name: 'Dashboard', path: '/', icon: LayoutDashboard },
        { name: 'Brand Input', path: '/brand', icon: Target },
        { name: 'Targeting', path: '/targeting', icon: Users },
        { name: 'Outreach', path: '/outreach', icon: Zap },
    ];

    return (
        <div className="w-72 bg-black/40 backdrop-blur-xl border-r border-white/5 flex flex-col h-screen fixed left-0 top-0 z-50">
            <div className="p-8 pb-4">
                <div className="flex items-center space-x-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
                        <Zap size={18} className="text-white" />
                    </div>
                    <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent tracking-tight">
                        BrandIntel
                    </span>
                </div>
                <div className="pl-11 text-[10px] text-purple-400 font-mono tracking-widest uppercase opacity-80">AI Outreach OS</div>
            </div>

            <nav className="flex-1 px-4 space-y-1 mt-6">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="relative group block"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-transparent border-l-2 border-purple-500 rounded-r-lg"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                />
                            )}
                            <div className={clsx(
                                "relative flex items-center space-x-3 px-4 py-3.5 transition-colors",
                                isActive ? "text-purple-100" : "text-gray-400 group-hover:text-white"
                            )}>
                                <Icon size={20} className={clsx(isActive ? "text-purple-400" : "text-gray-500 group-hover:text-gray-300")} />
                                <span className="font-medium tracking-wide text-sm">{link.name}</span>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-white/5">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsLoginOpen(true)}
                    className={clsx(
                        "w-full flex items-center justify-center space-x-2 p-3 rounded-xl border transition-all duration-300",
                        instagramConnected
                            ? "bg-green-500/10 border-green-500/30 text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.1)]"
                            : "bg-gradient-to-r from-pink-600 to-purple-600 border-transparent text-white shadow-lg hover:shadow-pink-500/20"
                    )}
                >
                    {instagramConnected ? <CheckCircle2 size={16} /> : <Instagram size={18} />}
                    <span className="text-xs font-bold tracking-wide">
                        {instagramConnected ? 'SYSTEM ACTIVE' : 'CONNECT INSTAGRAM'}
                    </span>
                </motion.button>
            </div>

            <InstagramLogin
                isOpen={isLoginOpen}
                onClose={() => setIsLoginOpen(false)}
                onLoginSuccess={() => setInstagramConnected(true)}
            />
        </div>
    );
};

export default Sidebar;
