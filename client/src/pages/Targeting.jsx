import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { ShieldCheck, Info, User, ExternalLink, Search } from 'lucide-react';
import { Loading } from '../components/Loading';
import { motion, AnimatePresence } from 'framer-motion';

const Targeting = () => {
    const [targets, setTargets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mode, setMode] = useState('mock'); // 'mock' or 'live'
    const [searching, setSearching] = useState(false);
    const [error, setError] = useState(null);
    const [brandSuggestions, setBrandSuggestions] = useState([]);

    useEffect(() => {
        api.get('/brand').then(res => {
            if (res.data.analysis?.hashtags) {
                setBrandSuggestions(res.data.analysis.hashtags);
                setHashtag(res.data.analysis.hashtags[0]);
            }
        });
    }, []);

    const fetchTargets = (currentMode) => {
        setLoading(true);
        setError(null);
        if (currentMode === 'mock') {
            api.get('/intelligence/targets')
                .then(res => setTargets(res.data.data))
                .catch((err) => {
                    console.error("Failed to fetch targets:", err);
                    setError("Unable to load targets. Using offline data if available.");
                    setTargets([]);
                })
                .finally(() => setLoading(false));
        } else {
            setSearching(true);
            api.get(`/instagram/search?hashtag=${hashtag}`)
                .then(res => setTargets(res.data.data))
                .catch(err => {
                    console.error("Live search failed:", err);
                    alert('Live search failed. Ensure you are logged in.');
                })
                .finally(() => { setLoading(false); setSearching(false); });
        }
    };

    useEffect(() => {
        fetchTargets(mode);
    }, [mode]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (mode === 'live') fetchTargets('live');
    };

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

    return (
        <motion.div initial="hidden" animate="show" variants={container}>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-white/5 pb-8">
                <div>
                    <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">
                        Targeted Audience
                    </h2>
                    <p className="text-gray-400 mt-2">
                        {mode === 'mock' ? 'AI-curated list based on mock data.' : 'Live users found via Instagram Hashtags.'}
                    </p>
                </div>

                <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/10 backdrop-blur-md">
                    <button
                        onClick={() => setMode('mock')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'mock' ? 'bg-white/10 text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}
                    >
                        Demo AI
                    </button>
                    <button
                        onClick={() => setMode('live')}
                        className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300 ${mode === 'live' ? 'bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-lg shadow-pink-500/30' : 'text-gray-400 hover:text-white'}`}
                    >
                        Live Instagram
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {mode === 'live' && (
                    <motion.form
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        onSubmit={handleSearch}
                        className="mb-8"
                    >
                        {brandSuggestions.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                <span className="text-xs text-gray-500 uppercase font-bold self-center mr-2">Suggestions:</span>
                                {brandSuggestions.map(tag => (
                                    <button
                                        key={tag}
                                        type="button"
                                        onClick={() => setHashtag(tag)}
                                        className={`px-3 py-1 rounded-full text-xs font-bold border transition-all ${hashtag === tag ? 'bg-pink-500 border-pink-500 text-white' : 'bg-white/5 border-white/10 text-gray-400 hover:border-pink-500'}`}
                                    >
                                        #{tag}
                                    </button>
                                ))}
                            </div>
                        )}
                        <div className="flex gap-3">
                            <div className="relative flex-1">
                                <Search className="absolute left-4 top-3.5 text-gray-500" size={18} />
                                <input
                                    type="text"
                                    value={hashtag}
                                    onChange={(e) => setHashtag(e.target.value)}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-pink-500 outline-none transition-all"
                                    placeholder="Search hashtag..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={searching}
                                className="bg-pink-600 hover:bg-pink-500 px-8 py-3 rounded-xl text-white font-bold shadow-lg shadow-pink-900/40 border border-white/10 transition-all disabled:opacity-50"
                            >
                                {searching ? 'Scanning...' : 'Search'}
                            </button>
                        </div>
                    </motion.form>
                )}
            </AnimatePresence>

            {loading && !searching ? (
                <Loading />
            ) : error ? (
                <div className="p-12 text-center text-red-400 bg-red-400/5 rounded-2xl border border-red-400/20 glass-panel">
                    <Info className="mx-auto mb-4 text-red-500" size={32} />
                    <p className="font-bold text-lg">{error}</p>
                    <button
                        onClick={() => fetchTargets(mode)}
                        className="mt-6 px-6 py-2 bg-white text-black rounded-xl font-bold hover:bg-gray-200 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            ) : (
                <motion.div variants={container} className="grid grid-cols-1 gap-4">
                    {targets.map(user => (
                        <motion.div
                            key={user.id}
                            variants={item}
                            whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.03)' }}
                            className="glass-panel rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between group cursor-default transition-colors"
                        >
                            <div className="flex items-start space-x-5">
                                <div className="p-1 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500">
                                    <div className="bg-black/80 rounded-full p-3 md:p-1">
                                        {user.profilePic ? (
                                            <img src={user.profilePic} alt={user.username} className="w-10 h-10 rounded-full object-cover" />
                                        ) : (
                                            <User className="text-white w-6 h-6 m-2" />
                                        )}
                                    </div>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white flex items-center group-hover:neon-text transition-all">
                                        {user.name || user.username}
                                        {mode === 'live' && (
                                            <a
                                                href={`https://instagram.com/${user.username}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="ml-2 px-2 py-0.5 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 rounded-md transition-colors flex items-center text-xs border border-pink-500/20"
                                                title="Verify on Instagram"
                                            >
                                                Verify <ExternalLink size={10} className="ml-1" />
                                            </a>
                                        )}
                                    </h3>
                                    <p className="text-blue-300 text-sm mt-1">
                                        {user.role ? `${user.role} at ${user.company}` : `@${user.username}`}
                                    </p>
                                    <div className="mt-3 flex items-center space-x-2">
                                        <span className="bg-green-500/10 text-green-400 text-xs px-2.5 py-1 rounded-lg border border-green-500/20 flex items-center font-medium">
                                            <ShieldCheck size={12} className="mr-1.5" />
                                            {user.ethicsCheck || 'Public Data'}
                                        </span>
                                        <span className={`text-xs px-2.5 py-1 rounded-lg border font-medium ${user.relevanceScore > 90 ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' : 'bg-blue-500/10 text-blue-400 border-blue-500/20'}`}>
                                            {user.relevanceScore || 100}% Match
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4 md:mt-0 md:text-right max-w-md bg-black/20 p-4 rounded-lg border border-white/5">
                                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1 tracking-widest">Relevance Vector</p>
                                <p className="text-sm text-gray-300 flex items-start md:justify-end leading-relaxed">
                                    <Info size={14} className="mr-2 mt-1 text-blue-500 flex-shrink-0" />
                                    {user.reason || `Found via #${hashtag} search`}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            )}
        </motion.div>
    );
};

export default Targeting;
