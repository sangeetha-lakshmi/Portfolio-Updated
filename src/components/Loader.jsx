import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

const Loader = () => {
    const [statusIndex, setStatusIndex] = useState(0);
    const statuses = [
        "Initializing Odyssey...",
        "Scanning expertise...",
        "Fetching amazing projects...",
        "Ready to explore."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setStatusIndex((prev) => (prev + 1) % statuses.length);
        }, 1200);
        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
                opacity: 0,
                scale: 1.05,
                filter: "blur(8px)"
            }}
            transition={{
                duration: 1,
                ease: [0.22, 1, 0.36, 1] // Quint easing for "butter smooth" feel
            }}
            className="fixed inset-0 z-[9999] bg-[#020206] flex items-center justify-center font-sans overflow-hidden"
        >
            <div className="max-w-md w-full px-8 flex flex-col items-center gap-10">

                {/* 1. Top Avatar / Monogram */}
                <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{
                        delay: 0.2,
                        duration: 0.8,
                        ease: [0.34, 1.56, 0.64, 1] // Professional spring-like ease
                    }}
                    className="relative"
                >
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-cyan-400 p-[2px] shadow-[0_0_30px_rgba(147,51,234,0.3)]">
                        <div className="w-full h-full rounded-full bg-[#020206] flex items-center justify-center overflow-hidden relative">
                            {/* Stylized Animated S */}
                            <svg viewBox="0 0 100 100" className="w-16 h-16 drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]">
                                <motion.path
                                    d="M70,35 C70,22 30,22 30,35 C30,48 70,52 70,65 C70,78 30,78 30,65"
                                    stroke="white"
                                    strokeWidth="12"
                                    strokeLinecap="round"
                                    fill="none"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                                {/* Soft glow path layer */}
                                <motion.path
                                    d="M70,35 C70,22 30,22 30,35 C30,48 70,52 70,65 C70,78 30,78 30,65"
                                    stroke="rgba(255,255,255,0.3)"
                                    strokeWidth="18"
                                    strokeLinecap="round"
                                    fill="none"
                                    style={{ filter: "blur(6px)" }}
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                />
                            </svg>
                            <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 to-transparent"></div>
                        </div>
                    </div>
                </motion.div>

                {/* 2. Identity Section */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
                    className="text-center space-y-1"
                >
                    <h2 className="text-white text-lg font-bold tracking-tight">Sangeetha Lakshmi</h2>
                    <p className="text-white/40 text-[10px] uppercase tracking-[0.3em]">PORTFOLIO</p>
                </motion.div>

                {/* 3. Search Bar Area */}
                <motion.div
                    initial={{ y: 20, opacity: 0, scale: 0.98 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                    className="w-full"
                >
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/20 to-cyan-600/20 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
                        <div className="relative h-16 bg-[#0c0c14]/80 backdrop-blur-xl border border-white/5 rounded-2xl flex items-center px-6 gap-4">
                            <Search className="w-5 h-5 text-white/20" />
                            <div className="flex-1 overflow-hidden h-6 flex items-center">
                                <AnimatePresence mode="wait">
                                    <motion.p
                                        key={statusIndex}
                                        initial={{ y: 20, opacity: 0 }}
                                        animate={{ y: 0, opacity: 1 }}
                                        exit={{ y: -20, opacity: 0 }}
                                        transition={{ duration: 0.5 }}
                                        className="text-white/60 text-sm font-medium"
                                    >
                                        {statuses[statusIndex]}
                                    </motion.p>
                                </AnimatePresence>
                            </div>
                            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse ml-auto shadow-[0_0_10px_#22d3ee]"></div>
                        </div>
                    </div>
                </motion.div>

                {/* 4. Footer Section */}
                <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                    className="flex items-center gap-4 mt-12 bg-white/5 px-6 py-4 rounded-xl border border-white/[0.02]"
                >
                    <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-orange-500 rounded flex items-center justify-center font-black text-white text-sm shadow-lg shadow-pink-500/20">
                        SL
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 mx-2"></div>
                    <span className="text-white/30 text-[10px] uppercase tracking-[0.4em] font-medium">Sangeetha Lakshmi</span>
                </motion.div>

            </div>

            {/* Background Ambient Glow */}
            <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-purple-600/5 blur-[120px] rounded-full"></div>
            <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-cyan-600/5 blur-[120px] rounded-full"></div>

            {/* Fine grain mesh */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        </motion.div>
    );
};

export default Loader;
