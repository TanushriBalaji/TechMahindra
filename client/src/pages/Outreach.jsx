import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Mail, Clock, MessageSquare, ArrowRight, Video, Upload, Send } from 'lucide-react';
import { Loading } from '../components/Loading';
import { motion, AnimatePresence } from 'framer-motion';

const Outreach = () => {
    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [strategy, setStrategy] = useState(null);
    const [loading, setLoading] = useState(false);
    const [listLoading, setListLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        setListLoading(true);
        api.get('/intelligence/targets')
            .then(res => {
                const data = res.data.data || [];
                setUsers(data);
                if (data.length > 0) handleSelect(data[0]);
            })
            .catch(err => {
                console.error("Failed to fetch targets:", err);
                setError("Unable to load prospect list. Please check if the server is running.");
            })
            .finally(() => setListLoading(false));
    }, []);

    const handleSelect = async (user) => {
        setSelectedUser(user);
        setLoading(true);
        setStrategy(null);
        try {
            const res = await api.post(`/intelligence/outreach/${user.id}`);
            setStrategy(res.data);
        } catch (err) {
            console.error("Failed to fetch strategy:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleOutreach = async (channel) => {
        if (!selectedUser || !strategy) return;

        const message = channel === 'whatsapp' ? strategy.whatsappPreview : strategy.smsPreview;

        try {
            const res = await api.post(`/intelligence/outreach/${channel}/${selectedUser.id}`, { message });
            alert(`${channel.toUpperCase()} Sent! ID: ${res.data.messageId}`);
        } catch (err) {
            alert(`Failed to send ${channel.toUpperCase()}`);
        }
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col md:flex-row gap-8">
            {/* List */}
            <motion.div
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="w-full md:w-1/3 glass-panel rounded-2xl overflow-hidden flex flex-col border border-white/10"
            >
                <div className="p-6 border-b border-white/10 bg-black/20 backdrop-blur-sm">
                    <h3 className="font-bold text-white text-lg tracking-wide">Prospect List</h3>
                    <p className="text-xs text-gray-400 mt-1">Select an entity to engage</p>
                </div>
                <div className="overflow-y-auto flex-1 p-3 space-y-2 custom-scrollbar">
                    {listLoading ? (
                        <div className="p-8 text-center text-gray-500 text-sm">Loading prospects...</div>
                    ) : error ? (
                        <div className="p-8 text-center text-red-400 text-sm bg-red-400/5 rounded-xl border border-red-400/20">{error}</div>
                    ) : users.length === 0 ? (
                        <div className="p-8 text-center text-gray-500 text-sm">No prospects found.</div>
                    ) : (
                        users.map(user => (
                            <motion.div
                                key={user.id}
                                onClick={() => handleSelect(user)}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`p-4 rounded-xl cursor-pointer transition-all border ${selectedUser?.id === user.id ? 'bg-blue-600/20 border-blue-500/50 shadow-[0_0_15px_rgba(37,99,235,0.2)]' : 'hover:bg-white/5 border-transparent'}`}
                            >
                                <div className={`font-bold ${selectedUser?.id === user.id ? 'text-blue-400' : 'text-gray-300'}`}>{user.name}</div>
                                <div className="text-xs text-gray-500 mt-1">{user.company}</div>
                            </motion.div>
                        ))
                    )}
                </div>
            </motion.div>

            {/* Content */}
            <motion.div
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="flex-1 glass-panel rounded-2xl p-8 overflow-y-auto border border-white/10 relative"
            >
                <div className="absolute top-0 right-0 p-32 bg-purple-600/10 blur-[100px] rounded-full pointer-events-none"></div>

                {selectedUser && (
                    <>
                        <div className="flex justify-between items-start mb-8 relative z-10">
                            <div>
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">Mindshare Protocol</h2>
                                <p className="text-gray-400 mt-2">Personalized conversion strategy for <span className="text-blue-400 font-semibold">{selectedUser.name}</span></p>
                            </div>
                            <button
                                onClick={() => document.getElementById('strategy-view').scrollIntoView({ behavior: 'smooth' })}
                                className="bg-white text-black px-6 py-2.5 rounded-xl font-bold flex items-center hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
                            >
                                <Mail size={18} className="mr-2" /> Open Protocol
                            </button>
                        </div>

                        {/* Reel Deployment Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6"
                        >
                            {/* Instagram/Reel Section */}
                            <div className="bg-gradient-to-r from-pink-900/20 to-purple-900/20 border border-pink-500/20 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center text-pink-300">
                                    <Video size={20} className="mr-3 text-pink-500" />
                                    Brand Reel Deployment
                                </h3>
                                <p className="text-gray-400 text-xs mb-6">
                                    Optimize delivery timestamp for maximum psychological receptivity.
                                </p>
                                <div className="flex flex-col gap-3">
                                    <label className="cursor-pointer bg-black/40 hover:bg-black/60 border border-white/10 text-gray-300 px-4 py-2 rounded-xl flex items-center justify-center transition-all group text-sm">
                                        <Upload size={16} className="mr-2 group-hover:text-pink-400 transition-colors" />
                                        Select Viral Reel
                                        <input type="file" className="hidden" />
                                    </label>
                                    <button
                                        onClick={() => alert("Deploying Reel via Instagram Direct...")}
                                        className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-pink-900/30 flex items-center justify-center"
                                    >
                                        <Send size={14} className="mr-2" />
                                        Deploy Influence
                                    </button>
                                </div>
                            </div>

                            {/* SMS/WhatsApp Section */}
                            <div className="bg-gradient-to-r from-blue-900/20 to-green-900/20 border border-blue-500/20 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
                                <h3 className="text-lg font-bold text-white mb-2 flex items-center text-blue-300">
                                    <MessageSquare size={20} className="mr-3 text-green-500" />
                                    Omnichannel Outreach
                                </h3>
                                <p className="text-gray-400 text-xs mb-6">
                                    Direct persuasion via WhatsApp or SMS vectors.
                                </p>
                                <div className="flex flex-col gap-3">
                                    <button
                                        onClick={() => handleOutreach('whatsapp')}
                                        className="bg-green-600/80 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-xs font-bold border border-green-500/30 flex items-center justify-center transition-all"
                                    >
                                        <Send size={14} className="mr-2" />
                                        Send WhatsApp Msg
                                    </button>
                                    <button
                                        onClick={() => handleOutreach('sms')}
                                        className="bg-blue-600/80 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold border border-blue-500/30 flex items-center justify-center transition-all"
                                    >
                                        <Send size={14} className="mr-2" />
                                        Send Priority SMS
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {loading ? <Loading /> : strategy && (
                            <div id="strategy-view" className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-black/40 p-5 rounded-xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-[10px] text-gray-500 uppercase font-bold mb-2 flex items-center tracking-widest"><Clock size={12} className="mr-2 text-blue-500" /> Optimal Window</div>
                                        <div className="text-white font-medium text-lg">{strategy.recommendedTime}</div>
                                    </div>
                                    <div className="bg-black/40 p-5 rounded-xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-[10px] text-gray-500 uppercase font-bold mb-2 flex items-center tracking-widest"><MessageSquare size={12} className="mr-2 text-purple-500" /> Psychological Trigger</div>
                                        <div className="text-white font-medium text-lg">Social Proof / FOMO</div>
                                    </div>
                                    <div className="bg-black/40 p-5 rounded-xl border border-white/5 backdrop-blur-sm">
                                        <div className="text-[10px] text-gray-500 uppercase font-bold mb-2 flex items-center tracking-widest"><ArrowRight size={12} className="mr-2 text-green-500" /> Vector</div>
                                        <div className="text-white font-medium text-lg">Direct Reel Share</div>
                                    </div>
                                </div>

                                <div className="bg-black/40 border border-white/5 rounded-2xl p-8 backdrop-blur-sm">
                                    <div className="mb-6 text-xs text-gray-500 uppercase font-bold border-b border-white/5 pb-4 flex justify-between items-center">
                                        <span>Conversion Script</span>
                                        <span className="text-green-500/80">99.8% Infuence Score</span>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <span className="text-gray-500 text-sm uppercase tracking-wide font-semibold block mb-2">Hook (DM Caption)</span>
                                            <span className="text-white text-lg font-medium">{strategy.subject}</span>
                                        </div>
                                        <div>
                                            <span className="text-gray-500 text-sm uppercase tracking-wide font-semibold block mb-2">Persuasion Flow</span>
                                            <div className="text-gray-300 text-md font-mono whitespace-pre-line leading-relaxed p-4 bg-black/30 rounded-lg border border-white/5">
                                                {strategy.body}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/5">
                                            <div>
                                                <span className="text-blue-500 text-xs uppercase tracking-wide font-bold block mb-2">SMS Vector Preview</span>
                                                <div className="text-gray-400 text-sm p-3 bg-blue-500/5 rounded-lg border border-blue-500/20 italic">
                                                    "{strategy.smsPreview}"
                                                </div>
                                            </div>
                                            <div>
                                                <span className="text-green-500 text-xs uppercase tracking-wide font-bold block mb-2">WhatsApp Pivot Preview</span>
                                                <div className="text-gray-400 text-sm p-3 bg-green-500/5 rounded-lg border border-green-500/20 italic">
                                                    "{strategy.whatsappPreview}"
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </motion.div>
        </div>
    );
};

export default Outreach;
