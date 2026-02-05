import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Save, Hash, Type, Goal } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const BrandInput = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        goals: ''
    });
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        api.get('/brand').then(res => setFormData(res.data));
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage('Uplinking to AI Core...');
        try {
            await api.post('/brand', formData);
            setMessage('Optimization Complete. Redirecting to Targeting...');
            setTimeout(() => navigate('/targeting'), 1500);
        } catch (err) {
            setMessage('Uplink Interrupted.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto"
        >
            <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-white neon-text">Mission Parameters</h2>
                <p className="text-gray-400 mt-2">Define the operational context for the AI agents.</p>
            </div>

            <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-6">
                            <div className="group">
                                <label className="flex items-center text-sm font-medium text-purple-300 mb-2">
                                    <Type size={14} className="mr-2" /> Identity
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 outline-none transition-all group-hover:border-white/20"
                                    placeholder="Brand Name"
                                />
                            </div>

                            <div className="group">
                                <label className="flex items-center text-sm font-medium text-pink-300 mb-2">
                                    <Goal size={14} className="mr-2" /> Directive
                                </label>
                                <select
                                    name="goals"
                                    value={formData.goals}
                                    onChange={handleChange}
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-pink-500 focus:ring-1 focus:ring-pink-500 outline-none transition-all"
                                >
                                    <option value="Increase awareness">Increase awareness</option>
                                    <option value="Direct sales">Direct sales</option>
                                    <option value="Partnerships">Partnerships</option>
                                </select>
                            </div>
                        </div>

                        <div className="group h-full">
                            <label className="flex items-center text-sm font-medium text-blue-300 mb-2">
                                <Hash size={14} className="mr-2" /> Context
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full h-[calc(100%-2rem)] bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all resize-none"
                                placeholder="Describe the product and target demographics..."
                            />
                        </div>
                    </div>

                    <div className="pt-6 border-t border-white/5">
                        <h3 className="text-md font-bold text-white mb-4 flex items-center">
                            <span className="w-2 h-6 bg-pink-500 rounded-full mr-3"></span>
                            Live Intelligence Parameters
                        </h3>
                        <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-widest mb-2">Target Hashtag</label>
                            <div className="flex items-center bg-black/40 rounded-lg border border-white/10 px-4">
                                <span className="text-pink-500 font-bold mr-1">#</span>
                                <input
                                    type="text"
                                    className="w-full bg-transparent py-3 text-white outline-none placeholder-gray-600"
                                    placeholder="startup"
                                />
                            </div>
                            <p className="text-[10px] text-gray-500 mt-2 flex items-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2"></span>
                                Connection ready for real-time scraping
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        <p className={`text-sm font-mono ${message.includes('Failed') ? 'text-red-400' : 'text-green-400'}`}>
                            {message && <span className="flex items-center"><span className="animate-ping w-2 h-2 rounded-full bg-current mr-2"></span> {message}</span>}
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            type="submit"
                            disabled={loading}
                            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-purple-900/40 border border-white/10 flex items-center"
                        >
                            <Save size={18} className="mr-2" />
                            <span>{loading ? 'UPLINKING...' : 'INITIATE'}</span>
                        </motion.button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
};

export default BrandInput;
