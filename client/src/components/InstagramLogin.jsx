import React, { useState } from 'react';
import { Instagram, X } from 'lucide-react';
import api from '../api/axios';

const InstagramLogin = ({ isOpen, onClose, onLoginSuccess }) => {
    const [credentials, setCredentials] = useState({ username: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [challengeMode, setChallengeMode] = useState(false);
    const [code, setCode] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            if (challengeMode) {
                // Verify Code
                const res = await api.post('/instagram/verify', { code });
                onLoginSuccess(res.data);
                onClose();
            } else {
                // Initial Login
                try {
                    const res = await api.post('/instagram/login', credentials);
                    onLoginSuccess(res.data);
                    onClose();
                } catch (err) {
                    // Check if it requires challenge
                    if (err.response?.data?.requiresChallenge) {
                        setChallengeMode(true);
                        setError(err.response.data.message); // "Code sent..."
                    } else {
                        throw err;
                    }
                }
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Action failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 p-8 rounded-xl w-full max-w-md relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <X size={20} />
                </button>

                <div className="text-center mb-6">
                    <div className="inline-block p-3 bg-pink-600/20 rounded-full mb-4">
                        <Instagram className="text-pink-500" size={32} />
                    </div>
                    <h2 className="text-xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">Connect Instagram</h2>
                    <p className="text-gray-400 text-sm mt-2">Enter credentials to enable live targeting features.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!challengeMode ? (
                        <>
                            <div>
                                <input
                                    type="text"
                                    placeholder="Username"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-pink-500 outline-none"
                                    value={credentials.username}
                                    onChange={e => setCredentials({ ...credentials, username: e.target.value })}
                                />
                            </div>
                            <div>
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-pink-500 outline-none"
                                    value={credentials.password}
                                    onChange={e => setCredentials({ ...credentials, password: e.target.value })}
                                />
                            </div>
                        </>
                    ) : (
                        <div className="animate-in fade-in slide-in-from-bottom-4">
                            <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-4 text-blue-300 text-xs text-center">
                                A security code has been sent to your device. Please enter it below.
                            </div>
                            <input
                                type="text"
                                placeholder="123456"
                                className="w-full bg-gray-800 border border-pink-500 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-pink-500 outline-none text-center text-xl tracking-widest"
                                value={code}
                                onChange={e => setCode(e.target.value)}
                                maxLength={6}
                            />
                        </div>
                    )}

                    {error && <p className={`text-sm text-center ${challengeMode && !error.includes('failed') ? 'text-yellow-400' : 'text-red-400'}`}>{error}</p>}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : challengeMode ? 'Verify Code' : 'Login securely'}
                    </button>

                    <p className="text-xs text-center text-gray-500 mt-4">
                        Credentials are processed locally by the server node and used for session generation.
                        Use at your own risk.
                    </p>
                </form>
            </div>
        </div>
    );
};

export default InstagramLogin;
