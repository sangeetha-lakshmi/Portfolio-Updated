import React from 'react';
import { motion } from 'framer-motion';
import { personalDetails } from '../data';

const Footer = () => {
    // Generate some random particles for the background
    const particles = [...Array(15)].map((_, i) => ({
        id: i,
        size: Math.random() * 3 + 1,
        initialX: Math.random() * 100,
        initialY: Math.random() * 100,
        duration: Math.random() * 10 + 10,
        delay: Math.random() * 5
    }));

    return (
        <footer className="relative py-20 bg-[#0a0b14] overflow-hidden">
            {/* Top Decorative Border with Animation */}
            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-purple-500/50 to-transparent origin-center"
            ></motion.div>

            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
                {particles.map((p) => (
                    <motion.div
                        key={p.id}
                        className="absolute bg-purple-500/20 rounded-full"
                        style={{
                            width: p.size,
                            height: p.size,
                            left: `${p.initialX}%`,
                            top: `${p.initialY}%`,
                        }}
                        animate={{
                            y: [0, -40, 0],
                            x: [0, 20, 0],
                            opacity: [0.2, 0.5, 0.2],
                        }}
                        transition={{
                            duration: p.duration,
                            repeat: Infinity,
                            ease: "linear",
                            delay: p.delay
                        }}
                    />
                ))}
            </div>

            {/* Scanning Line Effect */}
            <motion.div
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/10 to-transparent opacity-20 pointer-events-none"
            />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center"
                >
                    {/* Brand/Logo Area */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="mb-10 text-center cursor-default group"
                    >
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tighter transition-all duration-300 group-hover:tracking-widest">
                            {personalDetails.name.split(' ')[0]}<span className="text-purple-500 group-hover:text-pink-500 transition-colors">.</span>
                        </h2>
                        <motion.div
                            animate={{ width: ['2rem', '4rem', '2rem'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            className="h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"
                        ></motion.div>
                    </motion.div>

                    {/* Social Links with Magnetic-like Hover */}
                    <div className="flex justify-center gap-6 sm:gap-10 mb-12">
                        {personalDetails.social.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.1, duration: 0.5, type: "spring", stiffness: 200 }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -10,
                                    scale: 1.15,
                                    rotate: index % 2 === 0 ? 5 : -5,
                                    transition: { type: "spring", stiffness: 400, damping: 10 }
                                }}
                                className="group relative p-4 bg-white/5 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all duration-500 shadow-2xl backdrop-blur-sm"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 rounded-2xl blur-xl transition-all duration-500"></div>
                                <social.icon size={26} className="text-slate-400 group-hover:text-white transition-colors relative z-10" />

                                {/* Label Tooltip */}
                                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[10px] font-bold text-purple-400 opacity-0 group-hover:opacity-100 transition-all duration-300 uppercase tracking-widest pointer-events-none whitespace-nowrap">
                                    {social.name}
                                </span>
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright & Tagline */}
                    <div className="text-center relative">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: '100px' }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-purple-500/30 h-px mx-auto mb-6"
                        />
                        <p className="text-slate-400 text-sm font-medium mb-3 tracking-wide">
                            Inspired by Innovation <span className="text-purple-500 mx-2">•</span> Engineered with Precision
                        </p>
                        <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] opacity-40">
                            &copy; {new Date().getFullYear()} {personalDetails.name}
                        </p>
                    </div>
                </motion.div>
            </div>

            {/* Enhanced Background Glows with Breathing Animation */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-32 -left-32 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"
            ></motion.div>
            <motion.div
                animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-600/20 rounded-full blur-[120px] pointer-events-none"
            ></motion.div>
        </footer>
    );
};

export default Footer;
